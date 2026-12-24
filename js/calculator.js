/* Wati Pricing Hub - calculator.
   Loaded by js/calculator-boot.js once window.CALC holds CONFIG (from kb/pricing/),
   RATES (data/rates/), NAMES (data/countries.json) and LANGS (i18n/). */
(function(){
  "use strict";

  /* ============================================================
     Region configuration, generated at build time.
     ============================================================ */
  var CONFIG = window.CALC.CONFIG;

  /* Per-country per-message rates from the region's usage rate card
     (1 October 2026), in CONFIG.rateCcy.  Nine numbers per country:
     ISO: [growth mkt,util,auth, pro mkt,util,auth, business mkt,util,auth]
     Regions whose Growth and Pro share one card simply repeat those three. */
  var RATES = window.CALC.RATES;
  var NAMES = window.CALC.NAMES;

  var ALL_PLANS = ["growth","pro","business"];
  // Some regions do not sell every tier - mainland China starts at Pro.
  var PLAN_ORDER = ALL_PLANS.filter(function(k){
    return (CONFIG.hidePlans || []).indexOf(k) === -1 && CONFIG.plans[k];
  });
  var CATS = ["marketing","utility","authentication"];
  var CAT_META = {
    marketing:      { key:"rMarketing", label:"Marketing messages",      color:"var(--blue)",  i:0 },
    utility:        { key:"rUtility",   label:"Utility messages",        color:"var(--green)", i:1 },
    authentication: { key:"rAuth",      label:"Authentication messages", color:"var(--pink)",  i:2 }
  };
  var PLAN_OFFSET = { growth:0, pro:3, business:6 };
  var SERVICE_OFFSET = { growth:9, pro:10, business:11 };
  function serviceRate(planKey, iso){
    var row = RATES[iso];
    return row ? row[SERVICE_OFFSET[planKey]] : 0;
  }
  function rateFor(planKey, cat, iso){
    var row = RATES[iso];
    if (!row) return 0;
    return row[PLAN_OFFSET[planKey] + CAT_META[cat].i];
  }

  /* ------------------------------------------------------------------
     Translations. LANGS holds only the languages this region ships with;
     English is always the fallback and is captured from the markup at load,
     so a missing key simply shows the English.
     ------------------------------------------------------------------ */
  var LANGS = window.CALC.LANGS;
  var LANG_NAMES = { en:"English", es:"Espa\u00f1ol", pt:"Portugu\u00eas",
    id:"Bahasa Indonesia", ms:"Bahasa Melayu", "zh-Hans":"\u7b80\u4f53\u4e2d\u6587",
    "zh-Hant":"\u7e41\u9ad4\u4e2d\u6587", de:"Deutsch", fr:"Fran\u00e7ais" };
  var LANG = "en";
  var EN = {}, EN_PAD = {};

  function T(key, fallback){
    var d = LANGS[LANG];
    if (d && d[key]) return d[key];
    if (EN[key]) return EN[key];
    return fallback === undefined ? key : fallback;
  }

  function directNodes(el){
    var out = [];
    for (var i = 0; i < el.childNodes.length; i++){
      if (el.childNodes[i].nodeType === 3) out.push(el.childNodes[i]);
    }
    return out;
  }
  function setDirect(el, txt){
    var n = directNodes(el);
    if (!n.length){ el.appendChild(document.createTextNode(txt)); return; }
    n[0].nodeValue = txt;
    for (var i = 1; i < n.length; i++) n[i].nodeValue = "";
  }

  function captureEnglish(){
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
      var k = el.getAttribute("data-i18n");
      if (EN[k] === undefined){
        var t = directNodes(el).map(function(n){ return n.nodeValue; }).join("");
        EN[k] = t.replace(/\s+/g, " ").trim();
        EN_PAD[k] = [/^\s/.test(t) ? " " : "", /\s$/.test(t) ? " " : ""];
      }
    });
  }

  // Translations reorder words, so runtime strings interpolate by position
  // rather than by concatenation.
  function F(key, fallback){
    var t = T(key, fallback), a = arguments;
    return t.replace(/\{(\d)\}/g, function(_, i){
      var v = a[Number(i) + 2];
      return v === undefined ? "" : String(v);
    });
  }

  // Controls built once at load re-render themselves when the language changes.
  var LANG_HOOKS = [];

  var HEADLINE_HTML = null;
  function applyLang(){
    document.documentElement.lang = LANG;
    var h1 = $("headline");
    if (h1){
      if (HEADLINE_HTML === null) HEADLINE_HTML = h1.innerHTML;
      if (LANG === "en") h1.innerHTML = HEADLINE_HTML;
      else h1.textContent = T("t001", "");
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-group]"), function(el){
      el.label = el.getAttribute("data-i18n-group") === "home"
        ? CONFIG.region : T("grpRest", "Everywhere else");
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function(el){
      if (el.getAttribute("data-i18n-skip")) return;
      var k = el.getAttribute("data-i18n");
      var pad = EN_PAD[k] || ["", ""];
      setDirect(el, pad[0] + T(k, EN[k]) + pad[1]);
    });
    rebuildAddons();
    rebuildCcyOptions();
    LANG_HOOKS.forEach(function(f){ try { f(); } catch(e){} });
    render();
  }

  // Astra AI agents included with each plan. null means unlimited.
  var ASTRA = { growth:1, pro:2, business:null };

  var PRESETS = {
    marketing:{ mkt:20000, util:2000,  auth:0,     svc:500,   agents:3, trig:1500, ai:0,     mac:600,  advanced:false },
    support:  { mkt:2000,  util:8000,  auth:0,     svc:12000, agents:8, trig:9000, ai:6000,  mac:2200, advanced:true  },
    orders:   { mkt:3000,  util:20000, auth:0,     svc:3000,  agents:4, trig:6000, ai:0,     mac:1400, advanced:false },
    otp:      { mkt:0,     util:2000,  auth:20000, svc:500,   agents:2, trig:1000, ai:0,     mac:300,  advanced:false },
    mixed:    { mkt:15000, util:10000, auth:0,     svc:2000,  agents:5, trig:4000, ai:0,     mac:1200, advanced:false }
  };

  var state = {
    country: (CONFIG.defaultCountry && RATES[CONFIG.defaultCountry]) ? CONFIG.defaultCountry
             : (RATES["IN"] ? "IN" : Object.keys(RATES)[0]),
    useCase:"mixed", numbers:1, agents:3, macs:1200,
    mkt:15000, util:10000, auth:0, service:0,
    triggers:2000, aiCredits:0,
    needShopify:false,
    aiAgents:1, needVoice:false, addons:{},
    discount:0, discOverride:{},
    cycle:"annual",
    planPick:"auto",
    outCcy: CONFIG.defaultOutCcy || CONFIG.planCcy
  };

  /* ============================================================
     Currency. Two amount pools:
       plan  - priced in CONFIG.planCcy (EUR / GBP / USD)
       usd   - messages and Shopify, always USD
     Everything is converted into state.outCcy for display.
     ============================================================ */
  var FX = { rates:null, live:false, when:null, source:null };

  function rateOf(ccy){
    var r = FX.rates || CONFIG.fallbackRates;
    return r[ccy];
  }
  function conv(amount, from, to){
    if (!amount) return 0;
    if (from === to) return amount;
    var rf = rateOf(from), rt = rateOf(to);
    if (!rf || !rt) return NaN;
    return amount / rf * rt;                 // rates are per 1 USD
  }
  function ccyAvailable(ccy){ return !!rateOf(ccy); }
  // Three pools: plan currency, USD (Shopify), and the rate-card currency.
  function poolCcy(tag){
    if (tag === "plan") return CONFIG.planCcy;
    if (tag === "rate") return CONFIG.rateCcy;
    return "USD";
  }

  function money(amount, from){
    var v = conv(amount, from || CONFIG.planCcy, state.outCcy);
    if (isNaN(v)) return "-";
    try {
      return new Intl.NumberFormat(undefined, {
        style:"currency", currency:state.outCcy,
        minimumFractionDigits:0, maximumFractionDigits:0
      }).format(Math.round(v));
    } catch(e){ return state.outCcy + " " + Math.round(v).toLocaleString(); }
  }
  function moneyFine(amount, from){
    var v = conv(amount, from || CONFIG.planCcy, state.outCcy);
    if (isNaN(v)) return "-";
    try {
      return new Intl.NumberFormat(undefined, {
        style:"currency", currency:state.outCcy,
        minimumFractionDigits:4, maximumFractionDigits:4
      }).format(v);
    } catch(e){ return state.outCcy + " " + v.toFixed(4); }
  }
  function msgRate(r){
    return CONFIG.rateSymbol + r.toFixed(5).replace(/0+$/,"").replace(/\.$/,"");
  }
  // Follows the chosen language and the region it is sold in, so thousands
  // group the way the reader expects rather than the way en-US does.
  function localeTag(){
    return (CONFIG.locales && CONFIG.locales[LANG]) || LANG || "en-US";
  }
  function count(n){
    try { return n.toLocaleString(localeTag()); }
    catch(e){ return n.toLocaleString("en-US"); }
  }
  // "Pro and Business", not "Pro, Business".
  function joinList(items){
    var and = T("listAnd", " and ");
    if (items.length < 2) return items[0] || "";
    return items.slice(0, -1).join(", ") + and + items[items.length - 1];
  }
  function $(id){ return document.getElementById(id); }

  /* ---------------- live rates ---------------- */
  function applyRates(map, source, url, asOf){
    var clean = {};
    Object.keys(map).forEach(function(k){
      var v = map[k];
      if (typeof v === "number" && isFinite(v) && v > 0) clean[k.toUpperCase()] = v;
    });
    clean.USD = 1;
    FX.rates = clean; FX.live = true; FX.when = new Date();
    FX.source = source; FX.url = url; FX.asOf = asOf || null;
  }

  // Two independent public endpoints, both key-free, HTTPS and CORS-enabled, so
  // this works from any static host. cache:"no-store" plus a cache-buster makes
  // the Refresh button actually re-request instead of replaying a cached body.
  function fetchRates(){
    renderFx("loading");
    var bust = "_=" + Date.now();
    var opts = { cache:"no-store", mode:"cors" };

    var primary = "https://api.frankfurter.dev/v2/rates?base=USD&" + bust;
    var secondary = "https://open.er-api.com/v6/latest/USD?" + bust;

    fetch(primary, opts).then(function(r){
      if (!r.ok) throw new Error("http " + r.status);
      return r.json();
    }).then(function(j){
      if (!Array.isArray(j) || !j.length) throw new Error("shape");
      var map = {}, newest = null;
      j.forEach(function(row){
        if (row && row.quote) map[row.quote] = row.rate;
        if (row && row.date && (!newest || row.date > newest)) newest = row.date;
      });
      if (!map.EUR) throw new Error("empty");
      applyRates(map, "Frankfurter", "https://frankfurter.dev", newest);
      rebuildCcyOptions(); render();
    }).catch(function(){
      fetch(secondary, opts).then(function(r){
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function(j){
        if (!j || !j.rates) throw new Error("shape");
        var d = j.time_last_update_utc
          ? new Date(j.time_last_update_utc).toISOString().slice(0,10) : null;
        applyRates(j.rates, "Exchange Rate API", "https://www.exchangerate-api.com", d);
        rebuildCcyOptions(); render();
      }).catch(function(){
        FX.rates = null; FX.live = false; FX.source = null; FX.asOf = null;
        rebuildCcyOptions(); render();
      });
    });
  }

  function renderFx(mode){
    var el = $("fxline");
    if (mode === "loading"){ el.innerHTML = T("fxLoading","Fetching today\u2019s exchange rates\u2026"); return; }
    var one, per;
    if (state.outCcy === "USD"){
      one = "1 USD"; per = "";
    } else {
      var v = conv(1, "USD", state.outCcy);
      per = isNaN(v) ? "" : "1 USD = <b>" + v.toLocaleString(undefined,{maximumFractionDigits:4}) + " " + state.outCcy + "</b>";
    }
    var bits = [];
    if (per) bits.push(per);
    if (FX.live){
      // These feeds publish once a day, so show the rate's own date rather than
      // implying a live tick. Refresh is for recovering a failed load or picking
      // up the next daily publication.
      bits.push(FX.asOf ? F("fxDated","rate dated {0}", FX.asOf) : T("fxLatest","latest published rate"));
      bits.push(F("fxBy", "rates by {0}",
        '<a href="' + FX.url + '" target="_blank" rel="noopener">' + FX.source + '</a>'));
    } else {
      bits.push('<span class="fxbad">' + F("fxOffline",
        "Live rates unavailable - offline reference rates from {0} in use. Do not quote from this.",
        T("fxAsOfDate", CONFIG.fallbackAsOf)) + '</span>');
    }
    el.innerHTML = bits.join(" \u00b7 ") + ' <button type="button" id="fxRetry">' +
      T("fxRefresh","Refresh rates") + '</button>';
    $("fxRetry").addEventListener("click", fetchRates);
  }

  /* ============================================================
     The maths
     ============================================================ */
  // Utility inside the 24-hour window became billable on 1 October 2026, so the
  // whole utility volume is charged. Service messages are billable beyond the
  // free monthly allowance.
  function billableVolumes(){
    var freeService = Math.min(state.service, CONFIG.serviceFree);
    return {
      marketing: state.mkt,
      utility: state.util,
      authentication: state.auth,
      service: state.service - freeService,
      freeService: freeService,
      total: state.mkt + state.util + state.auth + state.service
    };
  }

  function estimate(planKey){
    var plan = CONFIG.plans[planKey];
    var vol = billableVolumes();
    var subLines = [], msgLines = [], reasons = [];
    var cap = (plan.broadcastCap === null) ? Infinity : plan.broadcastCap;
    var maxNumbers = (plan.numbers === null) ? Infinity : plan.numbers;

    if (state.agents > plan.seats && plan.extraSeat === null){
      reasons.push(F("rSeats", "Includes {0} users with no way to add more - you need {1}.",
        plan.seats, state.agents));
    }
    if (state.numbers > maxNumbers){
      reasons.push(F("rNumbers", "Supports one WhatsApp number; you need {0}.", state.numbers));
    }
    // MAC bundle regions size the plan on active contacts. Growth is a hard
    // ceiling with no top-up; Pro and Business buy packs of 250 up to their own.
    var macLine = null;
    if (CONFIG.mac){
      var M = CONFIG.mac, mBase = M.base[planKey], mCeil = M.ceil[planKey];
      if (mCeil !== null && state.macs > mCeil){
        reasons.push(F(mCeil === mBase ? "rMacHard" : "rMacCeil",
          mCeil === mBase
            ? "Includes {0} active contacts a month and cannot be topped up; you need {1}."
            : "Tops out at {0} active contacts a month even with add-ons; you need {1}.",
          count(mCeil), count(state.macs)));
      } else if (state.macs > mBase){
        var packs = Math.ceil((state.macs - mBase) / M.pack);
        macLine = { ccy:"plan", grp:"macs", amount: packs * M.price, extra:true,
          name: F("rMacPacks", "{0} extra active contacts", count(packs * M.pack)),
          sub: count(packs) + " \u00d7 " + count(M.pack) + " \u00d7 " + money(M.price) };
      }
    }
    // The broadcast cap covers campaign sends. Authentication is API-triggered
    // one-to-one, so it doesn't count towards it.
    var broadcastVolume = state.mkt + state.util;
    if (broadcastVolume > cap){
      reasons.push(F("rCap", "Broadcasts are capped at {0} a month; your marketing plus utility volume is {1}.",
        count(cap), count(broadcastVolume)));
    }
    // Astra agents ship with the plan: 1 on Growth, 2 on Pro, unlimited on Business.
    var agentCap = ASTRA[planKey];
    if (agentCap !== null && state.aiAgents > agentCap){
      reasons.push(F(agentCap === 1 ? "rAgents1" : "rAgentsN",
        agentCap === 1 ? "Comes with {0} Astra AI agent; you asked for {1}."
                       : "Comes with {0} Astra AI agents; you asked for {1}.",
        agentCap, state.aiAgents));
    }
    if (state.needVoice && planKey !== "business"){
      reasons.push(T("rVoice", "Voice AI agents are Business only."));
    }
    // Each add-on can only be bought from a given plan upward.
    (CONFIG.addons || []).forEach(function(a){
      if (!state.addons[a.k]) return;
      var need = a.minPlan || "growth";
      if (PLAN_RANK[planKey] < PLAN_RANK[need]){
        reasons.push(F("rAddon", "{0} needs {1} or above.",
          T("ao_" + a.k, a.label), CONFIG.plans[need].label));
      }
    });

    var base = plan.prices[state.cycle];
    // Under MAC pricing the plan's allowance is its active contacts, which carry
    // the automations and AI credits, so the line quotes those instead of the
    // trigger and credit inclusions that only apply elsewhere.
    var planSub = plan.seats + " " + T("rUsers","users") + " \u00b7 " + (CONFIG.mac
      ? F("pMacInc", "{0} active contacts, carrying {1} automations and {2} AI credits",
          count(CONFIG.mac.base[planKey]), count(CONFIG.mac.base[planKey] * CONFIG.mac.fup[planKey]),
          count(CONFIG.mac.base[planKey] * CONFIG.mac.fup[planKey]))
      : count(plan.triggers) + " " + T("rTriggers","triggers") + " \u00b7 " +
        count(plan.aiCredits) + " " + T("rCredits","Wati AI credits"));
    subLines.push({ ccy:"plan", grp:"plan", amount:base, name: F("rPlanOf", "{0} plan", plan.label),
      sub: planSub });

    var extraSeats = Math.max(0, state.agents - plan.seats);
    if (extraSeats > 0 && plan.extraSeat !== null){
      subLines.push({ ccy:"plan", grp:"seats", amount: extraSeats * plan.extraSeat, extra:true,
        name: extraSeats + " " + T("rExtraUsers","extra users"),
        sub: count(extraSeats) + " \u00d7 " + money(plan.extraSeat) });
    }

    if (macLine) subLines.push(macLine);

    var extraNumbers = Math.max(0, state.numbers - 1);
    if (extraNumbers > 0 && maxNumbers === Infinity){
      subLines.push({ ccy:"plan", grp:"numbers", amount: extraNumbers * CONFIG.extraNumber, extra:true,
        name: extraNumbers + " " + T("rExtraNumbers","extra WhatsApp numbers"),
        sub: count(extraNumbers) + " \u00d7 " + money(CONFIG.extraNumber) });
    }

    var trigBand = band(CONFIG.sessionTiers, Math.max(0, state.triggers - plan.triggers), null);
    if (trigBand.price > 0){
      subLines.push({ ccy:"plan", grp:"triggers", amount: trigBand.price, extra:true,
        name: T("rExtraTriggers","Extra automation triggers"),
        sub: count(trigBand.need) + " over the included " + count(plan.triggers) +
             " - " + count(trigBand.size) + " band" + (trigBand.over ? ", top band" : "") });
    }

    var aiBand = band(CONFIG.aiTiers, Math.max(0, state.aiCredits - plan.aiCredits), CONFIG.aiTop);
    if (aiBand.price > 0){
      subLines.push({ ccy:"plan", grp:"credits", amount: aiBand.price, extra:true,
        name: T("rExtraCredits","Extra Wati AI credits"),
        sub: count(aiBand.need) + " over the included " + count(plan.aiCredits) +
             " - " + count(aiBand.size) + " band" + (aiBand.over ? "+, top band" : "") });
    }

    addonLines(planKey).forEach(function(l){ subLines.push(l); });

    if (state.needShopify){
      subLines.push({ k:"shopify", ccy:"USD", grp:"addons", amount: CONFIG.shopifyUsd, extra:true,
        name: T("rShopify","Shopify integration"), sub:"$4.99 a month, billed in USD" });
    }

    CATS.forEach(function(cat){
      var v = vol[cat];
      if (!v) return;
      var r = rateFor(planKey, cat, state.country);
      msgLines.push({ ccy:"rate", grp:"messages", amount: v * r, cat:cat,
        name: T(CAT_META[cat].key, CAT_META[cat].label),
        sub: count(v) + " \u00d7 " + msgRate(r) });
    });
    if (state.service > 0){
      var sr = serviceRate(planKey, state.country);
      if (vol.freeService > 0){
        msgLines.push({ ccy:"rate", amount:0, free:true,
          name: T("rSvcFree","Service messages, free allowance"), sub: count(vol.freeService) + " of " + count(CONFIG.serviceFree) });
      }
      if (vol.service > 0){
        msgLines.push({ ccy:"rate", grp:"messages", amount: vol.service * sr, cat:"service",
          name: T("rService","Service messages"), sub: count(vol.service) + " \u00d7 " + msgRate(sr) });
      }
    }

    // Subtotals kept per source currency, converted only for display.
    function sum(lines, ccy){
      return lines.reduce(function(s,l){ return s + (l.ccy === ccy ? l.amount : 0); }, 0);
    }
    var subPlan = sum(subLines, "plan"), subUsd = sum(subLines, "USD");
    var msgRaw  = sum(msgLines, "rate");

    var totalOut = conv(subPlan, CONFIG.planCcy, state.outCcy)
                 + conv(subUsd, "USD", state.outCcy)
                 + conv(msgRaw, CONFIG.rateCcy, state.outCcy);

    return {
      key:planKey, plan:plan, subLines:subLines, msgLines:msgLines, reasons:reasons,
      eligible: reasons.length === 0,
      subPlan:subPlan, subUsd:subUsd, msgRaw:msgRaw,
      subOut: conv(subPlan, CONFIG.planCcy, state.outCcy) + conv(subUsd, "USD", state.outCcy),
      msgOut: conv(msgRaw, CONFIG.rateCcy, state.outCcy),
      totalOut: totalOut,
      platformOut: conv(base, CONFIG.planCcy, state.outCcy),
      seatOut: conv(extraSeats * (plan.extraSeat || 0), CONFIG.planCcy, state.outCcy),
      volumes:vol, extraSeats:extraSeats, trigBand:trigBand, aiBand:aiBand,
      marketingRate: rateFor(planKey, "marketing", state.country)
    };
  }

  /* ------------------------------------------------------------------
     Banded pricing. The rate card sells extra automation triggers and extra
     Wati AI credits in bands, not per unit: you buy the first band that
     covers what you need and pay that band's price.
     ------------------------------------------------------------------ */
  function band(tiers, need, topPrice){
    if (need <= 0) return { need:0, size:0, price:0, over:false };
    for (var i = 0; i < tiers.length; i++){
      if (need <= tiers[i][0]) return { need:need, size:tiers[i][0], price:tiers[i][1], over:false };
    }
    var last = tiers[tiers.length - 1];
    return { need:need, size:last[0], price:(topPrice == null ? last[1] : topPrice), over:true };
  }

  /* Per-user add-ons are sold in packs of five. Eight users is two packs, so
     ten seats are billed; the minimum purchase is one pack. */
  var ADDON_PACK = CONFIG.addonPack || 5;
  function packWord(){
    return ADDON_PACK === 10 ? T("aoBilled10","billed in packs of 10")
                             : T("aoBilled","billed in packs of 5");
  }
  function addonSeats(qty){
    return Math.ceil(Math.max(qty, ADDON_PACK) / ADDON_PACK) * ADDON_PACK;
  }
  function addonFree(a, planKey){
    return !!(a.free && a.free.indexOf(planKey) !== -1);
  }
  var PLAN_RANK = { growth:0, pro:1, business:2 };

  /* ------------------------------------------------------------------
     Discounts. One headline percentage covers the whole bill; any single
     line can be overridden, so 10% overall with 20% on extra users and
     numbers is one headline figure plus two overrides.
     ------------------------------------------------------------------ */
  var DISC_GROUPS = ([
    { k:"plan",     label:"Plan fee" },
    { k:"seats",    label:"Extra users" },
    { k:"macs",     label:"Extra active contacts" },
    { k:"numbers",  label:"Extra WhatsApp numbers" },
    { k:"triggers", label:"Extra automation triggers" },
    { k:"credits",  label:"Extra Wati AI credits" },
    { k:"addons",   label:"Add-ons" },
  ]).filter(function(G){
    // Nothing is billed for automations or AI credits under MAC pricing, so the
    // discount panel should not offer a row for them. The reverse holds outside
    // the MAC regions: there are no active contacts to discount.
    if (CONFIG.mac) return G.k !== "triggers" && G.k !== "credits";
    return G.k !== "macs";
  });
  // Message charges come out of the prepaid wallet at rate-card cost, so they
  // are not part of the discountable package and get no row.
  var DISC_MSG = "messages";
  function discFixed(g){
    for (var i = 0; i < DISC_GROUPS.length; i++){
      if (DISC_GROUPS[i].k === g) return !!DISC_GROUPS[i].fixed;
    }
    return false;
  }
  function discPct(g){
    if (discFixed(g)) return 0;
    var o = state.discOverride[g];
    return (o === undefined || o === null) ? state.discount : o;
  }

  function addonLines(planKey){
    var out = [];
    (CONFIG.addons || []).forEach(function(a){
      var v = state.addons[a.k];
      if (!v) return;
      var ccy = a.ccy === "USD" ? "USD" : "plan";
      if (addonFree(a, planKey)){
        out.push({ k:a.k, unit:a.unit, ccy:ccy, grp:"addons", amount:0, extra:true, addon:true, free:true,
          name: T("ao_" + a.k, a.label), sub: T("aoFree","included on this plan") });
      } else if (a.unit === "agent"){
        out.push({ k:a.k, unit:a.unit, ccy:ccy, grp:"addons", amount: a.p * v, extra:true, addon:true,
          name: T("ao_" + a.k, a.label),
          sub: count(v) + " \u00d7 " + money(a.p, a.ccy) + " " + T("perAgent","an agent") });
      } else if (a.unit === "user"){
        var seats = addonSeats(v);
        out.push({ k:a.k, unit:a.unit, ccy:ccy, grp:"addons", amount: a.p * seats, extra:true, addon:true,
          name: T("ao_" + a.k, a.label),
          sub: count(v) + " " + T("rUsers","users") + " \u2192 " + count(seats) + " " +
               packWord() + " \u00d7 " + money(a.p, a.ccy) });
      } else {
        out.push({ k:a.k, unit:a.unit, ccy:ccy, grp:"addons", amount: a.p, extra:true, addon:true,
          name: T("ao_" + a.k, a.label), sub: money(a.p, a.ccy) + " " + T("perMonth","a month") });
      }
    });
    return out;
  }

  function recommend(all){
    var ok = PLAN_ORDER.map(function(k){ return all[k]; }).filter(function(e){ return e.eligible; });
    if (ok.length) return ok.sort(function(a,b){ return a.totalOut - b.totalOut; })[0];
    return all.business;
  }

  function fmtIn(v, ccy){
    if (isNaN(v)) return "-";
    try {
      return new Intl.NumberFormat(undefined,{style:"currency",currency:ccy,
        minimumFractionDigits:0,maximumFractionDigits:0}).format(Math.round(v));
    } catch(e){ return ccy + " " + Math.round(v).toLocaleString(); }
  }

  function fmtOut(v){
    if (isNaN(v)) return "-";
    try {
      return new Intl.NumberFormat(undefined,{style:"currency",currency:state.outCcy,
        minimumFractionDigits:0,maximumFractionDigits:0}).format(Math.round(v));
    } catch(e){ return state.outCcy + " " + Math.round(v).toLocaleString(); }
  }

  // The after-discount total for any plan, so the plan buttons can show it too.
  function netTotalOf(e){
    var g = {};
    e.subLines.concat(e.msgLines).forEach(function(l){
      var k = l.grp || "plan";
      g[k] = (g[k] || 0) + conv(l.amount, poolCcy(l.ccy), state.outCcy);
    });
    var off = 0;
    DISC_GROUPS.forEach(function(G){
      var base = g[G.k] || 0, pct = discPct(G.k);
      if (base > 0 && pct > 0) off += base * pct / 100;
    });
    return e.totalOut - off;
  }

  /* ============================================================
     Render
     ============================================================ */
  var lastGrand = null;

  function render(){
    var all = {};
    PLAN_ORDER.forEach(function(k){ all[k] = estimate(k); markPending(all[k]); });
    var best = recommend(all);
    var pick = (state.planPick === "auto") ? best : all[state.planPick];
    renderAddonPrices(pick.key);

    var cname = NAMES[state.country] || state.country;
    $("countryHint").innerHTML = F("hintCountry",
      "On {0}, marketing to {1} costs {2} a message and utility {3}. Switch country and the whole bill reprices.",
      pick.plan.label, cname,
      msgRate(rateFor(pick.key,"marketing",state.country)),
      msgRate(rateFor(pick.key,"utility",state.country)));
    $("numbersHint").textContent = state.numbers > 1
      ? F("hintNumbers", "{0} numbers - only the Business plan supports this, plus {1} a month each beyond the first.",
          state.numbers, money(CONFIG.extraNumber))
      : T("hintNumber1", "One number. Any plan can do this.");
    $("agentsHint").textContent = seatHint();
    $("seatNote").textContent = (CONFIG.plans.growth.extraSeat === null ||
                                 CONFIG.plans.growth.extraSeat === undefined)
      ? F("seatNoteFixed",
          "Everyone answering chats needs a seat. Growth includes {0} and cannot be topped up at any price.",
          count(CONFIG.plans.growth.seats))
      : F("seatNoteTop",
          "Everyone answering chats needs a seat. Growth includes {0}; extra seats are {1} each.",
          count(CONFIG.plans.growth.seats), money(CONFIG.plans.growth.extraSeat));
    renderMac();

    $("planName").textContent = "Wati " + pick.plan.label;
    $("verdict").innerHTML = (state.planPick === "auto")
      ? verdictText(pick, all)
      : pinnedVerdict(pick, best);
    // Each plan button carries its own total, so the step up is visible at a glance.
    Array.prototype.forEach.call($("planPick").children, function(b){
      b.setAttribute("aria-pressed", String(b.dataset.plan === state.planPick));
      var tag = b.querySelector("small");
      if (!tag) return;
      var e = b.dataset.plan === "auto" ? best : all[b.dataset.plan];
      if (!e){ tag.textContent = ""; return; }
      tag.textContent = fmtOut(netTotalOf(e)) + (pend("plan." + e.key + "." + CYC[state.cycle]) ? " ?" : "");
      tag.className = e.eligible ? "" : "no";
      b.title = e.eligible ? "" : e.reasons.join(" ");
    });
    renderPinned(pick, best);
    renderPendBar(pick);

    var wb = $("warnbar");
    if (!FX.live && state.outCcy !== CONFIG.planCcy){
      wb.hidden = false;
      wb.textContent = T("wbPlain", "Live exchange rates could not be loaded, so this total uses static reference rates. Use Refresh rates in the quote panel before quoting.");
    } else if (!FX.live && CONFIG.rateCcy !== CONFIG.planCcy){
      wb.hidden = false;
      wb.textContent = T("wbUsd", "Live exchange rates could not be loaded. Message charges are billed in USD, so the total uses a static reference rate. Use Refresh rates in the quote panel before quoting.");
    } else { wb.hidden = true; }

    var box = $("lines");
    box.innerHTML = "";
    addGroup(box, T("rSubHead","Subscription - billed on your plan cycle"), pick.subLines, pick.subOut,
             T("rSubTotal","Subscription subtotal"));
    addGroup(box, T("rMsgHead","Messages - from your prepaid wallet"), pick.msgLines, pick.msgOut,
             T("rMsgTotal","Wallet subtotal"));

    // Discounts are applied for display only; every line above stays at list price.
    var gBase = {};
    pick.subLines.concat(pick.msgLines).forEach(function(l){
      var g = l.grp || "plan";
      gBase[g] = (gBase[g] || 0) + conv(l.amount, poolCcy(l.ccy), state.outCcy);
    });
    var discAmt = 0, offRows = [];
    void DISC_MSG;
    DISC_GROUPS.forEach(function(G){
      var base = gBase[G.k] || 0, pct = discPct(G.k);
      if (base > 0 && pct > 0){
        discAmt += base * pct / 100;
        if (state.discOverride[G.k] !== undefined) offRows.push(pct + "% " + T("dg_" + G.k, G.label));
      }
    });
    var netTotal = pick.totalOut - discAmt;
    (DISC_ROWS || []).forEach(function(r){
      var base = gBase[r.G.k] || 0;
      r.row.hidden = !(base > 0);
      setDirect(r.lab, T("dg_" + r.G.k, r.G.label));
      r.amt.textContent = fmtOut(base);
      if (!r.G.fixed) r.inp.placeholder = String(state.discount);
    });
    var dOut = $("discOut");
    if (discAmt > 0){
      var eff = pick.totalOut > 0 ? Math.round(discAmt / pick.totalOut * 1000) / 10 : 0;
      dOut.hidden = false;
      dOut.innerHTML = "<b>" + T("discOff","You give away") + " " + fmtOut(discAmt) + "</b> " +
        T("discPerMonth","a month") + " \u00b7 " + eff + "% " + T("discEff","of the bill") +
        (offRows.length ? "<br>" + offRows.join(" \u00b7 ") : "") +
        "<br><span class=\"was\">" + fmtOut(pick.totalOut) + "</span> \u2192 <b>" +
        fmtOut(netTotal) + "</b> " + T("discNet","after discount") +
        "<br>" + fmtOut(discAmt * 12) + " " + T("discYear","given away over a year");
    } else {
      dOut.hidden = true; dOut.innerHTML = "";
    }

    var g = $("grand");
    g.textContent = fmtOut(netTotal);
    // Show what Wati actually bills alongside the quoted currency.
    var ga = $("grandAlt");
    if (state.outCcy !== CONFIG.planCcy){
      var billed = conv(netTotal, state.outCcy, CONFIG.planCcy);
      ga.hidden = false;
      ga.textContent = "= " + fmtIn(billed, CONFIG.planCcy) + " " +
        T("billedIn","billed in") + " " + CONFIG.planCcy;
    } else {
      ga.hidden = true; ga.textContent = "";
    }
    $("cycleLabel").textContent = F("cycShown", "{0} \u00b7 shown in {1}", cycleSub(), state.outCcy);
    if (lastGrand !== null && Math.round(netTotal) !== lastGrand){
      g.classList.remove("pulse"); void g.offsetWidth; g.classList.add("pulse");
    }
    lastGrand = Math.round(netTotal);
    $("mbPlan").textContent = "Wati " + pick.plan.label;
    $("mbTotal").textContent = fmtOut(netTotal);

    var mk = conv(pick.volumes.marketing * rateFor(pick.key,"marketing",state.country), CONFIG.rateCcy, state.outCcy);
    var ut = conv(pick.volumes.utility * rateFor(pick.key,"utility",state.country) +
                  pick.volumes.authentication * rateFor(pick.key,"authentication",state.country) +
                  pick.volumes.service * serviceRate(pick.key,state.country), CONFIG.rateCcy, state.outCcy);
    var addons = pick.subOut - pick.platformOut - pick.seatOut;
    var parts = [
      { v:pick.platformOut, label:T("bdPlan","Plan"), color:"var(--black)" },
      { v:mk,               label:T("bdMarketing","Marketing"), color:"var(--blue)" },
      { v:ut,               label:T("bdUtility","Utility, OTP & service"), color:"var(--green)" },
      { v:pick.seatOut + Math.max(0,addons), label:T("bdAddons","Users & add-ons"), color:"var(--yellow)" }
    ];
    var sum = parts.reduce(function(s,p){ return s + (isNaN(p.v)?0:p.v); },0) || 1;
    var bars = $("comp").children;
    parts.forEach(function(p,i){
      var w = isNaN(p.v) ? 0 : p.v/sum*100;
      bars[i].style.width = w + "%";
      bars[i].style.background = p.color;
    });
    $("clegend").innerHTML = parts.filter(function(p){ return p.v > 0; }).map(function(p){
      return '<span><i style="background:'+p.color+'"></i>'+p.label+' <b>'+Math.round(p.v/sum*100)+'%</b></span>';
    }).join("");

    // Volume mix, in messages rather than money: the split an AE talks through.
    (function(){
      var v = pick.volumes;
      var seg = [
        { n: v.marketing,      label: T("t018","Marketing"),      color:"var(--blue)" },
        { n: v.utility,        label: T("t020","Utility"),        color:"var(--green)" },
        { n: v.authentication, label: T("t022","Authentication"), color:"var(--pink)" },
        { n: v.service,        label: T("mixSvc","Service"),      color:"var(--yellow)" }
      ];
      var tot = seg.reduce(function(a,b){ return a + b.n; }, 0);
      var bars = $("mixbar").children;
      seg.forEach(function(p, i){
        bars[i].style.width = (tot ? p.n / tot * 100 : 0) + "%";
        bars[i].style.background = p.color;
      });
      $("mixTotal").textContent = count(tot) + " " + T("mixMsgs","messages a month");
      $("mixlegend").innerHTML = seg.filter(function(p){ return p.n > 0; }).map(function(p){
        return '<span><i style="background:' + p.color + '"></i>' + p.label +
               ' <b>' + Math.round(p.n / tot * 100) + '%</b></span>';
      }).join("") || '<span class="mix-free">' +
        T("mixNone","Add your monthly volumes above and the mix appears here.") + '</span>';
    })();

    var totalMsgs = pick.volumes.total;
    $("blended").textContent = totalMsgs
      ? (function(){
          var v = pick.totalOut/totalMsgs;
          if (isNaN(v)) return "-";
          try { return new Intl.NumberFormat(undefined,{style:"currency",currency:state.outCcy,
            minimumFractionDigits:4,maximumFractionDigits:4}).format(v); }
          catch(e){ return state.outCcy + " " + v.toFixed(4); }
        })()
      : "-";
    $("yearly").textContent = fmtOut(pick.totalOut * 12);

    renderPlans(all, pick);
    renderGlance(all, pick);
    renderFx();
    window.__pick = pick;
  }

  function addGroup(box, title, lines, subtotalOut, subtotalLabel){
    if (!lines.length) return;
    var h = document.createElement("div");
    h.className = "ghead"; h.textContent = title;
    box.appendChild(h);
    lines.forEach(function(l){
      var row = document.createElement("div");
      row.className = "line" + (l.extra ? " extra" : "") + (l.free ? " free" : "");
      var n = document.createElement("span");
      n.className = "l-name";
      n.appendChild(document.createTextNode(l.name));
      if (l.pend) n.appendChild(pendMark(l.pend));
      if (l.sub){
        var s = document.createElement("span");
        s.className = "l-sub"; s.textContent = l.sub;
        n.appendChild(s);
      }
      var a = document.createElement("span");
      a.className = "l-amt";
      a.textContent = l.free ? "Free" : fmtOut(conv(l.amount, poolCcy(l.ccy), state.outCcy));
      row.appendChild(n); row.appendChild(a);
      box.appendChild(row);
    });
    var st = document.createElement("div");
    st.className = "stot";
    st.innerHTML = "<span>" + subtotalLabel + '</span><span class="v">' + fmtOut(subtotalOut) + "</span>";
    box.appendChild(st);
  }

  // Quoting a tier above what the inputs require is a normal sales move, so the
  // override always honours the choice. It only warns when the pinned plan
  // physically cannot do the job, because then the total understates the truth.
  function pinnedVerdict(pick, best){
    var bits = [F("vPinned", "You\u2019ve pinned <b>{0}</b>.", pick.plan.label)];
    if (best.key === pick.key){
      bits.push(T("vPinnedBest", "That\u2019s also the cheapest plan that fits."));
    } else {
      var diff = pick.totalOut - best.totalOut;
      bits.push(F(diff >= 0 ? "vPinnedMore" : "vPinnedLess",
        diff >= 0 ? "Cheapest that fits is <b>{0}</b> at {1}, so this is {2} more a month."
                  : "Cheapest that fits is <b>{0}</b> at {1}, so this is {2} less a month.",
        best.plan.label, fmtOut(best.totalOut), fmtOut(Math.abs(diff))));
    }
    return bits.join(" ");
  }

  function renderPinned(pick, best){
    var el = $("pinned");
    if (state.planPick === "auto" || pick.eligible){ el.hidden = true; return; }
    var lines = pick.reasons.slice();
    // Costs this plan cannot carry are silently absent from the bill - say so.
    var missing = [];
    if (state.agents > pick.plan.seats && pick.plan.extraSeat === null){
      missing.push((state.agents - pick.plan.seats) + " extra " +
        (state.agents - pick.plan.seats === 1 ? "user is" : "users are") + " not priced in");
    }
    if (state.numbers > 1 && pick.plan.numbers !== null){
      missing.push((state.numbers - 1) + " extra WhatsApp " +
        (state.numbers - 1 === 1 ? "number is" : "numbers are") + " not priced in");
    }
    el.hidden = false;
    el.innerHTML = "<b>Heads up - " + pick.plan.label + " can't cover these requirements.</b> " +
      lines.join(" ") + (missing.length ? " The total below excludes them: " + missing.join(", ") + "." : "");
  }

  function verdictText(pick, all){
    if (!pick.eligible){
      return T("vNone", "None of the standard plans covers this, so it needs a custom quote. Closest fit shown.");
    }
    var bits = [F("vCheapest", "<b>{0}</b> is the cheapest plan that meets your requirements.", pick.plan.label)];
    var blocked = PLAN_ORDER.map(function(k){ return all[k]; }).filter(function(e){ return !e.eligible; });
    if (blocked.length === 1){
      var r = blocked[0].reasons[0];
      bits.push(F("vOut1", "{0} is out: {1}", blocked[0].plan.label,
        r.charAt(0).toLowerCase() + r.slice(1)));
    } else if (blocked.length > 1){
      // Name the reason, not just the plan: an AE needs to know which input to change.
      var why = {};
      blocked.forEach(function(e){ e.reasons.forEach(function(r){ why[r] = 1; }); });
      var list = Object.keys(why).slice(0, 2).map(function(r){
        return r.charAt(0).toLowerCase() + r.slice(1).replace(/\.$/, "");
      });
      bits.push(F("vOutMany", "{0} are out{1}.",
        blocked.map(function(b){ return b.plan.label; }).join(" " + T("and","and") + " "),
        list.length ? ": " + list.join("; ") : ""));
    }
    if (CONFIG.payg && state.agents === 1 && state.numbers === 1 &&
        !state.needShopify &&
        pick.volumes.total * 3 <= CONFIG.payg.messages){
      bits.push(F("vPayg", "At this volume the {0} may work out cheaper than any subscription - worth a look.",
        CONFIG.payg.label));
    }
    // A bigger plan can be the cheaper bill: its per-message rates are lower.
    (function(){
      var cheaperTier = PLAN_ORDER.filter(function(k){
        return all[k].eligible && PLAN_ORDER.indexOf(k) < PLAN_ORDER.indexOf(pick.key);
      });
      if (!cheaperTier.length) return;
      var next = all[cheaperTier[cheaperTier.length - 1]];
      var gap = next.totalOut - pick.totalOut;
      if (gap > 0){
        bits.push(F("vTierUp",
          "{0} also qualifies but costs {1} a month more: its per-message rates are higher, and at this volume that outweighs the lower plan fee.",
          next.plan.label, fmtOut(gap)));
      }
    })();
    if (pick.msgOut > pick.subOut && pick.totalOut > 0){
      bits.push(F("vMsgShare", "Messages are {0}% of the cost - the subscription is the small part.",
        Math.round(pick.msgOut/pick.totalOut*100)));
    }
    return bits.join(" ");
  }

  // Plan contents from the public comparison table. Product limits, identical in
  // every region - nothing here comes from a rate card.
  var PLAN_SPEC = {
    growth: ["pg1", "pg2", "pg3", "pg4", "pg5"],
    pro: ["pp1", "pp2", "pp3", "pp4", "pp5"],
    business: ["pb1", "pb2", "pb3", "pb4", "pb5", "pb6"]
  };
  var PLAN_SPEC_EN = {
    pg1: "2 chatbots, 30 keyword rules",
    pg2: "20 messages a second on broadcasts",
    pg3: "10K API calls a month, 30 every 10 seconds",
    pg4: "No webhooks or WhatsApp flows (Forms)",
    pg5: "2 integrations \u00b7 email support 24/5",
    pp1: "Unlimited chatbots and keyword rules",
    pp2: "40 messages a second on broadcasts",
    pp3: "200K API calls a month, 60 every 10 seconds",
    pp4: "2 webhooks \u00b7 2 WhatsApp flows (Forms)",
    pp5: "5 integrations \u00b7 email 24/7 and chat support",
    pb1: "Unlimited chatbots and keyword rules",
    pb2: "80 messages a second on broadcasts",
    pb3: "20M API calls a month, 100 every 10 seconds",
    pb4: "4 webhooks \u00b7 10 WhatsApp flows (Forms)",
    pb5: "Unlimited integrations \u00b7 priority support and a dedicated CSM",
    pb6: "Round-robin, number masking and operator chat visibility built in"
  };

  // The support articles behind the service levels, opened live on a call.
  var PLAN_LINKS = {
    pg5: [{ url: "https://support.wati.io/en/articles/11462988-understanding-support-for-growth-plan-basic",
            k: "slaLink", en: "Support SLA" }],
    pp5: [{ url: "https://support.wati.io/en/articles/11462989-understanding-support-for-pro-plan-standard",
            k: "slaLink", en: "Support SLA" }],
    pb5: [{ url: "https://support.wati.io/en/articles/11462990-understanding-support-for-business-plans-premium",
            k: "slaLink", en: "Support SLA" },
          { url: "https://support.wati.io/en/articles/15054074-understanding-the-role-of-your-dedicated-customer-success-manager-csm",
            k: "csmLink", en: "What a CSM does" }]
  };

  // Seat counts differ by region (Business carries 10 in LATAM, 5 elsewhere) and
  // mainland China does not sell Growth, so this sentence is built, never fixed.
  // The ladder shows every plan's contact capacity at once: solid bar for what
  // the plan includes, ghosted for what add-on packs can reach, and a marker at
  // what the customer actually needs.
  function renderMac(){
    if (!CONFIG.mac) return;
    var M = CONFIG.mac, box = $("macBox");
    // Business is unbounded, so the scale is set by Pro's ceiling and Business's
    // own inclusion, with a little headroom so no bar sits flush at the end.
    var top = Math.max(M.ceil.pro || 0, M.base.business, state.macs) * 1.15;
    box.innerHTML = "";
    PLAN_ORDER.forEach(function(k){
      var base = M.base[k], ceil = M.ceil[k];
      var unlimited = ceil === null, fits = unlimited || state.macs <= ceil;
      var row = document.createElement("div");
      row.className = "macrow " + (fits ? "fits" : "out");
      var mp = document.createElement("span");
      mp.className = "mp"; mp.textContent = CONFIG.plans[k].label;
      var mt = document.createElement("span"); mt.className = "mt";
      var ghost = document.createElement("i");
      ghost.style.width = (unlimited ? 100 : Math.min(100, ceil / top * 100)) + "%";
      var solid = document.createElement("b"); solid.style.width = (base / top * 100) + "%";
      var mark = document.createElement("span");
      mark.className = "macmark";
      mark.style.left = Math.min(100, state.macs / top * 100) + "%";
      mt.appendChild(ghost); mt.appendChild(solid); mt.appendChild(mark);
      var mn = document.createElement("span");
      mn.className = "mn";
      mn.textContent = unlimited
        ? count(base) + " \u2192 " + T("macUnl", "no ceiling")
        : (ceil > base ? count(base) + " \u2192 " + count(ceil) : count(base));
      row.appendChild(mp); row.appendChild(mt); row.appendChild(mn);
      box.appendChild(row);
    });
    var fitting = PLAN_ORDER.filter(function(k){
      return M.ceil[k] === null || state.macs <= M.ceil[k];
    });
    var warn = $("macWarn");
    if (M.docCeil && state.macs > M.docCeil){
      warn.textContent = F("macDoc",
        "Over {0} contacts: Business is sold with no ceiling, but the support article still documents {0} as the limit. Confirm with billing before quoting this.",
        count(M.docCeil));
      warn.hidden = false;
    } else { warn.hidden = true; }
    $("macFup").textContent = F("macFup",
      "Automations and AI credits come with the contacts and are never billed: {0} of each per active contact on Pro and Business, {1} on Growth.",
      count(M.fup.pro), count(M.fup.growth));
    $("macEx").textContent = F("macEx",
      "Rough count: the unique contacts your team handles on an average day, times your working days. 50 a day over 22 days is about {0}.",
      count(1100));
    $("macHint").textContent = fitting.length
      ? F("macFits", "{0} fits on {1}.", count(state.macs),
          joinList(fitting.map(function(k){ return CONFIG.plans[k].label; })))
      : F("macNone", "{0} is past every published plan. Enterprise is sized by your CSM.",
          count(state.macs));
  }

  function seatHint(){
    var P = CONFIG.plans, hid = CONFIG.hidePlans || [];
    var g = P.growth.seats, p = P.pro.seats, b = P.business.seats;
    // Where Growth sells extra seats, going past 3 does not rule it out.
    var gTop = P.growth.extraSeat !== null && P.growth.extraSeat !== undefined;
    if (hid.indexOf("growth") !== -1)
      return (p === b)
        ? F("hintSeatsNoGrowthSame", "Pro and Business both include {0}.", p)
        : F("hintSeatsNoGrowth", "Pro includes {0}, Business {1}.", p, b);
    if (state.agents > g && !gTop)
      return (p === b)
        ? F("hintSeatsOver", "{0} users rule out Growth, which is capped at {1}.",
            state.agents, g)
        : F("hintSeatsOverSplit",
            "{0} users rule out Growth, capped at {1}. Business includes {2}.",
            state.agents, g, b);
    return (p === b)
      ? F("hintSeatsOk", "Growth covers up to {0}. Pro and Business include {1}.", g, p)
      : F("hintSeatsSplit", "Growth covers up to {0}. Pro includes {1}, Business {2}.",
          g, p, b);
  }

  function renderPlans(all, pick){
    var wrap = $("plans");
    wrap.innerHTML = "";
    PLAN_ORDER.forEach(function(k){
      var e = all[k];
      var card = document.createElement("div");
      card.className = "plan " + k + (e.key === pick.key ? " best" : "") + (e.eligible ? "" : " out");

      var top = document.createElement("div");
      top.className = "p-top";
      var h = document.createElement("h3"); h.textContent = e.plan.label;
      top.appendChild(h);
      if (state.planPick !== "auto" && e.key === state.planPick){
        var pin = document.createElement("span"); pin.className = "tag"; pin.textContent = T("tagQuoting","Quoting"); top.appendChild(pin);
      } else if (e.key === pick.key && e.eligible){
        var t = document.createElement("span"); t.className = "tag"; t.textContent = T("t049","Best fit"); top.appendChild(t);
      } else if (!e.eligible){
        var no = document.createElement("span"); no.className = "tag no"; no.textContent = T("tagNoFit","Doesn\u2019t fit"); top.appendChild(no);
      }
      card.appendChild(top);

      var tot = document.createElement("div");
      tot.className = "p-tot num";
      tot.innerHTML = fmtOut(e.totalOut) + "<small>" + T("pAllIn","per month, all in") + "</small>";
      card.appendChild(tot);

      var facts = document.createElement("ul");
      facts.className = "p-facts";
      [
        F("pPlan", "Plan {0}", fmtOut(e.platformOut)),
        e.extraSeats > 0 && e.plan.extraSeat !== null
          ? F("pExtraSeats", "{0} extra users {1}", e.extraSeats, fmtOut(e.seatOut))
          : (e.plan.extraSeat === null
              ? F("pSeatsFixed", "{0} users included, no extras possible", e.plan.seats)
              : F("pSeatsInc", "{0} users included", e.plan.seats)),
        F("pMsgs", "Messages {0}, marketing at {1}", fmtOut(e.msgOut), msgRate(e.marketingRate)),
        // Triggers are not billed under MAC pricing, so the slot says something
        // that is true there instead: where the contact count lands.
        CONFIG.mac
          ? (function(){
              var M = CONFIG.mac, mb = M.base[k], mc = M.ceil[k];
              // Past a plan's ceiling there is no pack to quote, so say that
              // instead of pricing contacts the plan cannot sell.
              if (mc !== null && state.macs > mc)
                return F("pMacOver", "{0} active contacts, past the {1} this plan allows",
                         count(state.macs), count(mc));
              if (state.macs > mb){
                var pk = Math.ceil((state.macs - mb) / M.pack);
                return F("pMacExtra", "{0} extra active contacts {1}", count(pk * M.pack),
                         fmtOut(conv(pk * M.price, CONFIG.planCcy, state.outCcy)));
              }
              return F("pMacOk", "{0} active contacts, within the plan", count(state.macs));
            })()
          : (e.trigBand.price > 0
              ? F("pTrigTop", "Trigger top-up {0} ({1} band)", money(e.trigBand.price), count(e.trigBand.size))
              : F("pTrigOk", "{0} triggers, enough for you", count(e.plan.triggers)))
      ].forEach(function(r){
        var li = document.createElement("li"); li.textContent = r; facts.appendChild(li);
      });
      card.appendChild(facts);

      // What the plan carries before anyone adds a thing to it.
      var ih = document.createElement("p");
      ih.className = "p-ih"; ih.textContent = T("pIncluded", "Included with the plan");
      card.appendChild(ih);
      var incl = document.createElement("ul");
      incl.className = "p-facts p-incl";
      // Under MAC pricing the contact allowance is the headline fact about a
      // plan, so it leads the list and is built from the region's own numbers.
      if (CONFIG.mac){
        var M = CONFIG.mac, mb = M.base[k], mf = M.fup[k], mc = M.ceil[k];
        [F("pMacInc", "{0} active contacts, carrying {1} automations and {2} AI credits",
           count(mb), count(mb * mf), count(mb * mf)),
         (mc === null
            ? T("pMacUnl", "No ceiling on active contacts")
            : (mc > mb ? F("pMacTop", "Top up to {0} in packs of {1}", count(mc), count(M.pack))
                       : T("pMacNoTop", "Active contacts cannot be topped up")))
        ].forEach(function(txt){
          var li = document.createElement("li");
          li.textContent = txt;
          incl.appendChild(li);
        });
      }
      (PLAN_SPEC[k] || []).forEach(function(key){
        var li = document.createElement("li");
        var sp = document.createElement("span");
        sp.appendChild(document.createTextNode(T(key, PLAN_SPEC_EN[key])));
        (PLAN_LINKS[key] || []).forEach(function(l){
          var a = document.createElement("a");
          a.className = "ao-link"; a.href = l.url;
          a.target = "_blank"; a.rel = "noopener";
          a.textContent = T(l.k, l.en);
          sp.appendChild(document.createTextNode(" "));
          sp.appendChild(a);
        });
        li.appendChild(sp);
        incl.appendChild(li);
      });
      card.appendChild(incl);

      if (!e.eligible){
        e.reasons.forEach(function(r){
          var p = document.createElement("p"); p.className = "p-why"; p.textContent = r; card.appendChild(p);
        });
      }
      wrap.appendChild(card);
    });
  }

  /* ============================================================
     Wiring
     ============================================================ */
  function pair(rangeId, numId, key, opts){
    opts = opts || {};
    var r = $(rangeId), n = $(numId);
    function set(v, from){
      v = Math.max(0, isFinite(v) ? v : 0);
      if (opts.min !== undefined) v = Math.max(opts.min, v);
      if (opts.max !== undefined) v = Math.min(opts.max, v);
      state[key] = v;
      if (from !== "range") r.value = Math.min(v, Number(r.max));
      if (from !== "num") n.value = v;
      render();
    }
    r.addEventListener("input", function(){ set(Number(r.value), "range"); });
    n.addEventListener("input", function(){ set(Number(n.value), "num"); });
    return function(v){ set(v); };
  }

  pair("numbersRange","numbersNum","numbers",{min:1});
  var setAgents = pair("agentsRange","agentsNum","agents",{min:1});
  var setMac    = pair("macRange","macNum","macs");
  // Outside the MAC regions the question does not exist, and the numbers on the
  // remaining questions close up behind it.
  if (!CONFIG.mac) $("qMac").hidden = true;
  // Under MAC pricing, automations and AI credits come with the contacts and
  // are never charged, so the questions would only invite a wrong number.
  if (CONFIG.mac){
    $("qTrig").hidden = true;
    $("qAiCredits").hidden = true;
    state.triggers = 0;
    state.aiCredits = 0;
    // The notes on trigger and credit inclusions, bands and top-ups describe a
    // model these regions don't use.
    Array.prototype.forEach.call(
      document.querySelectorAll('[data-i18n="t044"], [data-i18n="t045"], [data-i18n="t064"], [data-i18n="t065"]'),
      function(li){ li.hidden = true; });
    // The AI question's note says credits over the allowance are banded; here
    // they come with the contacts instead.
    var q7 = document.querySelector('[data-i18n="q7n"]');
    if (q7){
      EN.q7nMac = "Astra comes with every plan. AI credits come with your active contacts, so there is nothing extra to buy.";
      EN_PAD.q7nMac = ["", ""];
      q7.setAttribute("data-i18n", "q7nMac");
      q7.textContent = T("q7nMac", EN.q7nMac);
    }
  }
  (function renumber(){
    var n = 0;
    Array.prototype.forEach.call(document.querySelectorAll("section.q"), function(sec){
      if (sec.hidden) return;
      var el = sec.querySelector(".q-num");
      if (el) el.textContent = String(++n);
    });
  })();

  var setMkt    = pair("mktRange","mktNum","mkt");
  var setUtil   = pair("utilRange","utilNum","util");
  var setAuth   = pair("authRange","authNum","auth");
  var setSvc   = pair("svcRange","svcNum","service");
  var setTrig   = pair("trigRange","trigNum","triggers");
  var setAi    = pair("aiRange","aiNum","aiCredits");

  Array.prototype.forEach.call(document.querySelectorAll("[data-usecase]"), function(btn){
    btn.addEventListener("click", function(){
      Array.prototype.forEach.call(document.querySelectorAll("[data-usecase]"), function(b){
        b.setAttribute("aria-pressed", String(b === btn));
      });
      state.useCase = btn.dataset.usecase;
      var p = PRESETS[state.useCase];
      setMkt(p.mkt); setUtil(p.util); setAuth(p.auth); setSvc(p.svc); setAgents(p.agents);
      if (CONFIG.mac) setMac(p.mac); else { setTrig(p.trig); setAi(p.ai); }
      render();
    });
  });

  Array.prototype.forEach.call($("planPick").children, function(b){
    if (b.dataset.plan !== "auto" && PLAN_ORDER.indexOf(b.dataset.plan) === -1){
      b.hidden = true; return;
    }
    b.addEventListener("click", function(){ state.planPick = b.dataset.plan; render(); });
  });

  (function(){
    var n = $("aiAgentNum");
    n.addEventListener("input", function(){
      state.aiAgents = Math.max(0, Number(n.value) || 0); render();
    });
  })();
  $("needVoice").addEventListener("change", function(){ state.needVoice = this.checked; render(); });

  // The controls live beside the quote on a wide screen and in the top bar on a
  // narrow one, where there is no second column to sit above.
  (function(){
    var bar = $("ctrlBar"), slot = $("ctrlSlot"), top = $("barRight");
    var wide = window.matchMedia("(min-width: 981px)");
    function place(){
      var host = wide.matches ? slot : top;
      if (bar.parentNode !== host) host.appendChild(bar);
    }
    place();
    if (wide.addEventListener) wide.addEventListener("change", place);
    else if (wide.addListener) wide.addListener(place);
  })();

  // Details: off is the working view for a live call; on is the full explanation.
  (function(){
    var btn = $("detailBtn"), root = document.documentElement;
    function set(on, save){
      root.setAttribute("data-detail", on ? "on" : "off");
      btn.setAttribute("aria-checked", String(on));
      if (save){ try { localStorage.setItem("wati-detail", on ? "on" : "off"); } catch(e){} }
    }
    set(root.getAttribute("data-detail") === "on", false);
    btn.addEventListener("click", function(){
      set(root.getAttribute("data-detail") !== "on", true);
    });
  })();

  (function(){
    var btn = $("themeBtn"), root = document.documentElement;
    function sync(){
      var dark = root.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-checked", String(dark));
      btn.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
    sync();
    btn.addEventListener("click", function(){
      var dark = root.getAttribute("data-theme") === "dark";
      root.setAttribute("data-theme", dark ? "light" : "dark");
      try { localStorage.setItem("wati-theme", dark ? "light" : "dark"); } catch(e){}
      sync();
    });
  })();

  // A changed total gets a short pulse, so an edit two metres away still reads.
  (function(){
    var el = $("grand"), last = null, t = null;
    new MutationObserver(function(){
      var v = el.textContent;
      if (last !== null && v !== last){
        el.classList.remove("bump");
        void el.offsetWidth;
        el.classList.add("bump");
        clearTimeout(t); t = setTimeout(function(){ el.classList.remove("bump"); }, 420);
      }
      last = v;
    }).observe(el, { childList:true, characterData:true, subtree:true });
  })();

  // Questions ease in as they come into view; static if the viewer prefers that.
  (function(){
    if (!window.IntersectionObserver) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("form .q, .channels"), function(el, i){
      if (i < 2){ return; }           // the first screenful is there on arrival
      el.classList.add("reveal"); io.observe(el);
    });
  })();

  var DISC_ROWS = [];
  (function(){
    var d = $("discNum");
    d.addEventListener("input", function(){
      state.discount = Math.max(0, Math.min(100, Number(d.value) || 0)); render();
    });

    var rows = $("discRows");

    DISC_GROUPS.forEach(function(G){
      var row = document.createElement("div"); row.className = "drow";
      var lab = document.createElement("span"); lab.className = "dlab";
      var amt = document.createElement("span"); amt.className = "damt";
      var inp = document.createElement("input");
      inp.className = "num"; inp.type = "number"; inp.min = "0"; inp.max = "100"; inp.step = "1";
      inp.id = "disc_" + G.k;
      inp.setAttribute("aria-label", G.label + " discount percent");
      var pc = document.createElement("span"); pc.className = "dpc"; pc.textContent = "%";
      if (G.fixed){
        row.className = "drow fixed";
        inp.value = "0"; inp.disabled = true;
      } else {
        inp.addEventListener("input", function(){
          var v = inp.value.trim();
          if (v === "") delete state.discOverride[G.k];
          else state.discOverride[G.k] = Math.max(0, Math.min(100, Number(v) || 0));
          render();
        });
      }
      row.appendChild(lab); row.appendChild(amt); row.appendChild(inp); row.appendChild(pc);
      rows.appendChild(row);
      DISC_ROWS.push({ G:G, row:row, lab:lab, amt:amt, inp:inp });
    });
  })();

  // Add-ons are built from the region's rate card, grouped per-user then monthly.
  var ADDON_LABELS = [];
  function renderAddonPrices(planKey){
    (ADDON_LABELS || []).forEach(function(r){
      var free = addonFree(r.a, planKey);
      // setDirect, not textContent: the per-user label has the hint nested inside it.
      setDirect(r.el, T("ao_" + r.a.k, r.a.label) + " - " + (free
        ? F("aoInPlan", "included in {0}", CONFIG.plans[planKey].label)
        : money(r.a.p, r.a.ccy) + " " +
          (r.a.unit === "user" ? T("perUser","a user")
            : r.a.unit === "agent" ? T("perAgent","an agent") : T("perMonth","a month"))));
      if (r.el.parentElement) r.el.parentElement.classList.toggle("ao-incl", free);
      var ap = pend("addon." + r.a.k) || (r.a.unit === "user" ? pend("pack") : null);
      if (ap && !r.el.querySelector(".pend")) r.el.insertBefore(pendMark(ap), r.el.childNodes[1] || null);
      if (r.hint) r.hint.firstChild.nodeValue = T("ao_" + r.a.k + "_h", r.a.hint) + " ";
      if (r.link) r.link.textContent = T("aoLearn","What this does");
      if (r.note) r.note.textContent = addonNote(r.a, planKey);
    });
  }
  // Live "8 users -> 10 billed" line under each per-user add-on.
  function addonNote(a, planKey){
    var v = state.addons[a.k];
    if (!v) return "";
    if (addonFree(a, planKey)){
      return F("aoNoCharge", "No charge - {0} already includes it.",
        CONFIG.plans[planKey].label);
    }
    if (a.unit === "agent"){
      return count(v) + " \u00d7 " + money(a.p, a.ccy) + " = " +
        money(a.p * v, a.ccy) + " " + T("perMonth","a month");
    }
    var seats = addonSeats(v);
    return count(v) + " " + T("rUsers","users") + " \u2192 " + count(seats) + " " +
      packWord() + " = " + money(a.p * seats, a.ccy) + " " +
      T("perMonth","a month");
  }
  function rebuildAddons(){
    var host = $("addonList");
    if (!host || !CONFIG.addons) return;
    host.innerHTML = ""; ADDON_LABELS = [];
    [["user", ADDON_PACK === 10 ? T("grpUser10","Per user, sold in packs of ten")
                                 : T("grpUser","Per user, sold in packs of five")],
     ["agent", T("grpAgent","Per AI agent")],
     ["month", T("grpMonth","Monthly, flat fee")]].forEach(function(g){
      var items = CONFIG.addons.filter(function(a){ return a.unit === g[0]; });
      if (!items.length) return;
      var h = document.createElement("p");
      h.className = "s-head"; h.textContent = g[1]; host.appendChild(h);
      var grid = document.createElement("div"); grid.className = "ao-grid";
      host.appendChild(grid);
      items.forEach(function(a){
        var hint = document.createElement("span");
        hint.className = "hint ex";
        hint.appendChild(document.createTextNode(T("ao_" + a.k + "_h", a.hint)));
        var link = null;
        if (a.url){
          link = document.createElement("a");
          link.className = "ao-link";
          link.href = a.url; link.target = "_blank"; link.rel = "noopener";
          link.textContent = T("aoLearn","What this does");
        }
        var lab, rec = { a:a, hint:hint, link:link };

        if (a.unit === "user" || a.unit === "agent"){
          // Quantity, not a tick: the AE types how many operators need it.
          var field = document.createElement("div"); field.className = "field";
          var top = document.createElement("div"); top.className = "field-top";
          lab = document.createElement("label");
          lab.className = "field-label stack";
          lab.setAttribute("for", "ad_" + a.k);
          lab.appendChild(document.createTextNode(""));
          if (link) lab.appendChild(link);
          lab.appendChild(hint);
          var num = document.createElement("input");
          num.className = "num"; num.type = "number"; num.id = "ad_" + a.k;
          num.min = "0"; num.max = "1000"; num.step = "1";
          num.value = String(state.addons[a.k] || 0);
          top.appendChild(lab); top.appendChild(num);
          var note = document.createElement("span");
          note.className = "hint"; note.style.marginTop = "7px";
          field.appendChild(top); field.appendChild(note);
          num.addEventListener("input", function(){
            state.addons[a.k] = Math.max(0, Number(num.value) || 0); render();
          });
          rec.el = lab; rec.note = note;
          ADDON_LABELS.push(rec);
          grid.appendChild(field);
        } else {
          var row = document.createElement("div"); row.className = "check";
          var cb = document.createElement("input");
          cb.type = "checkbox"; cb.id = "ad_" + a.k;
          cb.checked = !!state.addons[a.k];
          var box = document.createElement("div");
          lab = document.createElement("label");
          lab.setAttribute("for", cb.id);
          box.appendChild(lab);
          if (link) box.appendChild(link);
          box.appendChild(hint);
          row.appendChild(cb); row.appendChild(box);
          cb.addEventListener("change", function(){ state.addons[a.k] = cb.checked ? 1 : 0; render(); });
          rec.el = lab;
          ADDON_LABELS.push(rec);
          grid.appendChild(row);
        }
      });
    });
  }
  rebuildAddons();

  // Language switcher - only shown when this region ships more than English.
  (function(){
    var sel = $("langPick"), keys = Object.keys(LANGS);
    if (!keys.length) return;
    captureEnglish();
    ["en"].concat(keys).forEach(function(code){
      var o = document.createElement("option");
      o.value = code; o.textContent = LANG_NAMES[code] || code;
      sel.appendChild(o);
    });
    $("langBox").hidden = false;
    sel.value = "en";
    sel.addEventListener("change", function(){ LANG = sel.value; applyLang(); });
  })();

  $("needShopify").addEventListener("change", function(){ state.needShopify = this.checked; render(); });

  // Billing cycles vary by region: two in most, three in India.
  (function(){
    var bar = $("cycleBar");
    CONFIG.cycles.forEach(function(c){
      var b = document.createElement("button");
      b.type = "button"; b.textContent = T("cyc_" + c.key, c.label);
      b.setAttribute("aria-pressed", String(c.key === state.cycle));
      b.addEventListener("click", function(){ setCycle(c.key); });
      bar.appendChild(b);
    });
    LANG_HOOKS.push(function(){
      Array.prototype.forEach.call(bar.children, function(b, i){
        b.textContent = T("cyc_" + CONFIG.cycles[i].key, CONFIG.cycles[i].label);
      });
    });
  })();
  function setCycle(k){
    state.cycle = k;
    Array.prototype.forEach.call($("cycleBar").children, function(b, i){
      b.setAttribute("aria-pressed", String(CONFIG.cycles[i].key === k));
    });
    render();
  }
  function cycleSub(){
    for (var i = 0; i < CONFIG.cycles.length; i++){
      if (CONFIG.cycles[i].key === state.cycle)
        return T("cycSub_" + state.cycle, CONFIG.cycles[i].sub);
    }
    return "";
  }

  // recipient country - every country on the rate card
  (function(){
    var sel = $("country");
    // The region's own markets sit at the top; every other country on the card
    // follows, so an AE can still price a message to anywhere.
    var home = (CONFIG.homeIsos || []).filter(function(i){ return RATES[i]; });
    var inHome = {}; home.forEach(function(i){ inHome[i] = true; });
    function opt(iso){
      var o = document.createElement("option");
      o.value = iso; o.textContent = NAMES[iso] || iso;
      return o;
    }
    if (home.length && home.length < Object.keys(RATES).length){
      var g1 = document.createElement("optgroup");
      g1.label = CONFIG.region;
      g1.setAttribute("data-i18n-group", "home");
      home.forEach(function(i){ g1.appendChild(opt(i)); });
      sel.appendChild(g1);
      var g2 = document.createElement("optgroup");
      g2.label = "Everywhere else";
      g2.setAttribute("data-i18n-group", "rest");
      Object.keys(RATES).forEach(function(iso){ if (!inHome[iso]) g2.appendChild(opt(iso)); });
      sel.appendChild(g2);
    } else {
      Object.keys(RATES).forEach(function(iso){ sel.appendChild(opt(iso)); });
    }
    sel.value = state.country;
    sel.addEventListener("change", function(){ state.country = this.value; render(); });
  })();

  // Rate cards for this region, so an AE can open the source document on a call.
  (function(){
    var rc = CONFIG.rateCards;
    if (!rc || !rc.items || !rc.items.length) return;
    var box = $("rateCards");
    var h = document.createElement("h4");
    // Built after the English text was captured, so register it here, as q7nMac
    // does; otherwise switching back to English shows the key "rcHead".
    EN.rcHead = "The rate cards behind these numbers"; EN_PAD.rcHead = ["", ""];
    h.textContent = T("rcHead", EN.rcHead);
    h.setAttribute("data-i18n", "rcHead");
    box.appendChild(h);
    var ul = document.createElement("ul");
    rc.items.forEach(function(it){
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = it.url || rc.folder;
      a.target = "_blank"; a.rel = "noopener";
      a.appendChild(document.createTextNode(it.label + " "));
      var s = document.createElement("span");
      s.className = "rc-file"; s.textContent = it.card;
      a.appendChild(s);
      li.appendChild(a); ul.appendChild(li);
    });
    box.appendChild(ul);
    var p = document.createElement("p");
    var anyFolder = rc.items.some(function(i){ return !i.url || i.url.indexOf("/folders/") > -1; });
    function fillEff(){
      p.textContent = F("rcEffective", "Effective {0}.", T("rcDate", rc.effective)) +
        (anyFolder ? " " + T("rcFolder", "Where a link opens a folder, pick the file named on the button.") : "");
    }
    fillEff();
    p.setAttribute("data-i18n-skip", "1");
    LANG_HOOKS.push(fillEff);
    box.appendChild(p);
  })();

  // output currency - the region's countries, plus the billing currency
  function rebuildCcyOptions(){
    var sel = $("outCcy");
    var keep = state.outCcy;
    sel.innerHTML = "";
    var seen = {};
    function add(text, ccy, group){
      if (seen[ccy + "|" + text]) return;
      seen[ccy + "|" + text] = 1;
      var o = document.createElement("option");
      o.value = ccy;
      var ok = ccyAvailable(ccy);
      o.textContent = text + (ok ? "" : "  (rate unavailable)");
      o.disabled = !ok;
      (group || sel).appendChild(o);
    }
    add(CONFIG.planCcy + " \u00b7 " + T("ccyBilling","billing currency"), CONFIG.planCcy);
    var g = document.createElement("optgroup");
    g.label = CONFIG.region + " local currencies";
    CONFIG.currencies.forEach(function(c){ add(c.country + " - " + c.ccy, c.ccy, g); });
    sel.appendChild(g);
    if (!ccyAvailable(keep)) keep = CONFIG.planCcy;
    sel.value = keep; state.outCcy = keep;
  }
  $("outCcy").addEventListener("change", function(){ state.outCcy = this.value; render(); });

  /* ---------------- export ---------------- */
  $("pdfBtn").addEventListener("click", function(){ window.print(); });
  // Copy for email. Most of these estimates get pasted into Gmail or Outlook, where
  // a space-padded ASCII table falls apart, so the clipboard carries a real HTML
  // table with a plain-text version behind it for anywhere that strips markup.
  $("copyBtn").addEventListener("click", function(){
    var p = window.__pick;
    function amt(l){
      return l.free ? T("free","Free") : fmtOut(conv(l.amount, poolCcy(l.ccy), state.outCcy));
    }
    var doc = { title:"", meta:[], sections:[], notes:[] };

    doc.title = "Wati cost estimate - " + CONFIG.region;
    doc.meta.push([(state.planPick === "auto" ? "Recommended plan" : "Quoted plan"),
      p.plan.label + " · " + cycleSub()]);
    doc.meta.push(["Customers in", NAMES[state.country] || state.country]);
    doc.meta.push(["Quoted in", state.outCcy + (state.outCcy === CONFIG.planCcy ? "" :
      " (Wati bills this region in " + CONFIG.planCcy + ")")]);
    doc.meta.push(["Prepared", new Date().toLocaleDateString()]);
    if (state.planPick !== "auto" && !p.eligible){
      doc.notes.push("This plan does not meet every requirement entered - " + p.reasons.join(" "));
    }

    var req = [
      ["WhatsApp numbers", count(state.numbers)],
      ["Team members with access", count(state.agents)],
      ["Marketing messages a month", count(state.mkt)],
      ["Utility messages a month", count(state.util)],
      ["Authentication messages a month", count(state.auth)],
      ["Service messages a month", count(state.service) +
        " (first " + count(CONFIG.serviceFree) + " free)"],
      CONFIG.mac ? ["Active contacts a month", count(state.macs)]
                 : ["Automation triggers a month", count(state.triggers)]
    ];
    if (state.aiCredits) req.push(["Wati AI credits a month", count(state.aiCredits)]);
    doc.sections.push({ h:"What this is priced on", rows:req });

    function lineRows(lines){
      return lines.map(function(l){
        return [l.name + (l.pend ? " (?)" : "") + (l.sub ? " - " + l.sub : ""), amt(l)];
      });
    }
    doc.sections.push({ h:"Subscription, billed on your plan cycle",
      rows: lineRows(p.subLines).concat([["Subscription subtotal", fmtOut(p.subOut), 1]]) });
    doc.sections.push({ h:"Messages, from your prepaid wallet",
      rows: lineRows(p.msgLines).concat([["Wallet subtotal", fmtOut(p.msgOut), 1]]) });

    var gb = {};
    p.subLines.concat(p.msgLines).forEach(function(l){
      var g = l.grp || "plan";
      gb[g] = (gb[g] || 0) + conv(l.amount, poolCcy(l.ccy), state.outCcy);
    });
    var dAmt = 0, dRows = [];
    DISC_GROUPS.forEach(function(G){
      var base = gb[G.k] || 0, pct = discPct(G.k);
      if (base > 0 && pct > 0){
        var a = base * pct / 100;
        dAmt += a;
        dRows.push([G.label + " - " + pct + "%", "−" + fmtOut(a)]);
      }
    });
    if (dAmt > 0){
      doc.sections.push({ h:"Discount", rows: dRows.concat([
        ["List price per month", fmtOut(p.totalOut)],
        ["Total discount", "−" + fmtOut(dAmt), 1]]) });
    }
    doc.total = [dAmt > 0 ? "Total per month after discount" : "Total per month",
                 fmtOut(p.totalOut - dAmt)];
    doc.year = [dAmt > 0 ? "Per year after discount" : "Per year",
                fmtOut((p.totalOut - dAmt) * 12)];

    if (!p.eligible){
      doc.notes.push("No standard plan meets these requirements - this needs a custom quote.");
    }
    doc.notes.push("Inbound customer messages, the first " + count(CONFIG.serviceFree) +
      " service messages a month and click-to-WhatsApp conversations are free and are not billed above.");
    doc.notes.push("Message rates come from the Wati usage rate card for " + CONFIG.region +
      ", effective " + CONFIG.rateCards.effective + ". Rate cards: " + CONFIG.rateCards.folder);
    if (state.outCcy !== CONFIG.planCcy || CONFIG.rateCcy !== CONFIG.planCcy){
      doc.notes.push(FX.live
        ? "Converted at the live rate on " + FX.when.toLocaleString() + " (" + FX.source + ")."
        : "Live exchange rates were unavailable, so static reference rates were used. Do not quote these figures.");
    }

    var pendNames = [];
    p.subLines.forEach(function(l){ if (l.pend) pendNames.push(l.name); });
    if (pendNames.length) doc.notes.unshift("Still being confirmed by billing (marked ?): " +
      pendNames.join(", ") + ".");

    /* ---- plain text: label and value, no column padding ---- */
    var t = [doc.title, ""];
    doc.meta.forEach(function(r){ t.push(r[0] + ": " + r[1]); });
    doc.sections.forEach(function(sec){
      t.push("", sec.h.toUpperCase());
      sec.rows.forEach(function(r){ t.push("  " + r[0] + ": " + r[1]); });
    });
    t.push("", doc.total[0].toUpperCase() + ": " + doc.total[1], doc.year[0] + ": " + doc.year[1], "");
    doc.notes.forEach(function(n){ t.push(n); });
    var text = t.join("\n");

    /* ---- html: one table that survives a paste into Gmail or Outlook ---- */
    function esc(v){
      return String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    }
    var F = 'font-family:Arial,Helvetica,sans-serif;';
    var h = ['<div style="' + F + 'font-size:14px;color:#1d1d1d;line-height:1.5">'];
    h.push('<p style="margin:0 0 4px;font-size:18px;font-weight:bold">' + esc(doc.title) + '</p>');
    h.push('<p style="margin:0 0 14px;font-size:13px;color:#555">' +
      doc.meta.map(function(r){ return esc(r[0]) + ": <b>" + esc(r[1]) + "</b>"; }).join(" &nbsp;&middot;&nbsp; ") +
      '</p>');
    h.push('<table cellpadding="0" cellspacing="0" style="' + F +
      'border-collapse:collapse;font-size:14px;min-width:420px">');
    doc.sections.forEach(function(sec){
      h.push('<tr><td colspan="2" style="padding:14px 0 5px;font-size:11px;letter-spacing:.06em;' +
        'text-transform:uppercase;color:#777;border-bottom:1px solid #e4e9e7">' + esc(sec.h) + '</td></tr>');
      sec.rows.forEach(function(r){
        var strong = r[2] ? 'font-weight:bold;' : '';
        h.push('<tr><td style="padding:6px 24px 6px 0;' + strong + '">' + esc(r[0]) + '</td>' +
          '<td style="padding:6px 0;text-align:right;white-space:nowrap;' + strong + '">' + esc(r[1]) + '</td></tr>');
      });
    });
    h.push('<tr><td style="padding:14px 24px 4px 0;border-top:2px solid #1d1d1d;font-weight:bold;' +
      'font-size:16px">' + esc(doc.total[0]) + '</td><td style="padding:14px 0 4px;border-top:2px solid #1d1d1d;' +
      'text-align:right;font-weight:bold;font-size:16px;white-space:nowrap">' + esc(doc.total[1]) + '</td></tr>');
    h.push('<tr><td style="padding:0 24px 0 0;color:#555">' + esc(doc.year[0]) +
      '</td><td style="padding:0;text-align:right;color:#555;white-space:nowrap">' + esc(doc.year[1]) + '</td></tr>');
    h.push('</table>');
    h.push('<p style="margin:14px 0 0;font-size:12px;color:#777">' +
      doc.notes.map(esc).join('<br>') + '</p></div>');
    var html = h.join("");

    var btn = this;
    function done(ok){
      var was = T("t057","Copy for email");
      btn.textContent = ok ? T("copied","Copied - paste into your email")
                           : T("copyFail","Copy failed");
      if (ok && window.__track) window.__track("copy");
      setTimeout(function(){ btn.textContent = was; }, 2200);
    }
    function plainOnly(){
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){ done(true); }, fallback);
      } else { fallback(); }
    }
    if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write){
      try {
        navigator.clipboard.write([new ClipboardItem({
          "text/html": new Blob([html], { type:"text/html" }),
          "text/plain": new Blob([text], { type:"text/plain" })
        })]).then(function(){ done(true); }, plainOnly);
      } catch(e){ plainOnly(); }
    } else { plainOnly(); }
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch(e){}
      document.body.removeChild(ta);
      done(ok);
    }
  });


  /* ============================================================
     Pricing Hub additions
     ============================================================ */
  var CYC = { monthly:"m", quarterly:"q", annual:"a" };
  // Values billing has yet to confirm (kb/pricing.md, Pending confirmation).
  var PENDING = CONFIG.pending || {};
  function pend(f){
    var p = PENDING[f];
    return p ? { f:f, q:p.q, note:p.note } : null;
  }
  function escH(v){
    return String(v).replace(/[&<>"]/g, function(c){
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c];
    });
  }
  function pendMark(p){
    var s = document.createElement("span");
    s.className = "pend"; s.textContent = "?";
    s.title = T("pendTip", "Awaiting confirmation from billing");
    s.setAttribute("aria-label", s.title);
    return s;
  }
  // Which pending value, if any, sits behind a quote line.
  function pendFor(l, planKey, e){
    if (l.grp === "plan"){
      return pend("plan." + planKey + "." + CYC[state.cycle]) || pend("plan." + planKey + ".seats") ||
        (CONFIG.mac ? pend("mac.fup." + planKey) : null) ||
        (state.cycle === "quarterly" ? pend("cycle.quarterly") : null);
    }
    if (l.grp === "seats") return pend("plan." + planKey + ".extraSeat");
    if (l.grp === "macs"){
      var M = CONFIG.mac;
      return (M && M.docCeil && state.macs > M.docCeil) ? pend("mac.ceil." + planKey) : null;
    }
    if (l.grp === "credits") return e.aiBand && e.aiBand.over ? pend("aiTop") : null;
    if (l.k === "shopify") return pend("shopify");
    if (l.k) return pend("addon." + l.k) || (l.unit === "user" ? pend("pack") : null);
    return null;
  }
  function markPending(e){
    e.subLines.forEach(function(l){ l.pend = pendFor(l, e.key, e); });
  }
  function renderPendBar(pick){
    var el = $("pendbar");
    if (!el) return;
    var seen = {}, items = [];
    pick.subLines.forEach(function(l){
      if (l.pend && !seen[l.pend.f]){ seen[l.pend.f] = 1; items.push(l.pend); }
    });
    if (!items.length){ el.hidden = true; el.innerHTML = ""; return; }
    el.hidden = false;
    el.innerHTML = "<b>? " + escH(T("pendBar", "Prices marked ? are still being confirmed by billing.")) +
      '</b><span class="int-only"> ' + items.map(function(p){
        return "Q" + p.q + ": " + escH(p.note);
      }).join(" \u00b7 ") + "</span>";
  }

  // Plans at a glance: the three plans at list price, the way a pricing page
  // shows them, for whichever cycle and currency the quote panel is set to.
  function renderGlance(all, pick){
    var wrap = $("glance");
    if (!wrap) return;
    wrap.innerHTML = "";
    var c = CYC[state.cycle];
    ALL_PLANS.forEach(function(k){
      var plan = CONFIG.plans[k];
      if (!plan) return;
      var sold = PLAN_ORDER.indexOf(k) !== -1;
      var best = sold && pick.key === k && pick.eligible;
      var card = document.createElement("div");
      card.className = "gcard " + k + (sold ? "" : " out") + (best ? " best" : "");
      var top = document.createElement("div");
      top.className = "g-top";
      var h = document.createElement("h3"); h.textContent = plan.label;
      top.appendChild(h);
      if (best || !sold){
        var tg = document.createElement("span");
        tg.className = "tag" + (sold ? "" : " no");
        tg.textContent = sold ? T("t049", "Best fit") : T("glNotSold", "Not sold in this region");
        top.appendChild(tg);
      }
      card.appendChild(top);
      if (!sold){ wrap.appendChild(card); return; }

      var price = plan.prices[state.cycle];
      var pr = document.createElement("div");
      pr.className = "gprice";
      pr.appendChild(document.createTextNode(money(price)));
      var pp = pend("plan." + k + "." + c);
      if (pp) pr.appendChild(pendMark(pp));
      var sm = document.createElement("small");
      sm.textContent = " " + T("glMonth", "/ month");
      pr.appendChild(sm);
      card.appendChild(pr);

      var bits = [cycleSub()];
      if (state.cycle === "annual") bits.push(F("glUpA", "{0} billed upfront for the year", money(price * 12)));
      else if (state.cycle === "quarterly") bits.push(F("glUpQ", "{0} billed every quarter", money(price * 3)));
      if (state.outCcy !== CONFIG.planCcy){
        bits.push("= " + fmtIn(price, CONFIG.planCcy) + " " + T("billedIn", "billed in") + " " + CONFIG.planCcy);
      }
      var sub = document.createElement("p");
      sub.className = "gsub"; sub.textContent = bits.join(" \u00b7 ");
      card.appendChild(sub);

      var ul = document.createElement("ul");
      ul.className = "glist";
      function li(txt, p, links){
        var x = document.createElement("li");
        var sp = document.createElement("span");
        sp.appendChild(document.createTextNode(txt));
        if (p) sp.appendChild(pendMark(p));
        (links || []).forEach(function(l){
          var a = document.createElement("a");
          a.className = "ao-link"; a.href = l.url; a.target = "_blank"; a.rel = "noopener";
          a.textContent = T(l.k, l.en);
          sp.appendChild(document.createTextNode(" "));
          sp.appendChild(a);
        });
        x.appendChild(sp);
        ul.appendChild(x);
      }
      li(F("pSeatsInc", "{0} users included", count(plan.seats)), pend("plan." + k + ".seats"));
      li(plan.extraSeat !== null && plan.extraSeat !== undefined
           ? F("glExtraSeat", "Extra users {0} each", money(plan.extraSeat))
           : T("glNoExtra", "No extra users"), pend("plan." + k + ".extraSeat"));
      if (CONFIG.mac){
        var M = CONFIG.mac, mb = M.base[k], mf = M.fup[k], mc = M.ceil[k];
        li(F("pMacInc", "{0} active contacts, carrying {1} automations and {2} AI credits",
             count(mb), count(mb * mf), count(mb * mf)), pend("mac.fup." + k));
        li(mc === null ? T("pMacUnl", "No ceiling on active contacts")
           : (mc > mb ? F("pMacTop", "Top up to {0} in packs of {1}", count(mc), count(M.pack))
                      : T("pMacNoTop", "Active contacts cannot be topped up")), pend("mac.ceil." + k));
      } else {
        li(F("glTrig", "{0} automation triggers a month", count(plan.triggers)));
        li(F("glAi", "{0} Wati AI credits a month", count(plan.aiCredits)));
      }
      var ag = ASTRA[k];
      li((ag === null ? T("glAstraU", "Unlimited Astra AI agents")
          : ag === 1 ? T("glAstra1", "1 Astra AI agent") : F("glAstraN", "{0} Astra AI agents", ag)) +
         (k === "business" ? " \u00b7 " + T("glVoice", "Voice AI agent") : ""));
      li(plan.broadcastCap === null || plan.broadcastCap === undefined
         ? T("glNoCap", "Unlimited broadcasts") : F("glCap", "Up to {0} broadcasts a month", count(plan.broadcastCap)));
      li(plan.numbers === null || plan.numbers === undefined
         ? F("glNumN", "Extra WhatsApp numbers {0} each", money(CONFIG.extraNumber))
         : T("glNum1", "1 WhatsApp number"));
      (PLAN_SPEC[k] || []).forEach(function(key){ li(T(key, PLAN_SPEC_EN[key]), null, PLAN_LINKS[key]); });
      card.appendChild(ul);
      wrap.appendChild(card);
    });
  }

  (function(){
    var b = $("showPlansBtn");
    if (b) b.addEventListener("click", function(){
      var s = $("planSummary");
      if (s) s.scrollIntoView({ behavior:"smooth", block:"start" });
    });
  })();

  rebuildCcyOptions();
  render();
  fetchRates();

  /* ============================================================
     Usage tracking
     The Pricing Hub around this page does the logging. This page only says
     which control was used; volumes, prices and anything a customer typed
     never leave the page.
     ============================================================ */
  window.__track = function(event, target){
    try {
      if (window.parent && window.parent !== window && window.parent.__hubCalc)
        window.parent.__hubCalc(event, target || "", window);
    } catch(e){}                                     // tracking never breaks the page
  };
  // Read-only handles the hub uses to label what it logs.
  window.__calc = {
    state: state, CONFIG: CONFIG,
    lang: function(){ return LANG; },
    pick: function(){ return window.__pick; }
  };
})();
