/* =====================================================================
   Wati Pricing Hub - calculator loader (calculator-boot.js)

   calculator.html?list=<price list id>[&lang=<code>]
   Reads the KB and data files for one price list, fills the region text in
   the page, then starts js/calculator.js. Opened on its own (not inside the
   hub) it sends the visitor to the hub, which owns navigation and tracking.
   ===================================================================== */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search);
  var id = q.get("list") || "";
  var embedded = window.parent && window.parent !== window;
  if (!embedded) { location.replace("index.html#calc/" + encodeURIComponent(id)); return; }

  var KB = window.WatiKB;
  function ls(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var lang = q.get("lang") || ls("wph-lang") || "en";

  function fail(err) {
    var msg = (err && err.message) || String(err);
    document.body.innerHTML = '<div style="font:15px/1.5 DM Sans,system-ui,sans-serif;max-width:560px;margin:60px auto;padding:0 22px">' +
      '<h2 style="font-weight:500">This calculator could not load</h2><p></p></div>';
    document.querySelector("p").textContent = msg;
    try { window.parent.__hubFrameError && window.parent.__hubFrameError("calc", id, msg); } catch (e) {}
  }

  Promise.all([KB.json("config/hub.json"), KB.text("kb/regions.md")]).then(function (r) {
    var cfg = r[0], regions = KB.parseRegions(r[1]);
    var tabs = regions.tabs.__order;
    return Promise.all([
      Promise.all([KB.text("kb/pricing/all-regions.md")].concat(tabs.map(function (g) { return KB.text("kb/pricing/" + g + ".md"); }))),
      KB.json("data/calculator/all-regions.json"),
      KB.json("data/countries.json")
    ]).then(function (x) {
      var db = KB.parsePricing(x[0]);
      var e = db[id];
      if (!e) throw new Error('There is no price list "' + id + '" in kb/pricing/.');
      return Promise.all([
        KB.json("data/calculator/" + e.group + ".json"),
        KB.json("data/rates/" + e.card + ".json"),
        lang !== "en" ? KB.json("i18n/" + lang + ".json").catch(function () { return null; }) : null
      ]).then(function (y) {
        var reg = y[0].lists[id];
        if (!reg) throw new Error('data/calculator/' + e.group + '.json has no entry for "' + id + '".');
        var st = {}, k;
        for (k in x[1]) st[k] = x[1][k];
        for (k in reg) st[k] = reg[k];
        var config = KB.toConfig(e, st);

        /* Every hub language is listed; a dictionary is filled when it is first used. */
        var langs = {};
        cfg.languages.forEach(function (l) { if (l.code !== "en") langs[l.code] = {}; });
        if (y[2] && langs[lang]) {
          for (k in y[2]) langs[lang][k] = y[2][k];
          if (reg.regionNote && reg.regionNote[lang]) langs[lang].regionNote = reg.regionNote[lang];
        }
        window.CALC = { CONFIG: config, RATES: y[1], NAMES: x[2].names, LANGS: langs,
                        regionNote: reg.regionNote || {}, list: id, group: e.group, startLang: lang };

        /* region text */
        document.title = "WhatsApp cost estimator - " + config.region + " - Wati";
        var pill = document.getElementById("regionPill");
        if (pill) pill.textContent = config.region;
        var fx = document.getElementById("fxCcy");
        if (fx) fx.textContent = config.planCcy;
        ["q1", "q8", "rn"].forEach(function (s) {
          var el = document.querySelector('[data-slot="' + s + '"]');
          if (el) el.outerHTML = reg[s];
        });

        var js = document.createElement("script");
        js.src = "js/calculator.js";
        js.onload = function () {
          try { window.parent.__hubFrameReady && window.parent.__hubFrameReady("calc", id, window); } catch (err) {}
        };
        js.onerror = function () { fail(new Error("Could not load js/calculator.js")); };
        document.body.appendChild(js);
      });
    });
  }).catch(fail);
})();
