/* =====================================================================
   Wati Pricing Hub - knowledge base reader (kb.js)

   The hub reads the markdown files in kb/ directly in the browser, so a
   pricing change is one edit to kb/pricing.md and nothing else. This file
   turns those files into the data the pages use:

     WatiKB.parsePricing(md)      kb/pricing.md      -> price lists
     WatiKB.toConfig(e, static)   one price list     -> calculator CONFIG
     WatiKB.toV(e, ...)           one price list     -> comparison price list
     WatiKB.parseFeatures(md)     kb/features.md     -> feature groups
     WatiKB.parseLinks(md)        kb/support-links.md-> feature -> help article
     WatiKB.parseRegions(md)      kb/regions.md      -> region tabs + list notes
     WatiKB.parseFaq(md)          kb/ask-answers.md  -> Ask box answers

   It mirrors tools/kblib.py and tools/kbfeat.py line for line; tools/test.py
   checks that both give identical results. Change one, change the other.
   ===================================================================== */
(function (root) {
  "use strict";

  var PLANS = ["growth", "pro", "business"];
  var PLAN_LABEL = { growth: "Growth", pro: "Pro", business: "Business" };
  var ADDONS = ["opscope", "masking", "roundrobin", "apilimit", "apihigh", "forms", "byoa", "blitz"];
  var SHEET = ["domain", "wh", "whp", "ctwa", "ipw", "teams", "host", "onb", "wh10"];

  function KBError(msg) { var e = new Error(msg); e.kb = true; return e; }

  /* '1,299' -> 1299, '10.5' -> 10.5, '-' -> null, 'none' -> 'none'. */
  function n(s) {
    s = String(s == null ? "" : s).trim();
    if (s === "-" || s === "" || s === "not sold" || s === "n/a") return null;
    if (s.toLowerCase() === "none") return "none";
    var v = Number(s.replace(/,/g, ""));
    if (!isFinite(v)) throw KBError('kb/pricing.md: "' + s + '" is not a number');
    return v;
  }

  /* Split a markdown table row on | that is not escaped as \| . */
  function cells(line) {
    var t = line.trim();
    if (t.charAt(0) === "|") t = t.slice(1);
    if (t.charAt(t.length - 1) === "|" && t.charAt(t.length - 2) !== "\\") t = t.slice(0, -1);
    var out = [], cur = "";
    for (var i = 0; i < t.length; i++) {
      var c = t.charAt(i);
      if (c === "\\" && t.charAt(i + 1) === "|") { cur += "|"; i++; continue; }
      if (c === "|") { out.push(cur.trim()); cur = ""; continue; }
      cur += c;
    }
    out.push(cur.trim());
    return out;
  }
  function isRule(c) { return /^[-:\s]*$/.test(c.join("")); }

  /* {heading: [ {col: cell} ]} for the first table after each '## heading';
     later tables under the same heading are 'heading (2)' and so on. */
  function tables(md) {
    var out = {}, order = [], head = null, rows = null, cols = null;
    md.split("\n").forEach(function (line) {
      if (line.indexOf("## ") === 0) { head = line.slice(3).trim(); cols = null; return; }
      if (head && line.charAt(0) === "|") {
        var c = line.trim().replace(/^\||\|$/g, "").split("|").map(function (x) { return x.trim(); });
        if (cols === null) {
          cols = c; rows = [];
          var key = head, i = 1;
          while (Object.prototype.hasOwnProperty.call(out, key)) { i++; key = head + " (" + i + ")"; }
          out[key] = rows; order.push(key);
        } else if (isRule(c)) {
          return;
        } else {
          var r = {}; cols.forEach(function (k, j) { if (j < c.length) r[k] = c[j]; });
          rows.push(r);
        }
      } else {
        cols = null;
      }
    });
    out.__order = order;
    return out;
  }
  function find(t, prefix) {
    for (var i = 0; i < t.__order.length; i++) {
      var k = t.__order[i];
      if (k.toLowerCase().indexOf(prefix.toLowerCase()) === 0 && !/ \(\d+\)$/.test(k)) return t[k];
    }
    throw KBError('No table under a heading starting "' + prefix + '" in kb/pricing.md');
  }
  function bands(s) {
    var out = [];
    String(s).split(";").forEach(function (part) {
      part = part.trim(); if (!part) return;
      var ab = part.split(":");
      out.push([n(ab[0]), n(ab[1])]);
    });
    return out;
  }
  function round6(x) { return Math.round(x * 1e6) / 1e6; }
  function need(r, k, where) {
    if (!(k in r)) throw KBError("kb/pricing.md " + where + ': column "' + k + '" is missing');
    return r[k];
  }

  /* ------------------------------------------------------------ pricing
     Accepts one markdown text or a list of them (all-regions.md plus one file
     per region): rows of the same table heading are joined in file order. */
  function mergeTables(texts) {
    var out = { __order: [] };
    texts.forEach(function (md) {
      var t = tables(md);
      t.__order.forEach(function (k) {
        if (/ \(\d+\)$/.test(k)) return;
        if (!out[k]) { out[k] = []; out.__order.push(k); }
        Array.prototype.push.apply(out[k], t[k]);
      });
    });
    return out;
  }
  function parsePricing(md) {
    var t = Array.isArray(md) ? mergeTables(md) : tables(md), db = {}, order = [];
    find(t, "Price lists").forEach(function (r) {
      var i = need(r, "id", "Price lists");
      if (db[i]) throw KBError("kb/pricing: price list " + i + " appears twice");
      order.push(i);
      db[i] = {
        id: i, group: r.group, name: r.name, region: r["calculator label"],
        ccy: r["plan currency"], sym: String(r.symbol).replace(/\u2420/g, " "),
        rateCcy: r["message currency"], card: r["rate card"],
        country: r["default country"], mac: r.model === "MAC",
        quarterlyLaunched: r["quarterly launched"] === "yes", plans: {}, hide: []
      };
    });
    function list(r, table) {
      var e = db[r.id];
      if (!e) throw KBError("kb/pricing.md " + table + ": unknown price list " + r.id);
      return e;
    }
    find(t, "Plan prices").forEach(function (r) {
      var e = list(r, "Plan prices"), k = String(r.plan).toLowerCase();
      e.plans[k] = {
        m: n(r.monthly), q: n(r.quarterly), a: n(r.annual),
        seats: n(r.users), extraSeat: n(r["extra user"]),
        trig: n(r["triggers incl."]), ai: n(r["AI credits incl."]),
        cap: n(r["broadcast cap"]), numbers: n(r["WhatsApp numbers"])
      };
      if (r.sold === "no") e.hide.push(k);
    });
    find(t, "Other fees").forEach(function (r) {
      var e = list(r, "Other fees");
      e.extraNumber = n(r["extra number"]); e.pack = n(r["per-user pack"]);
      e.serviceFree = n(r["free service msgs"]);
      var pg = r["pay-as-you-go"];
      e.payg = pg === "-" ? null : {
        label: pg.split(";")[0].trim(),
        messages: n(pg.split(";")[1].replace("up to", "").replace("messages", ""))
      };
    });
    find(t, "Add-on prices").forEach(function (r) {
      var e = list(r, "Add-on prices"), o = {}, cc = {};
      ADDONS.forEach(function (k) {
        /* A price is in the plan currency unless written with another, e.g. "USD 100". */
        var m = /^([A-Z]{3}) (.+)$/.exec(String(r[k]).trim());
        o[k] = n(m ? m[2] : r[k]);
        if (m && m[1] !== e.ccy) cc[k] = m[1];
      });
      e.addonP = o; e.addonCcy = cc;
    });
    find(t, "Rate card add-ons").forEach(function (r) {
      var o = {}; SHEET.forEach(function (k) { o[k] = r[k] === "-" ? null : r[k]; });
      list(r, "Rate card add-ons").sheet = o;
    });
    find(t, "MAC plans").forEach(function (r) {
      function g(s) { return String(s).split("/").map(function (x) { return x.trim() === "none" ? null : n(x); }); }
      var b = g(r["included G / P / B"]), c = g(r["ceiling G / P / B"]), f = g(r["FUP G / P / B"]);
      function z(a) { var o = {}; PLANS.forEach(function (p, i) { o[p] = a[i]; }); return o; }
      list(r, "MAC plans").macCfg = {
        pack: n(r.pack), price: n(r["pack price"]), base: z(b), ceil: z(c), fup: z(f),
        docCeil: n(r["documented ceiling"])
      };
    });
    find(t, "Extra automation trigger bands").forEach(function (r) {
      list(r, "Extra automation trigger bands").trig = bands(r["bands (need up to: price)"]);
    });
    find(t, "Extra Wati AI credit bands").forEach(function (r) {
      var e = list(r, "Extra Wati AI credit bands");
      var step = n(r.step), upto = n(r["up to"]), per = n(r["price per step"]), a = [];
      for (var i = 1; i <= Math.floor(upto / step); i++) {
        a.push([step * i, Number.isInteger(per) ? per * i : round6(per * i)]);
      }
      e.aiT = a; e.aiTop = n(r["above the top band"]);
    });
    order.forEach(function (i) { db[i].rateCards = { items: [] }; });
    find(t, "Rate cards").forEach(function (r) {
      var e = list(r, "Rate cards");
      e.rateCards.effective = r.effective; e.rateCards.folder = r.folder;
      e.rateCards.items.push({ label: r.label, card: r.file, url: r.url });
    });
    order.forEach(function (i) { db[i].pending = {}; });
    find(t, "Pending confirmation").forEach(function (r) {
      var targets = r.id === "*" ? order : [r.id];
      targets.forEach(function (i) {
        if (!db[i]) throw KBError("kb/pricing.md Pending confirmation: unknown price list " + i);
        db[i].pending[r.field] = { q: parseInt(r.Q, 10), note: r.note };
      });
    });
    order.forEach(function (i) {
      var e = db[i];
      ["plans", "extraNumber", "addonP", "sheet", "trig", "aiT", "rateCards"].forEach(function (k) {
        var v = e[k];
        if (v === undefined || v === null || (typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length) ||
            (Array.isArray(v) && !v.length)) throw KBError("kb/pricing.md: " + i + " is missing " + k);
      });
      if (e.mac && !e.macCfg) throw KBError("kb/pricing.md: " + i + " is MAC but has no MAC plans row");
      PLANS.forEach(function (p) { if (!e.plans[p]) throw KBError("kb/pricing.md: " + i + " has no " + PLAN_LABEL[p] + " row"); });
    });
    db.__order = order;
    return db;
  }

  /* The calculator's CONFIG for one price list. static = data/calculator-regions.json[id]. */
  function toConfig(e, st) {
    var plans = {};
    PLANS.forEach(function (k) {
      var p = e.plans[k];
      plans[k] = {
        label: PLAN_LABEL[k], prices: { annual: p.a, monthly: p.m, quarterly: p.q },
        seats: p.seats, extraSeat: p.extraSeat, triggers: p.trig, aiCredits: p.ai,
        broadcastCap: p.cap === "none" ? null : p.cap, numbers: p.numbers === "none" ? null : p.numbers,
        advanced: k !== "growth"
      };
    });
    var addons = st.addonText.map(function (a) {
      var x = {}; for (var k in a) x[k] = a[k]; x.p = e.addonP[a.k];
      if (e.addonCcy[a.k]) x.ccy = e.addonCcy[a.k];
      return x;
    });
    var c = {
      region: e.region, card: e.card, planCcy: e.ccy, planSymbol: st.planSymbol,
      cycles: st.cycles, rateCcy: e.rateCcy, rateSymbol: e.rateCcy === "INR" ? "\u20b9" : "$",
      payg: e.payg, plans: plans, extraNumber: e.extraNumber, shopifyUsd: st.shopifyUsd,
      currencies: st.currencies, fallbackRates: st.fallbackRates, fallbackAsOf: st.fallbackAsOf,
      serviceFree: e.serviceFree, rateCards: e.rateCards, addons: addons, sessionTiers: e.trig,
      aiTiers: e.aiT, aiTop: e.aiTop, locales: st.locales, homeIsos: st.homeIsos,
      defaultCountry: e.country, defaultOutCcy: st.defaultOutCcy
    };
    if (e.hide.length) c.hidePlans = e.hide;
    c.pending = e.pending;
    if (e.mac) { c.mac = e.macCfg; c.addonPack = e.pack; }
    return c;
  }

  /* One price list for the comparison page. */
  function toV(e, st, rateRow, names, calcHref) {
    var plans = {};
    PLANS.forEach(function (k) {
      var p = e.plans[k];
      plans[k] = { m: p.m, q: p.q, a: p.a, seats: p.seats, extraSeat: p.extraSeat, trig: p.trig, ai: p.ai,
                   cap: p.cap === "none" ? null : p.cap };
    });
    return {
      id: e.id, name: e.name, ccy: e.ccy, sym: e.sym, rateCcy: e.rateCcy, plans: plans,
      hide: e.hide, extraNumber: e.extraNumber, mac: e.mac ? e.macCfg : null, pack: e.pack,
      addons: st.addonText.map(function (a) {
        return { k: a.k, p: e.addonP[a.k], unit: a.unit, min: a.minPlan || null, free: a.free || null, ccy: e.addonCcy[a.k] || null };
      }),
      trig: e.trig, aiT: e.aiT, aiTop: e.aiTop, payg: e.payg, rateCards: e.rateCards,
      dc: e.country, country: (names && names[e.country]) || e.country, rate: rateRow,
      serviceFree: e.serviceFree, calc: calcHref, sheet: e.sheet, noQuarterly: !e.quarterlyLaunched,
      pending: e.pending
    };
  }

  /* ------------------------------------------------------------ features */
  function parseFeatures(md) {
    var F = [], g = null;
    md.split("\n").forEach(function (line) {
      if (line.indexOf("## ") === 0) {
        var at = line.indexOf("|");
        g = { id: line.slice(3, at).trim(), title: line.slice(at + 1).trim(), rows: [] };
        F.push(g);
      } else if (g && line.indexOf("> ") === 0) {
        g.note = line.slice(2).trim();
      } else if (g && line.charAt(0) === "|") {
        var c = cells(line);
        if (c[0] === "Feature" || isRule(c)) return;
        if (c.length !== 7) throw KBError("kb/features.md: row needs 7 cells: " + line);
        var row = [c[0], c[1], c[2], c[3]], o = {}, any = false;
        if (c[4]) { o.note = c[4]; any = true; }
        if (c[5]) { o.tag = c[5]; any = true; }
        if (c[6]) { o.kw = c[6]; any = true; }
        if (any) row.push(o);
        g.rows.push(row);
      }
    });
    return F;
  }

  function parseLinks(md) {
    var L = {};
    md.split("\n").forEach(function (line) {
      if (line.charAt(0) !== "|") return;
      var c = cells(line);
      if (c[0] === "Feature" || isRule(c)) return;
      L[c[0]] = c[1];
    });
    return L;
  }

  function parseRegions(md) {
    var T = {}, order = [], VN = {}, t = null, mode = null, grp = null;
    md.split("\n").forEach(function (line) {
      if (line.indexOf("## ") === 0) {
        var name = line.slice(3).trim();
        if (name === "Price list notes") { t = null; mode = "vnote"; return; }
        t = {}; T[name] = t; order.push(name); mode = "head"; return;
      }
      if (mode === "vnote") {
        if (line.charAt(0) === "|") {
          var v = cells(line);
          if (v[0] === "Price list" || isRule(v)) return;
          VN[v[0]] = v[1];
        }
        return;
      }
      if (!t) return;
      if (line.indexOf("- label: ") === 0) t.label = line.slice(9);
      else if (line.indexOf("- meta: ") === 0) t.meta = line.slice(8);
      else if (line.indexOf("- badges: ") === 0) {
        t.badges = line.slice(10).split(" ;; ").map(function (b) {
          return / \(main\)$/.test(b) ? [b.slice(0, -7), 1] : [b];
        });
      }
      else if (line.indexOf("- channels: ") === 0) t.ch = line.slice(12);
      else if (line.indexOf("- channel note: ") === 0) t.chNote = line.slice(16);
      else if (line.indexOf("- channel tag: ") === 0) t.chTag = line.slice(15);
      else if (line.indexOf("- over: ") === 0) t.over = JSON.parse(line.slice(8));
      else if (line.trim() === "Notes:") { t.notes = []; mode = "notes"; }
      else if (line.indexOf("* ") === 0 && mode === "notes") t.notes.push(line.slice(2));
      else if (line.indexOf("Extra rows in ") === 0) {
        grp = line.slice(14).replace(/:$/, ""); t.extra = t.extra || {}; t.extra[grp] = []; mode = "extra";
      }
      else if (line.charAt(0) === "|" && mode === "extra") {
        var c = cells(line);
        if (c[0] === "Feature" || isRule(c)) return;
        var row = c.slice(0, 4), o = {}, any = false;
        if (c[4]) { o.note = c[4]; any = true; }
        if (c[5]) { o.tag = c[5]; any = true; }
        if (c[6]) { o.kw = c[6]; any = true; }
        if (any) row.push(o);
        t.extra[grp].push(row);
      }
    });
    T.__order = order;
    return { tabs: T, vnote: VN };
  }

  function parseFaq(md) {
    var FAQ = [], f = null;
    md.split("\n").forEach(function (line) {
      if (line.indexOf("## ") === 0) { f = { id: line.slice(3).trim(), q: [], links: [] }; FAQ.push(f); }
      else if (!f) return;
      else if (line.indexOf("- ask: ") === 0) f.q.push(line.slice(7));
      else if (line.indexOf("- words: ") === 0) f.kw = line.slice(9);
      else if (line.indexOf("- tab: ") === 0) f.tab = line.slice(7);
      else if (line.indexOf("- addon: ") === 0) f.addon = line.slice(9);
      else if (line.indexOf("- answer: ") === 0) f.a = line.slice(10);
      else if (line.indexOf("- internal: ") === 0) f.internal = line.slice(12);
      else if (line.indexOf("- link: ") === 0) {
        var m = /^- link: \[(.*)\]\((.*)\)$/.exec(line);
        if (m) f.links.push([m[1], m[2]]);
      }
      else if (line.indexOf("- rows: ") === 0) f.rows = line.slice(8).split(" ;; ");
      else if (line.indexOf("- prices: ") === 0) f.prices = line.slice(10).split(/\s+/).filter(Boolean);
    });
    return FAQ;
  }

  /* Hub groups (region tabs) in kb/regions.md order, each with its price lists
     in kb/pricing.md order. */
  function groups(db, regions) {
    return regions.tabs.__order.map(function (gid) {
      return [gid, regions.tabs[gid].label || gid,
              db.__order.filter(function (i) { return db[i].group === gid; })];
    }).filter(function (g) { return g[2].length; });
  }

  /* ------------------------------------------------------------ loading
     Every file is fetched with "no-cache": the browser asks GitHub Pages
     whether it changed (a cheap 304 when it hasn't), so an edit is live on
     the next load without renaming files. */
  var memo = {};
  function get(path, kind) {
    var key = kind + ":" + path;
    if (!memo[key]) {
      memo[key] = fetch(path, { cache: "no-cache" }).then(function (r) {
        if (!r.ok) throw KBError("Could not load " + path + " (HTTP " + r.status + ")");
        return kind === "json" ? r.json() : r.text();
      });
      memo[key].catch(function () { delete memo[key]; });
    }
    return memo[key];
  }

  root.WatiKB = {
    PLANS: PLANS, n: n, cells: cells, tables: tables,
    parsePricing: parsePricing, toConfig: toConfig, toV: toV,
    parseFeatures: parseFeatures, parseLinks: parseLinks, parseRegions: parseRegions, parseFaq: parseFaq,
    groups: groups,
    text: function (p) { return get(p, "text"); },
    json: function (p) { return get(p, "json"); }
  };
})(typeof window !== "undefined" ? window : globalThis);
