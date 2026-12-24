/* =====================================================================
   Wati Pricing Hub - plan comparison loader (comparison-boot.js)

   Reads every KB file the comparison needs, sets FEATURES, PRICING, LINKS,
   TABMETA, VNOTE and FAQ, fills the footer, then starts js/comparison.js.
   Opened on its own (not inside the hub) it sends the visitor to the hub.
   ===================================================================== */
(function () {
  "use strict";
  var embedded = window.parent && window.parent !== window;
  if (!embedded) { location.replace("index.html#compare"); return; }
  var KB = window.WatiKB;

  function fail(err) {
    var msg = (err && err.message) || String(err);
    document.getElementById("main").innerHTML = '<div style="padding:40px 0"><h2 style="font-weight:500">The plan comparison could not load</h2><p id="bootErr"></p></div>';
    document.getElementById("bootErr").textContent = msg;
    try { window.parent.__hubFrameError && window.parent.__hubFrameError("compare", "", msg); } catch (e) {}
  }

  Promise.all([
    KB.json("config/hub.json"), KB.text("kb/regions.md"), KB.text("kb/features.md"),
    KB.text("kb/support-links.md"), KB.text("kb/ask-answers.md"), KB.text("kb/journey.md"), KB.text("kb/rcs.md"),
    KB.json("data/calculator/all-regions.json"), KB.json("data/countries.json")
  ]).then(function (r) {
    var jmd = r.splice(5, 1)[0];       // kb/journey.md: paid service prices for the Ask box
    var rmd = r.splice(5, 1)[0];       // kb/rcs.md: RCS setup fees per sender country
    try {
      window.RCS = (KB.tables(rmd)["Setup fees"] || []).map(function (x) {
        var f = function (k) { var t = String(x[k] || "").trim(); return t === "-" ? "" : t; };
        return { country: f("country"), list: f("price list"), setup: f("setup"), recurring: f("recurring"), note: f("note") };
      }).filter(function (x) { return x.country && x.list; });
    } catch (e) { window.RCS = null; }
    try {
      var jt = KB.tables(jmd), JP = { prices: {}, label: {}, unit: {} };
      (jt["Paid service prices"] || []).forEach(function (x) {
        var o = {}; ["advisory", "standard", "advanced"].forEach(function (k) { var n = KB.n(x[k]); if (typeof n === "number") o[k] = n; });
        JP.prices[String(x.currency).trim()] = o;
      });
      (jt["Paid services"] || []).forEach(function (x) { JP.label[x.key] = x.service; JP.unit[x.key] = x.unit; });
      window.JPRICES = JP;
    } catch (e) { window.JPRICES = null; }
    var cfg = r[0], regions = KB.parseRegions(r[1]), tabs = regions.tabs.__order;
    return Promise.all([KB.text("kb/pricing/all-regions.md")].concat(tabs.map(function (g) { return KB.text("kb/pricing/" + g + ".md"); })))
      .then(function (md) {
        var db = KB.parsePricing(md);
        var cards = {};
        db.__order.forEach(function (i) { cards[db[i].card] = 1; });
        var cardList = Object.keys(cards);
        return Promise.all(cardList.map(function (c) { return KB.json("data/rates/" + c + ".json"); })).then(function (rt) {
          var rates = {};
          cardList.forEach(function (c, i) { rates[c] = rt[i]; });
          var V = {};
          db.__order.forEach(function (i) {
            var e = db[i];
            V[i] = KB.toV(e, r[5], rates[e.card][e.country] || null, r[6].names, "#calc/" + e.group + "/" + i);
          });
          var meta = {};
          tabs.forEach(function (g) { meta[g] = regions.tabs[g]; });
          window.FEATURES = KB.parseFeatures(r[2]);
          window.LINKS = KB.parseLinks(r[3]);
          window.FAQ = KB.parseFaq(r[4]);
          window.TABMETA = meta;
          window.VNOTE = regions.vnote;
          window.PRICING = { V: V, TABS: KB.groups(db, regions) };

          var f = cfg.footer || {};
          document.getElementById("footPublic").textContent = f.public || "";
          document.getElementById("footInternal").textContent = f.internal || "";
          document.getElementById("footRight").textContent = "Checked " + (cfg.checked || "") + " \u00b7 wati.io";

          var js = document.createElement("script");
          js.src = "js/comparison.js";
          js.onload = function () {
            try { window.parent.__hubFrameReady && window.parent.__hubFrameReady("compare", "", window); } catch (err) {}
          };
          js.onerror = function () { fail(new Error("Could not load js/comparison.js")); };
          document.body.appendChild(js);
        });
      });
  }).catch(fail);
})();
