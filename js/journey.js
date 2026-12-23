/* =====================================================================
   Wati Pricing Hub - customer journey (journey.js) - WORK IN PROGRESS

   The third view: after the plans and the estimate, the rep types the
   customer's name, picks the plan and billing cycle, and presents what
   happens next: the price on that cycle, onboarding, customer success,
   advisory calls, support and the first months as a timeline.

   Content:  kb/journey.md   (from the Post-Sales Service Scope Notice)
   Prices:   kb/pricing/*.md (the same files as the calculator)
   Support:  kb/features.md  ("Support and onboarding" rows)

   Tracking: the hub logs which plan and cycle were picked, presenting (start,
   end and how long) and the estimate being used. The customer name and email
   the rep typed go with those events, so the tracker's Journey log shows which
   customers were shown a journey. The tracker keeps them in Journey log only,
   not in the raw Events log. Nothing is kept in the browser.
   ===================================================================== */
(function () {
  "use strict";
  var embedded = window.parent && window.parent !== window;
  if (!embedded) { location.replace("index.html#journey"); return; }
  var KB = window.WatiKB, P = window.parent;
  var $ = function (id) { return document.getElementById(id); };
  var PLANS = ["growth", "pro", "business"], LABEL = { growth: "Growth", pro: "Pro", business: "Business" };
  var CYCLES = [["annual", "Annual"], ["quarterly", "Quarterly"], ["monthly", "Monthly"]];
  var CYCLE_WORD = { annual: "billed annually", quarterly: "billed quarterly", monthly: "billed monthly" };
  var MONTHS = { annual: 12, quarterly: 3, monthly: 1 };

  var DB = null, J = null, SUPPORT = null, LOCALES = {}, GROUP_OF = {};
  var S = { list: null, plan: "pro", cycle: "annual", name: "", email: "", est: null, estOn: false, presenting: false, since: 0 };

  /* ------------------------------------------------------------ journey.md */
  function parseJourney(md) {
    var t = KB.tables(md), out = { glance: {}, timeline: [], who: [], paid: [], prices: {}, notes: [], foot: [] };
    (t["At a glance"] || []).forEach(function (r) { out.glance[r.item] = r; });
    out.timeline = t["Timeline"] || [];
    out.who = t["Who helps you"] || [];
    out.paid = t["Paid services"] || [];
    (t["Paid service prices"] || []).forEach(function (r) {
      var o = {}; ["advisory", "standard", "advanced"].forEach(function (k) { var v = KB.n(r[k]); if (typeof v === "number") o[k] = v; });
      out.prices[String(r.currency).trim()] = o;
    });
    out.notes = t["Internal notes"] || [];
    var inFoot = false;
    md.split("\n").forEach(function (line) {
      if (line.indexOf("## ") === 0) { inFoot = line.slice(3).trim() === "Footnotes"; return; }
      if (inFoot && line.indexOf("- ") === 0) out.foot.push(line.slice(2).trim());
    });
    return out;
  }
  /* "annual: A ;; else: B" -> the part for the cycle; plain text as is */
  function forCycle(cell) {
    cell = String(cell == null ? "" : cell).trim();
    if (cell.indexOf(" ;; ") === -1) return cell;
    var pick = null, other = "";
    cell.split(" ;; ").forEach(function (part) {
      var m = /^(annual|quarterly|monthly|else):\s*(.*)$/.exec(part.trim());
      if (!m) return;
      if (m[1] === S.cycle) pick = m[2]; else if (m[1] === "else") other = m[2];
    });
    return pick !== null ? pick : other;
  }
  /* {name} and {email}: filled in, or the sentence holding an empty one is dropped */
  function fill(text) {
    var vals = { name: S.name, email: S.email };
    return text.replace(/([.!?])\s+/g, "$1\u0000").split("\u0000").filter(function (s) {
      var m, re = /\{(name|email)\}/g;
      while ((m = re.exec(s))) if (!vals[m[1]]) return false;
      return true;
    }).join(" ").replace(/\{(name|email)\}/g, function (_, k) { return vals[k]; });
  }
  function cell(row, plan) {
    var v = forCycle(row[plan]);
    return v === "-" || v === "" ? "" : fill(v);
  }
  function splitHead(text) {
    var i = text.indexOf(": ");
    if (i === -1) return [text, ""];
    var rest = text.slice(i + 2);
    return [text.slice(0, i), rest.charAt(0).toUpperCase() + rest.slice(1)];
  }
  function cond(when) {
    if (!when || when === "always") return true;
    return when.split("&").every(function (part) {
      var kv = part.split("="), k = kv[0].trim(), v = (kv[1] || "").trim(), neg = v.indexOf("not:") === 0;
      if (neg) v = v.slice(4);
      var cur = k === "plan" ? S.plan : k === "cycle" ? S.cycle : k === "list" ? S.list : k === "group" ? GROUP_OF[S.list] : "";
      var hit = v.split(",").map(function (x) { return x.trim(); }).indexOf(cur) !== -1;
      return neg ? !hit : hit;
    });
  }

  /* ------------------------------------------------------------ support from features.md */
  function supportFor(plan) {
    if (!SUPPORT) return null;
    var i = PLANS.indexOf(plan) + 1, row = function (name) { var r = SUPPORT[name]; return r ? String(r[i]).trim() : ""; };
    var email = row("Email support"), chat = row("Chat support"), pri = row("Priority support") === "y";
    var head = chat && chat !== "n" ? (chat === email ? "Email and chat " + email : "Email " + email + ", chat " + chat) : "Email " + email;
    if (pri) head = "Priority: " + head.charAt(0).toLowerCase() + head.slice(1);
    return [head, "Tickets from your Wati account or support.wati.io, any time"];
  }

  /* ------------------------------------------------------------ money */
  function money(v, ccy) {
    if (v === null || v === undefined || isNaN(v)) return "";
    var loc = LOCALES[S.list] || "en-US", frac = Math.round(v) === v ? 0 : 2;
    try {
      return new Intl.NumberFormat(loc, { style: "currency", currency: ccy, minimumFractionDigits: frac, maximumFractionDigits: frac }).format(v);
    } catch (e) { return ccy + " " + v; }
  }
  function count(v) { try { return Number(v).toLocaleString(LOCALES[S.list] || "en-US"); } catch (e) { return String(v); } }

  /* ------------------------------------------------------------ availability */
  function entry() { return DB && S.list ? DB[S.list] : null; }
  function priceOf(e, plan, cycle) {
    var p = e.plans[plan]; if (!p) return null;
    var v = cycle === "annual" ? p.a : cycle === "quarterly" ? p.q : p.m;
    if (cycle === "quarterly" && !e.quarterlyLaunched) return null;
    return typeof v === "number" ? v : null;
  }
  function planOk(e, plan) { return e.hide.indexOf(plan) === -1 && CYCLES.some(function (c) { return priceOf(e, plan, c[0]) !== null; }); }
  function settle() {
    var e = entry(); if (!e) return;
    if (!planOk(e, S.plan)) S.plan = PLANS.filter(function (p) { return planOk(e, p); })[0] || "pro";
    if (priceOf(e, S.plan, S.cycle) === null) {
      var c = CYCLES.filter(function (x) { return priceOf(e, S.plan, x[0]) !== null; })[0];
      if (c) S.cycle = c[0];
    }
  }

  /* ------------------------------------------------------------ render */
  function el(tag, cls, text) { var x = document.createElement(tag); if (cls) x.className = cls; if (text != null) x.textContent = text; return x; }

  function renderControls() {
    var e = entry(); if (!e) return;
    var pb = $("jPlans"); pb.innerHTML = "";
    PLANS.forEach(function (p) {
      var b = el("button", "chip", LABEL[p]); b.type = "button"; b.dataset.plan = p;
      b.setAttribute("aria-pressed", String(p === S.plan));
      if (!planOk(e, p)) { b.disabled = true; b.title = "Not sold on this price list"; }
      pb.appendChild(b);
    });
    var cb = $("jCycles"); cb.innerHTML = "";
    CYCLES.forEach(function (c) {
      var b = el("button", null, c[1]); b.type = "button"; b.dataset.cycle = c[0];
      b.setAttribute("aria-pressed", String(c[0] === S.cycle));
      if (priceOf(e, S.plan, c[0]) === null) { b.disabled = true; b.title = "Not offered on this price list"; }
      cb.appendChild(b);
    });
    var note = $("jPlanNote");
    note.hidden = S.plan !== "pro";
    note.textContent = "Shown as Pro bought through you, a Wati sales rep.";
  }

  function renderWelcome() {
    var e = entry(); if (!e) return;
    var p = e.plans[S.plan], price = priceOf(e, S.plan, S.cycle), months = MONTHS[S.cycle];
    $("jHello").textContent = S.name ? "Welcome to Wati, " + S.name + "." : "Welcome to Wati.";
    $("jSub").textContent = "Here's how your first months on " + LABEL[S.plan] + " will go.";
    var pend = e.pending["plan." + S.plan + "." + ({ annual: "a", quarterly: "q", monthly: "m" })[S.cycle]];
    $("jPrice").textContent = price === null ? "-" : money(price, e.ccy) + (pend ? " ?" : "");
    $("jPer").textContent = " a month, " + LABEL[S.plan] + " " + CYCLE_WORD[S.cycle];
    var billed = "";
    if (price !== null) {
      billed = months === 1 ? "Billed every month." : "Billed " + money(Math.round(price * months * 100) / 100, e.ccy) + " every " + months + " months.";
      var m = priceOf(e, S.plan, "monthly");
      if (months > 1 && m && price < m) billed += " That's " + Math.round((1 - price / m) * 100) + "% less than paying monthly.";
      if (pend) billed += " This price is still being confirmed by billing.";
    }
    $("jBilled").textContent = billed;
    var inc = [];
    if (p.seats) inc.push(count(p.seats) + " users");
    if (e.mac && e.macCfg && e.macCfg.base[S.plan]) inc.push(count(e.macCfg.base[S.plan]) + " monthly active contacts");
    else {
      if (typeof p.trig === "number") inc.push(count(p.trig) + " automation triggers");
      if (typeof p.ai === "number") inc.push(count(p.ai) + " Wati AI credits");
    }
    $("jIncl").textContent = inc.length ? "Includes " + inc.slice(0, -1).join(", ") + (inc.length > 1 ? " and " : "") + inc[inc.length - 1] + (e.mac ? "." : " a month.") : "";
    var est = S.est, on = S.estOn && est && est.plan === S.plan && est.cycle === S.cycle;
    $("jEst").hidden = !on;
    if (on) $("jEst").textContent = "With your messages, the estimate comes to about " + money(Math.round(est.total), est.ccy) + " a month, before any discount.";
  }

  function renderGlance() {
    var box = $("jGlance"); box.innerHTML = "";
    var items = [["Onboarding", J.glance["Onboarding"]], ["Customer success", J.glance["Customer success"]],
                 ["Advisory calls", J.glance["Advisory calls"]]];
    items.forEach(function (it) {
      if (!it[1]) return;
      var hd = splitHead(cell(it[1], S.plan));
      add(it[0], hd[0], hd[1]);
    });
    var sup = supportFor(S.plan);
    if (sup) add("Support", sup[0], sup[1]);
    function add(label, head, sub) {
      var d = el("div", "g");
      d.appendChild(el("p", "lbl", label));
      d.appendChild(el("p", "gv", head));
      if (sub) d.appendChild(el("p", "gs", sub));
      box.appendChild(d);
    }
  }

  function renderTimeline() {
    var ol = $("jTimeline"); ol.innerHTML = "";
    var n = 0;
    J.timeline.forEach(function (r) {
      var text = cell(r, S.plan); if (!text) return;
      var li = el("li");
      var u = el("span", "unit"); u.setAttribute("aria-hidden", "true");
      u.style.setProperty("--u", (14 + n * 4) + "px");     /* each stage a little larger: conversations only grow */
      li.appendChild(u);
      var b = el("div", "tl");
      b.appendChild(el("p", "when", r.when));
      b.appendChild(el("h3", null, r.stage));
      b.appendChild(el("p", null, text));
      li.appendChild(b); ol.appendChild(li); n++;
    });
  }

  function renderWho() {
    var dl = $("jWho"); dl.innerHTML = "";
    J.who.forEach(function (r) {
      var text = cell(r, S.plan); if (!text) return;
      var row = el("div", "wr");
      var dt = el("dt"); dt.appendChild(el("span", "wt", r.team)); dt.appendChild(el("span", "ww", r.when));
      row.appendChild(dt); row.appendChild(el("dd", null, text));
      dl.appendChild(row);
    });
  }

  /* a paid service in the price list's own currency (Chargebee), else USD */
  function servicePrice(key) {
    var e = entry(), ccy = e && J.prices[e.ccy] && J.prices[e.ccy][key] !== undefined ? e.ccy : "USD";
    var v = J.prices[ccy] && J.prices[ccy][key];
    return typeof v === "number" ? money(v, ccy) : "";
  }
  function renderPaid() {
    var tb = $("jPaid").tBodies[0]; tb.innerHTML = "";
    var rows = J.paid.filter(function (r) { return String(r.plans || "").split(/\s+/).indexOf(S.plan) !== -1; });
    rows.forEach(function (r) {
      var tr = el("tr"), amt = servicePrice(r.key);
      tr.appendChild(el("td", "svc", r.service));
      tr.appendChild(el("td", null, r["what you get"]));
      var td = el("td", "num", amt || r.unit);
      if (amt && r.unit) td.appendChild(el("small", "unit", r.unit));
      tr.appendChild(td);
      tb.appendChild(tr);
    });
    $("jPaidSec").hidden = !rows.length;
  }

  function renderFoot() {
    var f = $("jFoot"); f.innerHTML = "";
    J.foot.forEach(function (t) { f.appendChild(el("p", null, t)); });
  }

  function renderInternal() {
    var box = $("jInternal"); box.innerHTML = "";
    box.appendChild(el("p", "lbl", "Internal notes"));
    J.notes.filter(function (r) { return cond(r.when); }).forEach(function (r) { box.appendChild(el("p", null, r.note)); });
  }

  function renderEstBox() {
    var est = S.est, box = $("jEstBox");
    box.hidden = !est;
    if (!est) return;
    var match = est.plan === S.plan && est.cycle === S.cycle;
    $("jEstText").textContent = "The calculator has " + LABEL[est.plan] + ", " + est.cycle + ", at about " +
      money(Math.round(est.total), est.ccy) + " a month with messages, before any discount.";
    var b = $("jEstUse");
    b.textContent = S.estOn && match ? "Showing it" : S.estOn ? "Switch back to " + LABEL[est.plan] + ", " + est.cycle : "Use this estimate";
    b.disabled = S.estOn && match;
  }

  function render() {
    if (!DB || !J || !S.list) return;
    settle();
    renderControls(); renderWelcome(); renderGlance(); renderTimeline(); renderWho(); renderPaid(); renderFoot(); renderInternal(); renderEstBox();
  }

  /* ------------------------------------------------------------ events */
  /* every journey event carries the plan and cycle on screen; once the rep has typed
     a name, the customer and email too (the tracker files them in Journey log only) */
  function report(detail, target, value) {
    var extra = { plan: S.plan, cycle: S.cycle, est: !!(S.estOn && S.est && S.est.plan === S.plan && S.est.cycle === S.cycle) };
    if (S.name) { extra.customer = S.name.slice(0, 80); extra.email = S.email.slice(0, 120); }
    try { if (P.__hubJourney) P.__hubJourney(detail, target || "", value, extra); } catch (e) {}
  }
  function readEstimate() {
    var est = null;
    try { est = P.__hubCalcEstimate ? P.__hubCalcEstimate(S.list) : null; } catch (e) {}
    S.est = est && PLANS.indexOf(est.plan) !== -1 && isFinite(est.total) ? est : null;
    if (!S.est) S.estOn = false;
  }
  function present(on, why) {
    if (S.presenting === on) return;
    S.presenting = on;
    document.body.classList.toggle("presenting", on);
    $("jStop").hidden = !on;
    try { if (P.__hubPresent) P.__hubPresent(on); } catch (e) {}
    window.scrollTo(0, 0);
    if (on) { $("jStop").focus(); S.since = Date.now(); report("present", "on"); }
    else if (S.since) report("present_end", why || "button", Math.round((Date.now() - S.since) / 1000));
  }

  function wire() {
    $("jName").addEventListener("input", function () { S.name = this.value.trim(); renderWelcome(); });
    $("jEmail").addEventListener("input", function () { S.email = this.value.trim(); renderTimeline(); renderWho(); });
    /* logged when the rep finishes typing (the field loses focus or Enter), not on every key */
    function committed() { if (S.name) report("customer", S.plan + "|" + S.cycle); }
    $("jName").addEventListener("change", committed);
    $("jEmail").addEventListener("change", committed);
    $("jPlans").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-plan]"); if (!b || b.disabled || b.dataset.plan === S.plan) return;
      S.plan = b.dataset.plan; render(); report("plan", S.plan);
    });
    $("jCycles").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cycle]"); if (!b || b.disabled || b.dataset.cycle === S.cycle) return;
      S.cycle = b.dataset.cycle; render(); report("cycle", S.cycle);
    });
    $("jEstUse").addEventListener("click", function () {
      if (!S.est) return;
      S.estOn = true; S.plan = S.est.plan; S.cycle = S.est.cycle;
      render(); report("use_estimate", S.plan + "|" + S.cycle);
    });
    $("jPresent").addEventListener("click", function () { present(true); });
    $("jStop").addEventListener("click", function () { present(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && S.presenting) present(false, "escape"); });
    /* the tab hidden or closed while presenting: log the time so far, keep counting on return */
    document.addEventListener("visibilitychange", function () {
      if (!S.presenting) return;
      if (document.visibilityState === "hidden") { report("present_end", "hidden", Math.round((Date.now() - S.since) / 1000)); S.since = 0; }
      else S.since = Date.now();
    });
    $("jClear").addEventListener("click", function () {
      S.name = S.email = ""; $("jName").value = ""; $("jEmail").value = ""; S.estOn = false;
      render(); report("clear");
    });
  }

  /* ------------------------------------------------------------ hub hooks */
  window.__journey = {
    setList: function (id) {
      if (!DB || !DB[id]) return;
      S.list = id; readEstimate(); render();
    },
    present: function (on) { present(!!on, "hub"); },
    state: function () { return { list: S.list, plan: S.plan, cycle: S.cycle, presenting: S.presenting, est: !!S.est, estOn: S.estOn }; }
  };

  /* ------------------------------------------------------------ boot */
  function fail(err) {
    var msg = (err && err.message) || String(err);
    $("story").innerHTML = '<div style="padding:40px 0"><h2>The journey could not load</h2><p id="bootErr"></p></div>';
    $("bootErr").textContent = msg;
    try { P.__hubFrameError && P.__hubFrameError("journey", "", msg); } catch (e) {}
  }
  Promise.all([KB.text("kb/regions.md"), KB.text("kb/journey.md"), KB.text("kb/features.md")]).then(function (r) {
    var regions = KB.parseRegions(r[0]), tabs = regions.tabs.__order;
    J = parseJourney(r[1]);
    var feats = KB.parseFeatures(r[2]).filter(function (g) { return g.id === "support"; })[0];
    if (feats) { SUPPORT = {}; feats.rows.forEach(function (row) { SUPPORT[row[0]] = row; }); }
    return Promise.all([
      Promise.all([KB.text("kb/pricing/all-regions.md")].concat(tabs.map(function (g) { return KB.text("kb/pricing/" + g + ".md"); }))),
      Promise.all(tabs.map(function (g) { return KB.json("data/calculator/" + g + ".json"); }))
    ]).then(function (x) {
      DB = KB.parsePricing(x[0]);
      DB.__order.forEach(function (i) { GROUP_OF[i] = DB[i].group; });
      x[1].forEach(function (f) { for (var id in f.lists) LOCALES[id] = (f.lists[id].locales && f.lists[id].locales.en) || "en-US"; });
      wire();
      try { P.__hubFrameReady && P.__hubFrameReady("journey", "", window); } catch (e) {}
    });
  }).catch(fail);
})();
