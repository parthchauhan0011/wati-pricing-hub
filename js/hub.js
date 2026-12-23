/* =====================================================================
   Wati Pricing Hub - shell (hub.js)

   Owns the bars (view, region, price list), the welcome and location flow,
   routing (#calc/<region>/<list>, #compare/<region>/<list>,
   #journey/<region>/<list>), the theme,
   details, language and internal-notes switches, and usage tracking. The
   calculator and the plan comparison run in frames below the bars; this file
   talks to them through a few small hooks (window.__hub*).

   Nothing about prices lives here: the price lists, regions and names all
   come from the KB files, so a pricing change never touches this file.
   ===================================================================== */
(function () {
  "use strict";
  var KB = window.WatiKB, TR = window.HubTracker;
  var $ = function (id) { return document.getElementById(id); };
  function ls(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); }
    catch (e) { return null; }
  }
  function ss(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; }
  }

  /* ------------------------------------------------------------ state */
  var CFG = null, LISTS = {}, ORDER = [], GROUPS = [], GROUP_OF = {}, NAMES = {}, GEO_MAP = {};
  var S = {
    view: null, list: null,
    theme: ls("wph-theme") === "dark" ? "dark" : "light",
    detail: ls("wph-detail") === "on",
    internal: ls("wph-internal") === "on",
    lang: ls("wph-lang") || "en"
  };
  var saved = (function () { try { return JSON.parse(ls("wph-state") || "{}"); } catch (e) { return {}; } })();
  function save() {
    saved.view = S.view; saved.list = S.list;
    saved.groupList = saved.groupList || {};
    if (S.list) saved.groupList[LISTS[S.list].group] = S.list;
    ls("wph-state", JSON.stringify(saved));
  }

  /* ------------------------------------------------------------ toast */
  var toastT = null;
  function toast(msg, ms) {
    var t = $("toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, ms || 4200);
  }

  /* ------------------------------------------------------------ tracking */
  function frameWin(key) { var f = FR[key]; return f && f.ready ? f.win : null; }
  function curCcy() {
    if (!S.list) return "";
    if (S.view === "calc") {
      var w = frameWin("calc:" + S.list);
      try { if (w && w.__calc) return w.__calc.state.outCcy; } catch (e) {}
    }
    return LISTS[S.list].ccy;
  }
  TR.context(function () {
    return { view: S.view || "", list: S.list || "", group: S.list ? LISTS[S.list].group : "", lang: S.lang, ccy: curCcy() };
  });
  function track(type, f) { try { return TR.track(type, f); } catch (e) { return null; } }

  /* active time per view, sent as one dwell event when the view changes or the tab hides */
  var dwell = { start: 0, secs: 0, view: "", list: "" };
  function dwellStart() { dwell.view = S.view; dwell.list = S.list; dwell.secs = 0; dwell.start = document.visibilityState === "visible" ? Date.now() : 0; }
  function dwellPause() { if (dwell.start) { dwell.secs += (Date.now() - dwell.start) / 1000; dwell.start = 0; } }
  function dwellEnd() {
    dwellPause();
    var s = Math.round(dwell.secs);
    if (dwell.view && s >= 2) track("dwell", { value: s, view: dwell.view, list: dwell.list, group: LISTS[dwell.list] ? LISTS[dwell.list].group : "" });
    dwell.secs = 0;
  }
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") { dwellEnd(); TR.flush(true); }
    else if (S.view) dwell.start = Date.now();
  });

  /* ------------------------------------------------------------ frames */
  var FR = {};               // key -> { el, ready, win, used, seen }
  var MAX_CALC_FRAMES = 4;   // calculators kept alive, so inputs survive switching back
  function frameSrc(key) {
    if (key === "compare") return "comparison.html";
    if (key === "journey") return "journey.html";
    return "calculator.html?list=" + encodeURIComponent(key.slice(5)) + "&lang=" + encodeURIComponent(S.lang);
  }
  function ensureFrame(key) {
    if (!FR[key]) {
      var el = document.createElement("iframe");
      el.title = key === "compare" ? "Plan comparison" : key === "journey" ? "Customer journey (work in progress)" : "Calculator: " + LISTS[key.slice(5)].name;
      el.setAttribute("allow", "clipboard-write");
      el.src = frameSrc(key);
      FR[key] = { el: el, ready: false, win: null, used: Date.now(), seen: {} };
      $("stage").appendChild(el);
    }
    FR[key].used = Date.now();
    var calcs = Object.keys(FR).filter(function (k) { return k.indexOf("calc:") === 0; })
      .sort(function (a, b) { return FR[b].used - FR[a].used; });
    calcs.slice(MAX_CALC_FRAMES).forEach(function (k) { if (k !== key) { FR[k].el.remove(); delete FR[k]; } });
    return FR[key];
  }
  function showFrame(key) {
    Object.keys(FR).forEach(function (k) { FR[k].el.classList.toggle("on", k === key); });
    $("loading").hidden = !!(FR[key] && FR[key].ready);
  }
  function reloadFrame(key) {
    if (!FR[key]) return;
    FR[key].ready = false; FR[key].win = null; FR[key].seen = {};
    FR[key].el.src = frameSrc(key);
    if (activeKey() === key) $("loading").hidden = false;
  }
  function activeKey() { return S.view === "compare" || S.view === "journey" ? S.view : (S.list ? "calc:" + S.list : null); }
  function frameKey(kind, id) { return kind === "compare" || kind === "journey" ? kind : "calc:" + id; }
  var KIND_NAME = { compare: "The plan comparison", journey: "The customer journey", calc: "The calculator" };

  window.__hubFrameReady = function (kind, id, win) {
    var key = frameKey(kind, id);
    var f = FR[key]; if (!f) return;
    f.ready = true; f.win = win;
    if (kind === "compare") wireCompare(win); else if (kind === "calc") wireCalc(win, id);
    applySettings(key);
    if (activeKey() === key) {
      $("loading").hidden = true;
      if (kind === "compare") compareGo();
      if (kind === "journey") journeyGo();
    }
  };
  window.__hubFrameError = function (kind, id, msg) {
    toast((KIND_NAME[kind] || KIND_NAME.calc) + " could not load: " + msg, 8000);
    track("error", { detail: kind + (id ? " " + id : "") + ": " + msg });
    if (activeKey() === frameKey(kind, id)) $("loading").hidden = true;
  };

  /* settings into a frame */
  var DICTS = {};
  function dict(lang) {
    if (!DICTS[lang]) { DICTS[lang] = KB.json("i18n/" + lang + ".json"); DICTS[lang].catch(function () { delete DICTS[lang]; }); }
    return DICTS[lang];
  }
  function applySettings(key) {
    var w = frameWin(key); if (!w) return;
    var root = w.document.documentElement;
    root.setAttribute("data-theme", S.theme);
    if (key === "compare") {
      try { w.setDetails(S.detail); } catch (e) {}
      w.document.body.classList.toggle("internal", S.internal);
      if (S.lang !== "en") translateCompare(w, S.lang);
    } else if (key === "journey") {
      root.setAttribute("data-internal", S.internal ? "on" : "off");   // English only while it is a prototype
    } else {
      root.setAttribute("data-detail", S.detail ? "on" : "off");
      root.setAttribute("data-internal", S.internal ? "on" : "off");
      setCalcLang(w, S.lang);
    }
  }
  function setCalcLang(w, lang) {
    var C = w.CALC, sel = w.document.getElementById("langPick");
    if (!C || !sel) return;
    var cur = ""; try { cur = w.__calc.lang(); } catch (e) {}
    if (cur === lang) return;
    var p = lang === "en" || !C.LANGS[lang] ? Promise.resolve(null) : dict(lang);
    p.then(function (d) {
      if (lang !== "en" && !C.LANGS[lang]) return;
      if (d) {
        var L = C.LANGS[lang];
        if (!Object.keys(L).length) for (var k in d) L[k] = d[k];
        if (C.regionNote && C.regionNote[lang]) L.regionNote = C.regionNote[lang];
      }
      sel.value = lang;
      sel.dispatchEvent(new w.Event("change"));
    }).catch(function () { toast("That translation could not load. Showing English."); });
  }

  /* The comparison has no human translations, so it uses Google's page
     translator, loaded only when a language other than English is picked. */
  var gtWarned = false;
  function translateCompare(w, lang) {
    var code = { "zh-Hans": "zh-CN", "zh-Hant": "zh-TW" }[lang] || lang, d = w.document, tries = 0;
    function pick() {
      var sel = d.querySelector("select.goog-te-combo");
      if (!sel || sel.options.length < 2) return false;
      sel.value = code; sel.dispatchEvent(new w.Event("change"));
      return true;
    }
    if (pick()) return;
    if (!d.getElementById("gtEl")) {
      var st = d.createElement("style");
      st.textContent = ".goog-te-banner-frame,.skiptranslate>iframe,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd{display:none!important}" +
        "body{top:0!important}.goog-text-highlight{background:none!important;box-shadow:none!important}";
      d.head.appendChild(st);
      var div = d.createElement("div"); div.id = "gtEl"; div.style.cssText = "position:absolute;left:-9999px;top:0";
      d.body.appendChild(div);
      w.googleTranslateElementInit = function () {
        try { new w.google.translate.TranslateElement({ pageLanguage: "en", autoDisplay: false }, "gtEl"); } catch (e) {}
      };
      var s = d.createElement("script");
      s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      d.head.appendChild(s);
    }
    var t = setInterval(function () {
      if (pick()) {
        clearInterval(t);
        if (!gtWarned) { gtWarned = true; toast("The plan comparison is machine translated by Google. The calculators use reviewed translations."); }
      } else if (++tries > 30) {
        clearInterval(t);
        toast("Machine translation could not load for the plan comparison. Use your browser's Translate option there.", 7000);
      }
    }, 300);
  }

  /* ------------------------------------------------------------ calculator wiring */
  var CALC_CONTROLS = {
    country: "country", numbersNum: "numbers", numbersRange: "numbers", agentsNum: "users", agentsRange: "users",
    macNum: "mac", macRange: "mac", mktNum: "marketing", mktRange: "marketing", utilNum: "utility", utilRange: "utility",
    authNum: "authentication", authRange: "authentication", svcNum: "service", svcRange: "service",
    trigNum: "triggers", trigRange: "triggers", aiNum: "ai_credits", aiRange: "ai_credits",
    aiAgentNum: "astra_agents", needVoice: "voice", needShopify: "shopify", outCcy: "currency", discNum: "discount"
  };
  var CALC_SECTIONS = [
    ["#country", "q_country"], ["[data-usecase]", "q_usecase"], ["#numbersNum", "q_numbers"], ["#agentsNum", "q_users"],
    ["#qMac", "q_mac"], ["#mktNum", "q_messages"], ["#qTrig", "q_triggers"], ["#aiAgentNum", "q_ai"], ["#addonList", "q_addons"]
  ];
  function quoteTarget(w) {
    try { var p = w.__calc.pick(); return (p ? p.key : "") + "|" + w.__calc.state.cycle; } catch (e) { return ""; }
  }
  function wireCalc(w, id) {
    var d = w.document, key = "calc:" + id;
    function fire(type, f) { if (S.view === "calc" && S.list === id) track(type, f); }
    d.addEventListener("change", function (e) {
      var t = e.target; if (!t || !t.id || t.id === "langPick") return;
      if (FR[key]) FR[key].touched = true;       // the rep has priced something: Journey may offer it
      var ctl = CALC_CONTROLS[t.id], target = "";
      if (t.id.indexOf("ad_") === 0) {
        var k = t.id.slice(3), a = (w.CALC.CONFIG.addons || []).filter(function (x) { return x.k === k; })[0];
        ctl = a && a.unit === "agent" ? "byoa" : a && a.unit === "user" ? "addon_user" : "addon_month";
        target = k;
      } else if (t.id.indexOf("disc_") === 0) { ctl = "discount"; target = t.id.slice(5); }
      else if (ctl === "country" || ctl === "currency") target = t.value;
      else if (t.type === "checkbox") target = t.checked ? "on" : "off";
      if (ctl) fire("calc", { detail: ctl, target: target });
    }, true);
    d.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("button, a"); if (!b) return;
      if (b.tagName === "BUTTON" && FR[key]) FR[key].touched = true;
      if (b.dataset.usecase) fire("calc", { detail: "usecase", target: b.dataset.usecase });
      else if (b.closest("#cycleBar")) {
        var i = Array.prototype.indexOf.call(b.parentNode.children, b), c = w.CALC.CONFIG.cycles[i];
        fire("calc", { detail: "cycle", target: c ? c.key : "" });
      }
      else if (b.closest("#planPick")) fire("calc", { detail: "plan", target: b.dataset.plan || "" });
      else if (b.id === "showPlansBtn") fire("calc", { detail: "show_plans", target: "quote" });
      else if (b.id === "pdfBtn") fire("calc_output", { detail: "pdf", target: quoteTarget(w) });
      else if (b.id === "fxRetry") fire("calc_output", { detail: "fx_refresh" });
      else if (b.tagName === "A" && b.closest("#rateCards")) fire("calc", { detail: "ratecard", target: (b.firstChild && b.firstChild.nodeValue || "").trim() });
      else if (b.tagName === "A" && /support\.wati\.io/.test(b.href)) fire("calc", { detail: "helplink", target: b.href.split("/").pop().slice(0, 120) });
    }, true);
    /* sections seen, once per visit */
    if (w.IntersectionObserver) {
      var io = new w.IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var sec = en.target.getAttribute("data-hub-sec"), f = FR[key];
          if (!f || f.seen[sec] || S.view !== "calc" || S.list !== id) return;
          f.seen[sec] = 1; track("seen", { detail: sec });
        });
      }, { threshold: 0.3 });
      CALC_SECTIONS.forEach(function (s) {
        var el = d.querySelector(s[0]); el = el && (el.closest("section.q") || el);
        if (el && !el.hidden) { el.setAttribute("data-hub-sec", s[1]); io.observe(el); }
      });
      [[".receipt", "quote"], ["#plans", "plans"], ["#planSummary", "plan_summary"], [".notes", "notes"]].forEach(function (s) {
        var el = d.querySelector(s[0]); if (el) { el.setAttribute("data-hub-sec", s[1]); io.observe(el); }
      });
    }
  }
  /* events the calculator reports itself (Copy for email succeeded) */
  window.__hubCalc = function (event, target, w) {
    if (event === "copy") {
      var id = ""; try { id = w.CALC.list; } catch (e) {}
      if (S.view === "calc" && S.list === id) track("calc_output", { detail: "copy", target: quoteTarget(w) });
    }
  };

  /* ------------------------------------------------------------ comparison wiring */
  function wireCompare(w) {
    var d = w.document;
    d.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a, button, summary"); if (!a) return;
      var href = a.getAttribute && a.getAttribute("href");
      /* calculator buttons open the hub's calculator */
      if (a.tagName === "A" && href && href.indexOf("#calc/") === 0) {
        e.preventDefault();
        var parts = href.slice(6).split("/"), id = parts[parts.length - 1];
        /* log it here, while the view is still the comparison: the page's own
           report arrives after the switch and is dropped, so it counts once */
        if (LISTS[id]) { track("compare", { detail: "open_calc", target: id }); open("calc", id, "calc_button"); }
        return;
      }
      if (S.view !== "compare") return;
      if (a.dataset && a.dataset.all) track("compare", { detail: "expand_all", target: a.dataset.all });
      else if (a.dataset && a.dataset.filter) track("compare", { detail: "filter", target: a.dataset.filter });
      else if (a.dataset && a.dataset.go && a.closest(".ans__rel")) track("compare", { detail: "related", target: a.textContent.trim() });
      else if (a.dataset && a.dataset.go) track("compare", { detail: "show_in_page", target: a.dataset.go });
      else if (a.dataset && a.dataset.q) track("compare", { detail: "related", target: a.dataset.q });
      else if (a.tagName === "A" && /^Rate card:/.test(a.textContent.trim())) track("compare", { detail: "rate_card", target: a.textContent.trim().replace(/^Rate card:\s*/, "") });
      else if (a.tagName === "SUMMARY") {
        var det = a.parentNode;
        if (det && det.classList && det.classList.contains("cat") && !det.open) track("compare", { detail: "open_group", target: det.id });
      }
    }, true);
    /* sections seen */
    if (w.IntersectionObserver) {
      var io = new w.IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting || S.view !== "compare") return;
          var sec = en.target.getAttribute("data-hub-sec"), k = S.list + "|" + sec, f = FR.compare;
          if (!f || f.seen[k]) return;
          f.seen[k] = 1; track("seen", { detail: sec });
        });
      }, { threshold: 0.2 });
      Array.prototype.forEach.call(d.querySelectorAll("details.card.cat[id]"), function (el) {
        var m = /-(prices|included|addons|bands|rates)$/.exec(el.id);
        if (m) { el.setAttribute("data-hub-sec", m[1]); io.observe(el); }
      });
      Array.prototype.forEach.call(d.querySelectorAll("details.sec[id$='-features']"), function (el) { el.setAttribute("data-hub-sec", "features"); io.observe(el); });
      Array.prototype.forEach.call(d.querySelectorAll(".region > .notes"), function (el) { el.setAttribute("data-hub-sec", "notes"); io.observe(el); });
    }
  }
  /* events the comparison reports itself */
  window.__hubCmp = function (type, region, detail, extra) {
    if (S.view !== "compare") return null;
    extra = extra || {};
    switch (type) {
      case "ask":
        return track("ask", { detail: extra.q || detail, target: extra.section || "",
          extra: { answer: String(extra.a || "").slice(0, 900), kind: extra.k || "" } });   // no verdict: only a Yes or No click rates an answer
      case "feedback": return track("feedback", { detail: detail === "yes" ? "yes" : "no", extra: { ref: extra.ref || "" } });
      case "calc": return track("compare", { detail: "open_calc", target: detail });
      case "help": return track("compare", { detail: "help_link", target: detail });
      case "jump": return track("compare", { detail: "jump", target: detail });
      case "diff": return track("compare", { detail: "diff", target: detail });
      default: return null;    // open, region, variant, details, theme and name are the hub's own events
    }
  };
  /* a price list picked inside the comparison (an answer's switch button) */
  window.__hubCmpVariant = function (tab, vid) {
    /* The page picks its own default list while it starts; only follow it once
       the hub has handed it the list to show (an answer's switch button). */
    if (!FR.compare || !FR.compare.ready) return;
    if (S.view !== "compare" || !LISTS[vid] || vid === S.list || cmpSyncing) return;
    dwellEnd();
    S.list = vid; save(); renderNav(); setHash(); dwellStart();
    track("view", { detail: "answer" });
  };
  var cmpSyncing = false;
  function compareGo() {
    var w = frameWin("compare"); if (!w || !S.list) return;
    var g = LISTS[S.list].group;
    cmpSyncing = true;
    try { w.show(g, false); w.setVariant(g, S.list, false); w.scrollTo(0, 0); } catch (e) {}
    cmpSyncing = false;
  }

  /* ------------------------------------------------------------ journey wiring (work in progress) */
  function journeyGo() {
    var w = frameWin("journey"); if (!w || !S.list) return;
    try { w.__journey.setList(S.list); } catch (e) {}
  }
  /* what the journey reports: customer, plan, cycle, present, present_end (value = seconds),
     use_estimate, clear. extra holds plan, cycle and, once typed, the customer and email,
     which the tracker files in its Journey log only. */
  window.__hubJourney = function (detail, target, value, extra) {
    if (S.view !== "journey") return null;
    var x = {};
    if (extra && typeof extra === "object") ["plan", "cycle", "est", "customer", "email"].forEach(function (k) { if (extra[k] !== undefined && extra[k] !== "") x[k] = extra[k]; });
    return track("journey", { detail: String(detail).slice(0, 30), target: String(target || "").slice(0, 40),
      value: typeof value === "number" && isFinite(value) ? value : undefined, extra: x });
  };
  /* presenting hides the bars, so the customer sees only the journey */
  var presenting = false;
  window.__hubPresent = function (on) {
    presenting = !!on;
    document.documentElement.classList.toggle("presenting", presenting);
    layout();
  };
  function stopPresenting() {
    if (!presenting) return;
    var w = frameWin("journey");
    try { if (w) w.__journey.present(false); } catch (e) {}
    window.__hubPresent(false);
  }
  /* the calculator's current quote for a price list, once the rep has used it */
  window.__hubCalcEstimate = function (id) {
    var f = FR["calc:" + id]; if (!f || !f.ready || !f.touched) return null;
    try {
      var w = f.win, p = w.__calc.pick(), st = w.__calc.state;
      if (!p) return null;
      return { plan: p.key, cycle: st.cycle, total: p.totalOut, ccy: st.outCcy };
    } catch (e) { return null; }
  };

  /* ------------------------------------------------------------ navigation */
  function open(view, list, how) {
    if (!ORDER.length) return;            // nothing to open before the price lists load
    if (!LISTS[list]) list = ORDER[0];
    if (view !== "calc" && view !== "journey") view = "compare";
    if (view === S.view && list === S.list) return;
    if (view !== "journey") stopPresenting();
    dwellEnd();
    S.view = view; S.list = list; save();
    renderNav(); setHash();
    var key = activeKey();
    ensureFrame(key); showFrame(key);
    if (view === "compare" && FR.compare.ready) compareGo();
    if (view === "journey" && FR.journey.ready) journeyGo();
    if (FR[key].ready) applySettings(key);
    dwellStart();
    track("view", { detail: how || "nav" });
    maybeAskName();
  }
  function groupFirst(gid) {
    var g = GROUPS.filter(function (x) { return x[0] === gid; })[0];
    if (!g) return ORDER[0];
    var last = saved.groupList && saved.groupList[gid];
    return last && g[2].indexOf(last) !== -1 ? last : g[2][0];
  }
  function renderNav() {
    Array.prototype.forEach.call($("viewSeg").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === S.view)); });
    var gid = S.list ? LISTS[S.list].group : null;
    Array.prototype.forEach.call($("regionRow").children, function (b) { b.setAttribute("aria-pressed", String(b.dataset.group === gid)); });
    var g = GROUPS.filter(function (x) { return x[0] === gid; })[0];
    var row = $("listRow");
    row.innerHTML = "";
    $("listBar").hidden = !g || g[2].length < 2;
    if (g && g[2].length > 1) {
      g[2].forEach(function (id) {
        var L = LISTS[id], b = document.createElement("button");
        b.type = "button"; b.className = "chip"; b.dataset.list = id;
        b.setAttribute("aria-pressed", String(id === S.list));
        b.title = L.name;
        b.appendChild(document.createTextNode(L.short));
        var c = document.createElement("b"); c.textContent = L.ccy; b.appendChild(c);
        row.appendChild(b);
      });
    }
    $("hubShowPlans").hidden = S.view !== "calc";
    layout();
    var active = $("regionRow").querySelector('[aria-pressed="true"]');
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function layout() {
    document.documentElement.style.setProperty("--hubH", $("hub").offsetHeight + "px");
  }
  window.addEventListener("resize", layout);

  function setHash() {
    var h = "#" + S.view + "/" + LISTS[S.list].group + "/" + S.list;
    if (location.hash !== h) history.replaceState(null, "", h);
  }
  function parseHash() {
    var h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h) return null;
    var p = h.split("/"), view = null;
    if (p[0] === "calc" || p[0] === "compare" || p[0] === "journey") { view = p.shift(); }
    var id = null;
    p.forEach(function (x) {
      if (LISTS[x]) id = x;
      else if (!id && GROUP_OF[x]) id = groupFirst(x);
    });
    if (!id && !view) {          // links from the old comparison page: #me, #sar, #sar-prices
      var base = h.replace(/-(prices|included|addons|bands|rates|features|pricing)$/, "");
      if (LISTS[base]) id = base; else if (GROUP_OF[base]) id = groupFirst(base);
      if (id) view = "compare";
    }
    if (!view && !id) return null;
    return { view: view || "compare", list: id || null };
  }
  window.addEventListener("hashchange", function () {
    /* still loading the price lists: start-up reads the address itself once they are in */
    if (!ORDER.length) return;
    var r = parseHash(); if (!r) return;
    open(r.view, r.list || S.list || defaultList(), "link");
  });

  /* ------------------------------------------------------------ location */
  var GEO = { country: TR.country() || "", source: "", done: false };
  var TZ = {
    "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Asia/Kuwait": "KW",
    "Asia/Bahrain": "BH", "Asia/Muscat": "OM", "Africa/Cairo": "EG", "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY",
    "Asia/Jakarta": "ID", "Asia/Hong_Kong": "HK", "Asia/Macau": "MO", "Asia/Shanghai": "CN", "Europe/London": "GB",
    "America/Sao_Paulo": "BR", "America/Mexico_City": "MX", "America/Bogota": "CO", "America/Argentina/Buenos_Aires": "AR",
    "America/Santiago": "CL", "America/Lima": "PE", "America/New_York": "US", "America/Chicago": "US", "America/Denver": "US",
    "America/Los_Angeles": "US", "America/Toronto": "CA", "Australia/Sydney": "AU", "Africa/Johannesburg": "ZA",
    "Africa/Lagos": "NG", "Africa/Nairobi": "KE", "Asia/Manila": "PH", "Asia/Bangkok": "TH", "Asia/Karachi": "PK",
    "Asia/Dhaka": "BD", "Europe/Istanbul": "TR", "Asia/Beirut": "LB", "Asia/Damascus": "SY"
  };
  function timed(url, ms) {
    return new Promise(function (res, rej) {
      var t = setTimeout(function () { rej(new Error("timeout")); }, ms);
      fetch(url, { cache: "no-store" }).then(function (r) { clearTimeout(t); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
        .then(res, function (e) { clearTimeout(t); rej(e); });
    });
  }
  var geoPromise = null;
  function detectGeo(fresh) {
    if (geoPromise && !fresh) return geoPromise;
    var cached = !fresh && ss("wph-geo");
    if (cached) {
      var c = cached.split("|");
      GEO.country = c[0]; GEO.source = c[1] || "cache"; GEO.done = true;
      return (geoPromise = Promise.resolve(GEO));
    }
    var steps = [
      ["geojs", "https://get.geojs.io/v1/ip/country.json", function (j) { return j.country; }],
      ["country.is", "https://api.country.is/", function (j) { return j.country; }],
      ["ipapi", "https://ipapi.co/json/", function (j) { return j.country_code || j.country; }]
    ];
    function next(i) {
      if (i >= steps.length) {
        var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
        return { country: TZ[tz] || "", source: TZ[tz] ? "timezone" : "" };
      }
      return timed(steps[i][1], 2500).then(function (j) {
        var c = String(steps[i][2](j) || "").toUpperCase();
        if (!/^[A-Z]{2}$/.test(c)) throw new Error("no country");
        return { country: c, source: steps[i][0] };
      }).catch(function () { return next(i + 1); });
    }
    geoPromise = Promise.resolve(next(0)).then(function (r) {
      GEO.country = r.country; GEO.source = r.source; GEO.done = true;
      if (r.country) {
        ss("wph-geo", r.country + "|" + r.source);
        TR.country(r.country);
        track("geo", { detail: r.country, target: r.source });
      } else track("geo", { detail: "", target: "none" });
      return GEO;
    });
    return geoPromise;
  }
  function listForCountry(c) {
    if (!c) return null;
    return GEO_MAP[c] || CFG.geo.fallback || null;
  }
  function defaultList() {
    return (saved.list && LISTS[saved.list]) ? saved.list : (listForCountry(GEO.country) || ORDER[0]);
  }

  /* ------------------------------------------------------------ welcome */
  var W = { view: null };
  function wStep(name) {
    Array.prototype.forEach.call(document.querySelectorAll(".w-step"), function (s) { s.hidden = s.dataset.step !== name; });
    var focus = { choose: ".bigcard", geo: "#wGeoYes", region: ".rg button" }[name];
    var el = document.querySelector('.w-step[data-step="' + name + '"] ' + focus);
    if (el && !el.disabled) el.focus();
  }
  function showWelcome(start) {
    stopPresenting();
    $("welcome").hidden = false;
    var r = $("wResume");
    if (saved.view && LISTS[saved.list]) {
      r.hidden = false;
      r.textContent = "Continue where you left off: " + ({ calc: "Calculator", journey: "Customer journey" }[saved.view] || "Plan comparison") + " \u00b7 " + LISTS[saved.list].name;
    } else r.hidden = true;
    if (start === "region") { W.view = W.view || S.view || "compare"; regionStep(); } else wStep("choose");
  }
  function closeWelcome() { $("welcome").hidden = true; }
  function geoStep() {
    wStep("geo");
    var yes = $("wGeoYes"), no = $("wGeoNo");
    function ask() {
      var id = listForCountry(GEO.country);
      if (!GEO.country || !id) { regionStep("We couldn't detect your location."); return; }
      var cname = NAMES[GEO.country] || GEO.country, L = LISTS[id];
      $("wGeoEyebrow").textContent = "Your location";
      $("wGeoTitle").textContent = "We detected you're in " + cname + ".";
      $("wGeoSub").textContent = "Head to " + L.short + " pricing (" + L.ccy + ")?";
      yes.firstChild.nodeValue = "Yes, open " + L.name;
      yes.disabled = false; no.disabled = false; yes.dataset.list = id;
      yes.focus();
    }
    if (GEO.done) { ask(); return; }
    $("wGeoEyebrow").textContent = "Your location";
    $("wGeoTitle").textContent = "Finding your location\u2026";
    $("wGeoSub").textContent = "This only picks the starting region. You can switch at any time.";
    yes.disabled = true; no.disabled = false;
    var waited = false;
    var t = setTimeout(function () { waited = true; if (!GEO.done) regionStep("We couldn't detect your location in time."); }, 6000);
    detectGeo().then(function () { clearTimeout(t); if (!waited && !$("welcome").hidden && !document.querySelector('.w-step[data-step="geo"]').hidden) ask(); });
  }
  function regionStep(why) {
    $("wRegionTitle").textContent = "Which region?";
    $("wRegionSub").textContent = (why ? why + " " : "") + "You can switch at any time from the bars at the top.";
    var box = $("wRegions"); box.innerHTML = "";
    GROUPS.forEach(function (g) {
      var card = document.createElement("div"); card.className = "rg";
      var h = document.createElement("h3"); h.textContent = g[1]; card.appendChild(h);
      var row = document.createElement("div"); row.className = "row";
      g[2].forEach(function (id) {
        var L = LISTS[id], b = document.createElement("button");
        b.type = "button"; b.dataset.list = id; b.title = L.name;
        b.appendChild(document.createTextNode(g[2].length > 1 ? L.short : L.name));
        var c = document.createElement("b"); c.textContent = L.ccy; b.appendChild(c);
        row.appendChild(b);
      });
      card.appendChild(row); box.appendChild(card);
    });
    wStep("region");
  }
  function wireWelcome() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-choose]"), function (b) {
      b.addEventListener("click", function () { W.view = b.dataset.choose; track("welcome", { detail: W.view }); geoStep(); });
    });
    $("wResume").addEventListener("click", function () {
      track("welcome", { detail: "skip" }); closeWelcome(); open(saved.view, saved.list, "restore");
    });
    $("wGeoYes").addEventListener("click", function () {
      var id = this.dataset.list; if (!id) return;
      track("geo_confirm", { detail: "yes", target: id, view: W.view, list: id, group: LISTS[id].group });
      closeWelcome(); open(W.view || "compare", id, "welcome");
    });
    $("wGeoNo").addEventListener("click", function () {
      var id = listForCountry(GEO.country) || "";
      if (GEO.done && id) track("geo_confirm", { detail: "no", target: id });
      regionStep();
    });
    $("wRegions").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-list]"); if (!b) return;
      closeWelcome(); open(W.view || S.view || "compare", b.dataset.list, "welcome");
    });
    function dismiss() {
      if ($("welcome").hidden) return;
      var choosing = !document.querySelector('.w-step[data-step="choose"]').hidden;
      if (choosing && !W.view) track("welcome", { detail: "skip" });
      closeWelcome();
      if (!S.view) open(W.view || saved.view || "compare", defaultList(), "welcome");
    }
    $("wClose").addEventListener("click", dismiss);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { stopPresenting(); dismiss(); closeMenu(); } });
  }

  /* ------------------------------------------------------------ name card */
  var nameTimer = null;
  function maybeAskName() {
    if (nameTimer || !TR.enabled() || TR.name() || ls("wph-name-skip") === "1") return;
    nameTimer = setTimeout(function () { if ($("welcome").hidden) { $("who").hidden = false; } }, 15000);
  }
  function wireName() {
    function saveName() {
      var v = $("whoName").value.trim().slice(0, 60);
      if (!v) { $("whoName").focus(); return; }
      var had = !!TR.name();
      TR.name(v); $("who").hidden = true; renderMenu();
      track("name", { detail: had ? "changed" : "set" });
      toast("Thanks, " + v + ".");
    }
    $("whoSave").addEventListener("click", saveName);
    $("whoName").addEventListener("keydown", function (e) { if (e.key === "Enter") saveName(); });
    $("whoSkip").addEventListener("click", function () { ls("wph-name-skip", "1"); $("who").hidden = true; });
    $("nameBtn").addEventListener("click", function () {
      closeMenu(); $("whoName").value = TR.name(); $("who").hidden = false; $("whoName").focus();
    });
  }

  /* ------------------------------------------------------------ switches */
  function setTheme(t, log) {
    S.theme = t; ls("wph-theme", t); ls("wati-theme", t); ls("wfm-theme", t);
    document.documentElement.setAttribute("data-theme", t);
    $("themeSw").setAttribute("aria-pressed", String(t === "dark"));
    $("miTheme").setAttribute("aria-checked", String(t === "dark"));
    Object.keys(FR).forEach(applySettings);
    if (log) track("toggle", { detail: "theme", target: t });
  }
  function setDetail(on, log) {
    S.detail = on; ls("wph-detail", on ? "on" : "off"); ls("wati-detail", on ? "on" : "off");
    $("detailSw").setAttribute("aria-checked", String(on));
    $("miDetail").setAttribute("aria-checked", String(on));
    Object.keys(FR).forEach(applySettings);
    if (log) track("toggle", { detail: "details", target: on ? "on" : "off" });
  }
  function setInternal(on, log) {
    S.internal = on; ls("wph-internal", on ? "on" : null);
    $("internalSw").setAttribute("aria-checked", String(on));
    Object.keys(FR).forEach(applySettings);
    if (log) track("toggle", { detail: "internal", target: on ? "on" : "off" });
  }
  function setLang(code, log) {
    var was = S.lang;
    S.lang = code; ls("wph-lang", code);
    $("langSel").value = code;
    document.documentElement.lang = code;
    Object.keys(FR).forEach(function (k) {
      if (k === "compare") { if (was !== "en" && code === "en") reloadFrame(k); else applySettings(k); }
      else applySettings(k);
    });
    if (log) track("toggle", { detail: "language", target: code });
  }
  function closeMenu() { $("moreMenu").hidden = true; $("moreBtn").setAttribute("aria-expanded", "false"); }
  function renderMenu() {
    var n = TR.name();
    $("nameBtn").textContent = n ? "Your name: " + n : "Add your name";
    $("nameBtn").hidden = !TR.enabled();
    $("buildInfo").textContent = "Version " + (CFG.version || "") + " \u00b7 prices checked " + (CFG.checked || "");
  }
  function wireBars() {
    $("viewSeg").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-view]"); if (!b) return;
      open(b.dataset.view, S.list || defaultList(), "nav");
    });
    $("regionRow").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-group]"); if (!b) return;
      open(S.view || "compare", groupFirst(b.dataset.group), "nav");
    });
    $("listRow").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-list]"); if (!b) return;
      open(S.view || "compare", b.dataset.list, "subnav");
    });
    $("hubShowPlans").addEventListener("click", function () {
      var w = frameWin("calc:" + S.list); if (!w) return;
      var el = w.document.getElementById("planSummary");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      track("calc", { detail: "show_plans", target: "hub" });
    });
    $("homeLink").addEventListener("click", function (e) { e.preventDefault(); W.view = null; showWelcome(); });
    $("themeSw").addEventListener("click", function () { setTheme(S.theme === "dark" ? "light" : "dark", true); });
    $("detailSw").addEventListener("click", function () { setDetail(!S.detail, true); });
    /* on phones the two switches live in the ... menu */
    $("miTheme").addEventListener("click", function () { setTheme(S.theme === "dark" ? "light" : "dark", true); });
    $("miDetail").addEventListener("click", function () { setDetail(!S.detail, true); });
    $("internalSw").addEventListener("click", function () { setInternal(!S.internal, true); });
    $("langSel").addEventListener("change", function () { setLang(this.value, true); });
    $("moreBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      var m = $("moreMenu"); m.hidden = !m.hidden; this.setAttribute("aria-expanded", String(!m.hidden));
    });
    document.addEventListener("click", function (e) { if (!$("moreMenu").hidden && !e.target.closest(".more")) closeMenu(); });
    $("pickRegion").addEventListener("click", function () { closeMenu(); W.view = S.view; showWelcome("region"); });
    $("geoAgain").addEventListener("click", function () {
      closeMenu(); W.view = S.view || "compare"; GEO.done = false;
      showWelcome(); detectGeo(true); geoStep();
    });
  }

  /* ------------------------------------------------------------ boot */
  function build(cfg, regions, db, names, calcFiles) {
    CFG = cfg; NAMES = names;
    ORDER = db.__order.slice();
    ORDER.forEach(function (i) {
      var e = db[i];
      LISTS[i] = { id: i, group: e.group, name: e.name, short: e.name.replace(/ \(.*\)$/, ""), ccy: e.ccy };
    });
    GROUPS = KB.groups(db, regions);
    GROUPS.forEach(function (g) { GROUP_OF[g[0]] = g; });
    /* country -> price list: overrides from config, else the list with the
       fewest home countries that includes it (ties: earlier list) */
    var home = {};
    calcFiles.forEach(function (f) { for (var id in f.lists) home[id] = f.lists[id].homeIsos || []; });
    Object.keys(names).forEach(function (c) {
      var best = null;
      ORDER.forEach(function (id) {
        var h = home[id] || [];
        if (h.indexOf(c) !== -1 && (!best || h.length < home[best].length)) best = id;
      });
      if (best) GEO_MAP[c] = best;
    });
    var ov = (cfg.geo && cfg.geo.overrides) || {};
    Object.keys(ov).forEach(function (c) { if (LISTS[ov[c]]) GEO_MAP[c] = ov[c]; });

    /* bars */
    var rr = $("regionRow");
    GROUPS.forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.dataset.group = g[0]; b.textContent = g[1];
      b.setAttribute("aria-pressed", "false");
      rr.appendChild(b);
    });
    var sel = $("langSel");
    cfg.languages.forEach(function (l) { var o = document.createElement("option"); o.value = l.code; o.textContent = l.name; sel.appendChild(o); });
    if (!cfg.languages.some(function (l) { return l.code === S.lang; })) S.lang = "en";
    sel.value = S.lang;
    $("themeSw").setAttribute("aria-pressed", String(S.theme === "dark"));
    $("detailSw").setAttribute("aria-checked", String(S.detail));
    $("miTheme").setAttribute("aria-checked", String(S.theme === "dark"));
    $("miDetail").setAttribute("aria-checked", String(S.detail));
    $("internalSw").setAttribute("aria-checked", String(S.internal));
    renderMenu();
    layout();
  }

  function boot() {
    Promise.all([KB.json("config/hub.json"), KB.text("kb/regions.md"), KB.json("data/countries.json")]).then(function (r) {
      var cfg = r[0], regions = KB.parseRegions(r[1]), tabs = regions.tabs.__order;
      TR.init({ endpoint: cfg.tracker && cfg.tracker.endpoint, token: cfg.tracker && cfg.tracker.token, build: cfg.version });
      return Promise.all([
        Promise.all([KB.text("kb/pricing/all-regions.md")].concat(tabs.map(function (g) { return KB.text("kb/pricing/" + g + ".md"); }))),
        Promise.all(tabs.map(function (g) { return KB.json("data/calculator/" + g + ".json"); }))
      ]).then(function (x) {
        build(cfg, regions, KB.parsePricing(x[0]), r[2].names, x[1]);
      });
    }).then(function () {
      wireBars(); wireWelcome(); wireName();
      $("loading").hidden = true;
      track("open", { detail: location.hash ? "link" : "direct",
        target: document.referrer ? document.referrer.replace(/^https?:\/\//, "").split("/")[0] : "" });
      detectGeo();
      var route = parseHash();
      if (route) open(route.view, route.list || defaultList(), "link");
      else showWelcome();
    }).catch(function (err) {
      $("loading").innerHTML = "";
      var p = document.createElement("div");
      p.style.cssText = "max-width:560px;padding:0 22px;text-align:center";
      p.innerHTML = "<p style='font-size:18px;font-weight:500;margin:0 0 8px'>The Pricing Hub could not start</p><p class='m'></p>";
      if (location.protocol === "file:") {
        /* browsers do not let a page opened from disk read the files next to it */
        p.querySelector(".m").innerHTML = "This page was opened as a file on your computer, and browsers block it from reading its price files. " +
          "Open it from its web address on GitHub Pages instead.<br><br>To preview it on your computer, open Terminal in this folder, run " +
          "<code>python3 -m http.server 8000</code> and go to <code>http://localhost:8000</code>.";
      } else {
        p.querySelector(".m").textContent = (err && err.message) || String(err);
      }
      $("loading").appendChild(p);
      $("loading").hidden = false;
      if (location.protocol === "file:") return;
      try { track("error", { detail: "boot: " + ((err && err.message) || err) }); TR.flush(); } catch (e) {}
    });
  }
  /* read-only view of the hub's state, for checks in the console and tests */
  window.__hubState = function () {
    return { view: S.view, list: S.list, lang: S.lang, theme: S.theme, detail: S.detail, internal: S.internal,
             frames: Object.keys(FR).map(function (k) { return [k, FR[k].ready]; }) };
  };
  boot();
})();
