/* Wati Pricing Hub - plan comparison renderer and Ask engine.
   Loaded by js/comparison-boot.js once FEATURES, PRICING, LINKS, TABMETA, VNOTE and
   FAQ are set from the KB files. */
var TICK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', CROSS = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
/* FEATURES and PRICING are set by js/comparison-boot.js from kb/features.md and kb/pricing/. */
var KB = "https://support.wati.io/en/articles/";
/* LINKS is set by js/comparison-boot.js from kb/support-links.md. */

/* =====================================================================
   Wati plan features and pricing - v4
   Data: FEATURES (feature matrix), PRICING (17 pricing variants), LINKS (help articles)
   ===================================================================== */
var V = PRICING.V, TABS = PRICING.TABS;
var PLANS = ["growth", "pro", "business"], PLAN_NAME = { growth: "Growth", pro: "Pro", business: "Business" };

/* Region tabs: feature-level differences and notes */
/* TABMETA and VNOTE are set by js/comparison-boot.js from kb/regions.md. */
var CHECKS = {};

/* Values billing has yet to confirm (kb/pricing.md, Pending confirmation). The
   cell gets a "?", the row a Check tag and a public line; the detail behind it
   shows only with the hub's Internal notes switched on. */
function pq(v, f) { return (v.pending && v.pending[f]) ? " ?" : ""; }
function pendOpt(v, fields, base) {
  var seen = {}, items = [];
  fields.forEach(function (f) { var p = v.pending && v.pending[f]; if (p && !seen[p.q + p.note]) { seen[p.q + p.note] = 1; items.push(p); } });
  if (!items.length) return base || null;
  var o = {}; if (base) for (var k in base) o[k] = base[k];
  o.tag = "check";
  o.pendHtml = '<span class="pendnote"><b>?</b> Awaiting confirmation from billing.<span class="internal-only"> ' +
    items.map(function (p) { return "Q" + p.q + ": " + esc(p.note); }).join(" ") + '</span></span>';
  return o;
}
function planF(k) { return ["growth", "pro", "business"].map(function (p) { return "plan." + p + "." + k; }); }

/* ---------- helpers ---------- */
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60); }
function num(v) { return v % 1 ? v.toLocaleString("en-US", { maximumFractionDigits: 4 }) : v.toLocaleString("en-US"); }
function money(v, sym) { if (v === null || v === undefined) return null; return sym + num(v); }
function vm(v, x) { return money(x, v.sym); }
function TICKH() { return '<span class="yes" role="img" aria-label="Included">' + TICK + '</span>'; }
function CROSSH() { return '<span class="no" role="img" aria-label="Not available">' + CROSS + '</span>'; }
var TAGS = { new: ["tag--new", "New"], roll: ["tag--roll", "Rolling out"], beta: ["tag--beta", "Beta"], soon: ["tag--soon", "Soon"], check: ["tag--check", "Check"], region: ["tag--region", "Region only"] };
function hasTag(t, k) { return String(t || "").split(/\s+/).indexOf(k) !== -1; }   /* a row can carry two tags: "new roll" */
function tagHtml(t) { return String(t || "").split(/\s+/).map(function (k) { return TAGS[k] ? ' <span class="tag ' + TAGS[k][0] + '">' + TAGS[k][1] + '</span>' : ""; }).join(""); }
/* a help article only when kb/support-links.md names one: no search links that may find nothing */
/* paid services (kb/journey.md, Chargebee prices) in the price list's currency, else USD */
function servicePrices(keys, v) {
  var J = window.JPRICES; if (!J) return "";
  var bits = keys.map(function (k) {
    var c = J.prices[v.ccy] && J.prices[v.ccy][k] !== undefined ? v.ccy : "USD", x = J.prices[c] && J.prices[c][k];
    if (typeof x !== "number" || !J.label[k]) return null;
    return J.label[k] + " " + (c === v.ccy ? money(x, v.sym) : "USD " + num(x)) + (J.unit[k] ? " " + J.unit[k] : "");
  }).filter(Boolean);
  return bits.length ? " In " + v.name + ": " + bits.join(" \u00b7 ") + "." : "";
}
function linkFor(name) {
  var s = LINKS[name];
  if (!s) return null;
  return { url: /^https?:/.test(s) ? s : s.charAt(0) === "@" ? "https://support.wati.io/en/" + s.slice(1) : KB + s, label: "Help article" };
}
function parseCell(v) {
  var s = String(v), m = /^([yna]):(.*)$/.exec(s);
  if (m) return { k: m[1], sub: m[2] };
  var j = s.indexOf(" ;; "); if (j !== -1) return { k: "v", val: s.slice(0, j), sub: s.slice(j + 4) };
  if (s === "y" || s === "n" || s === "a") return { k: s, sub: "" };
  return { k: "v", val: s, sub: "" };
}
/* Channel icons: simple generic glyphs with the channel's name (not the companies' logos). */
var CH_ICON = {
  wa: ["WhatsApp", '<path d="M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.3-4.1A8 8 0 1 1 20 11.5z"/>'],
  rcs: ["RCS", '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H10l-4 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/><circle cx="8.5" cy="10" r=".9" fill="currentColor"/><circle cx="12" cy="10" r=".9" fill="currentColor"/><circle cx="15.5" cy="10" r=".9" fill="currentColor"/>'],
  sms: ["SMS", '<rect x="6" y="3" width="12" height="18" rx="2.5"/><path d="M9.5 8h5M9.5 11h5M9.5 14h3"/>'],
  ig: ["Instagram", '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7H8l1.5-2h5L16 7h2.5A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.2"/>'],
  fb: ["Messenger", '<path d="M3.5 10a5.5 5.5 0 0 1 5.5-5.5h2A5.5 5.5 0 0 1 16.5 10 5.5 5.5 0 0 1 11 15.5H8.5L5 18v-3.4A5.5 5.5 0 0 1 3.5 10z"/><path d="M18.4 9.2A4.5 4.5 0 0 1 20.5 13a4.5 4.5 0 0 1-1.5 3.4V19l-2.6-1.9h-1.4a4.5 4.5 0 0 1-3.3-1.4"/>'],
  tt: ["TikTok", '<path d="M10 17.5V5.5l9-2v11"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="14.5" r="2.5"/>']
};
function chList(val) { return String(val).replace(/^CH:/, "").split(/\s+/).filter(function (k) { return CH_ICON[k]; }); }
function chPlain(val) { return chList(val).map(function (k) { return CH_ICON[k][0]; }).join(", "); }
function chHtml(val) {
  return '<span class="chs" role="list">' + chList(val).map(function (k) {
    return '<span class="ch" role="listitem" title="' + CH_ICON[k][0] + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CH_ICON[k][1] + '</svg><span>' + CH_ICON[k][0] + '</span></span>';
  }).join("") + '</span>';
}
/* {price:<add-on>} and {pack} in a KB cell: the price list's own prices. A [ ] phrase reads
   "price on request" where a list has no price. {rcs}: the RCS setup fee for the list (kb/rcs.md). */
function priceOf(v, key) {
  var S = v.sheet || {}, a;
  if (key === "number") return v.extraNumber ? vm(v, v.extraNumber) : null;
  if (key === "build") {
    var J = window.JPRICES; if (!J) return null;
    var c = J.prices[v.ccy] && J.prices[v.ccy].standard !== undefined ? v.ccy : "USD", x = J.prices[c] && J.prices[c].standard;
    return typeof x === "number" ? (c === v.ccy ? money(x, v.sym) : "USD " + num(x)) : null;
  }
  if (Object.prototype.hasOwnProperty.call(S, key)) return S[key] || null;
  a = addonPrice(v, key); return a ? a.txt : null;
}
function rcsAmount(t) { var m = /([\d,]+)/.exec(t || ""); return m ? Number(m[1].replace(/,/g, "")) : null; }
function rcsCell(v) {
  var rs = (window.RCS || []).filter(function (x) { return x.list === v.id; });
  if (!rs.length) return "n:not available here yet";
  var a = rs.map(function (x) { return rcsAmount(x.setup); }).filter(function (n) { return n !== null; }), lo = Math.min.apply(null, a);
  var same = a.every(function (n) { return n === lo; }) && rs.every(function (x) { return !x.recurring && x.setup.indexOf(",") === -1 && !/ on /.test(x.setup); });
  return "y:" + (same ? "one-time setup fee USD " : "one-time setup fee from USD ") + num(lo);
}
function fillCell(x, v) {
  var s = String(x);
  if (!v || s.indexOf("{") === -1) return s;
  if (s === "{rcs}") return rcsCell(v);
  s = s.replace(/\[([^\]]*)\]/g, function (m, inner) {
    var miss = false, out = inner.replace(/\{price:(\w+)\}/g, function (m2, k) { var p = priceOf(v, k); if (!p) miss = true; return p || ""; });
    return miss ? "price on request" : out;
  });
  s = s.replace(/\{price:(\w+)\}/g, function (m, k) { return priceOf(v, k) || "price on request"; });
  return s.replace(/\{pack\}/g, v.pack || 5);
}
function askVal(x, v) { var s = fillCell(x, v); return /^CH:/.test(s) ? chPlain(s) : s; }
function cellHtml(v) {
  if (/^CH:/.test(String(v))) return chHtml(v);
  var c = parseCell(v), h;
  if (c.k === "y") h = TICKH(); else if (c.k === "n") h = CROSSH(); else if (c.k === "a") h = '<span class="addon">Add-on</span>'; else h = '<span class="val">' + esc(c.val) + '</span>';
  if (c.sub) { var always = c.k === "a" || c.k === "v" || /\d/.test(c.sub) || /free|not sold|not launched|cap|included|not listed|not available|only|multiple/i.test(c.sub); h += '<span class="sub-v' + (always ? ' always' : '') + '">' + esc(c.sub) + '</span>'; }
  return h;
}
/* a cell with prices: one version per price list of the region; the selected list's shows */
function cellFor(x, vs) {
  if (!vs || !vs.length || String(x).indexOf("{") === -1) return cellHtml(x);
  if (vs.length === 1) return cellHtml(fillCell(x, vs[0]));
  return vs.map(function (v) { return '<span class="vp" data-v="' + v.id + '">' + cellHtml(fillCell(x, v)) + '</span>'; }).join("");
}
function cellKey(v) { var c = parseCell(v); return c.k + "|" + (c.val || "") + "|" + c.sub; }

/* Resolve a feature row for a region tab (channel rule, overrides). */
function resolveRow(tab, r) {
  var M = TABMETA[tab], o = r[4] || {}, vals = [r[1], r[2], r[3]], note = o.note || "", tag = o.tag;
  if (M.over && M.over[r[0]]) { var x = M.over[r[0]]; vals = [x[0], x[1], x[2]]; if (x[3]) { note = x[3].note || note; tag = x[3].tag; } }
  if (r[0] === "RCS" && window.RCS) { vals = ["{rcs}", "{rcs}", "{rcs}"]; note = rcsNote(tab); }
  return { name: r[0], vals: vals, note: note, tag: tag, kw: o.kw || "" };
}

function rcsNote(tab) {
  var vids = TABS.filter(function (t) { return t[0] === tab; })[0][2];
  var rs = window.RCS.filter(function (x) { return vids.indexOf(x.list) !== -1; }), groups = {}, order = [];
  rs.forEach(function (x) {
    var k = x.setup + (x.recurring ? " + " + x.recurring : "") + (x.note ? " (" + x.note.replace(/\.$/, "") + ")" : "");
    if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(x.country);
  });
  var none = vids.filter(function (id) { return !window.RCS.some(function (x) { return x.list === id; }); }).map(function (id) { return V[id].name; });
  var t = "Beta, on request. A one-time setup fee for the country the business sends from, then per-message rates by the recipient's country, billed monthly in USD. The fee is refunded if the registration is rejected.";
  if (order.length) t += " Setup fees: " + order.map(function (k) { return groups[k].join(", ") + " " + k; }).join("; ") + ".";
  if (none.length) t += (order.length ? " Not available yet for senders in " + none.join(", ") + "." : " Not available yet for senders in this region.");
  return t;
}

/* ---------- pricing rows per variant ---------- */
function addonPrice(v, k) {
  var a = v.addons.filter(function (x) { return x.k === k; })[0];
  if (!a) return null;
  return { txt: (a.ccy === "USD" ? "$" + num(a.p) : vm(v, a.p)), unit: a.unit, min: a.min, free: a.free || [] };
}
function priceRows(v) {
  var P = v.plans, hid = function (p) { return v.hide.indexOf(p) !== -1; };
  function row(name, f, o) { return [name].concat(PLANS.map(function (p) { return hid(p) ? "n:not sold" : f(P[p], p); })).concat([o || {}]); }
  var rows = [
    row("Monthly price", function (x, p) { return vm(v, x.m) + pq(v, "plan." + p + ".m"); }, pendOpt(v, planF("m"))),
    row("Quarterly price (per month)", function (x, p) { return v.noQuarterly ? "n:not launched" : vm(v, x.q) + pq(v, "plan." + p + ".q"); }, pendOpt(v, planF("q").concat(["cycle.quarterly"]), v.noQuarterly ? { note: "Quarterly billing is live in every region except China." } : null)),
    row("Annual price (per month)", function (x, p) { return vm(v, x.a) + pq(v, "plan." + p + ".a"); }, pendOpt(v, planF("a"))),
    row("Annual, billed upfront", function (x, p) { return vm(v, x.a * 12) + pq(v, "plan." + p + ".a"); }),
    row("Annual saving vs monthly", function (x) { var s = Math.round((1 - x.a / x.m) * 100); return s > 0 ? s + "%" : "None"; }, { note: "Where annual is priced the same as monthly, quarterly is the cheapest cycle." })
  ];
  return rows;
}
function includedRows(v, tab) {
  var P = v.plans, M = TABMETA[tab], hid = function (p) { return v.hide.indexOf(p) !== -1; };
  function row(name, f, o) { return [name].concat(PLANS.map(function (p) { return hid(p) ? "n:not sold" : f(P[p], p); })).concat([o || {}]); }
  var rows = [
    row("Users included", function (x, p) { return String(x.seats) + pq(v, "plan." + p + ".seats"); }, pendOpt(v, planF("seats"))),
    row("Extra users", function (x, p) { return x.extraSeat ? vm(v, x.extraSeat) + " / user" + pq(v, "plan." + p + ".extraSeat") : "n:not sold"; }, pendOpt(v, planF("extraSeat"))),
    row("WhatsApp numbers", function (x, p) { return p === "business" ? "y:1 + " + vm(v, v.extraNumber) + " per extra number a month" : "1"; })
  ];
  if (v.mac) {
    var m = v.mac;
    rows.push(row("Monthly active contacts (MAC) included", function (x, p) { return num(m.base[p]); }, { note: "Every contact you message free-form or who messages you counts. Broadcast-only contacts don't. Resets on the billing date.", kw: "mac active contacts" }));
    rows.push(row("Extra MACs", function (x, p) { return m.ceil[p] === m.base[p] ? "n:hard cap " + num(m.base[p]) : "a:" + vm(v, m.price) + " per " + m.pack + (m.ceil[p] ? ", up to " + num(m.ceil[p]) : ", no ceiling") + pq(v, "mac.ceil." + p); }, pendOpt(v, ["mac.ceil.growth", "mac.ceil.pro", "mac.ceil.business"], { note: "The support article still documents a 5,000 ceiling on Business.", tag: "check", kw: "mac packs" })));
    rows.push(row("Automation triggers a month", function (x, p) { return m.fup[p] + "x MACs (" + num(m.base[p] * m.fup[p]) + ")" + pq(v, "mac.fup." + p); }, pendOpt(v, ["mac.fup.growth", "mac.fup.pro", "mac.fup.business"], { note: "Grows with every MAC pack. Not sold separately." })));
    rows.push(row("Wati AI credits a month", function (x, p) { return m.fup[p] + "x MACs (" + num(m.base[p] * m.fup[p]) + ")" + pq(v, "mac.fup." + p); }, pendOpt(v, ["mac.fup.growth", "mac.fup.pro", "mac.fup.business"], { note: "One pool for Wati AI and Astra. Not sold separately on MAC plans." })));
  } else {
    rows.push(row("Automation triggers a month", function (x) { return num(x.trig); }));
    rows.push(row("Wati AI credits a month", function (x) { return num(x.ai); }, { note: "One pool for Wati AI and Astra." }));
  }
  rows.push(row("Unused triggers and AI credits carry over", function () { return "n"; }, { note: "Both reset on the billing date.", kw: "carryover carry forward rollover expire" }));
  rows.push(row("Broadcasts a month", function (x) { return x.cap ? "Up to " + num(x.cap) : "Unlimited"; }, { note: "The Growth cap counts marketing plus utility messages." }));
  rows.push(row("Messaging speed", function (x, p) { return { growth: "20 msg/sec", pro: "40 msg/sec", business: "80 msg/sec" }[p]; }, { note: "Business can buy 200 msg/sec (Blitz)." }));
  rows.push(row("Astra AI agents", function (x, p) { return { growth: "1", pro: "2", business: "Unlimited" }[p]; }));
  rows.push(row("Voice AI agent", function (x, p) { return p === "business" ? "y" : "n"; }));
  rows.push(row("Channels included", function (x, p) { return p === "business" ? "CH:wa rcs sms ig fb tt" : "CH:wa rcs ig fb tt"; }, { note: "SMS is Business only, through the Twilio for SMS integration. Several Instagram, Messenger or TikTok accounts: Business, or Pro with the Multiple Social Channel Accounts add-on.", kw: "connected channels all channels whatsapp instagram messenger tiktok rcs sms" }));
  if (v.id === "india") {
    rows.push(row("Conversation pricing", function () { return "INR rate card"; }, { note: "Per-message prices are on the INR rate card linked above." }));
    rows.push(row("Wati markup on Meta rates (marketing / utility and auth)", function (x, p) { return { growth: "20% / 30%", pro: "15% / 30%", business: "12% / 20%" }[p]; }, { note: "Internal: 2026 markup, charged as a flat fee per message on the INR rate card.", internal: true }));
  }
  else rows.push(row("Conversation pricing", function (x, p) { return p === "business" ? "5% off rate card" : "Rate card"; }));
  rows.push(row("Billing cycles", function () { return v.noQuarterly ? "Monthly, annual" : "Monthly, quarterly, annual"; }));
  return rows;
}
function addonRows(v) {
  var S = v.sheet, rows = [], per = "per user";
  function u(k, name, o) {
    var a = addonPrice(v, k); if (!a) return;
    var unit = a.unit === "user" ? " / user" : a.unit === "agent" ? " / agent" : " / month";
    rows.push([name].concat(PLANS.map(function (p) {
      if (v.hide.indexOf(p) !== -1) return "n:not sold";
      if (a.free.indexOf(p) !== -1) return "y";
      var rank = PLANS.indexOf(p), need = PLANS.indexOf(a.min || "growth");
      return rank < need ? "n" : a.txt + unit + pq(v, "addon." + k) + (a.unit === "user" ? pq(v, "pack") : "");
    })).concat([pendOpt(v, ["addon." + k].concat(a.unit === "user" ? ["pack"] : []), o) || {}]));
  }
  function s(name, g, p, b, o) { rows.push([name, v.hide.indexOf("growth") !== -1 ? "n:not sold" : g, p, b, o || {}]); }
  s("Extra WhatsApp number", "n", "n", vm(v, v.extraNumber) + " / month");
  if (v.mac) s("Extra MACs (packs of " + v.mac.pack + ")", "n:hard cap " + num(v.mac.base.growth), vm(v, v.mac.price) + " / " + v.mac.pack, vm(v, v.mac.price) + " / " + v.mac.pack);
  u("opscope", "Operator scope and privacy", { note: "Sold in packs of " + v.pack + " users." });
  u("masking", "Phone number masking", { note: "Sold in packs of " + v.pack + " users." });
  u("roundrobin", "Round-robin assignment", { note: "Sold in packs of " + v.pack + " users." });
  s("IP whitelisting", "n", S.ipw ? S.ipw + " / month" : "n:not listed", "y");
  s("Custom domain", S.domain + " one-time", S.domain + " one-time", "y");
  s("Webhooks", "n", "y:2 included", S.wh10 ? "y:4 included, up to 10 for " + S.wh10 + " a month" : "y:4 included", { note: "Not available on Growth. Pro has 2 included; Business has 4 and can buy more, up to 10." });
  s("CTWA add-on", S.ctwa ? S.ctwa + " / month" : "a:price on request", "y", "y", { note: "Conversions API, conversion tracking, ad insights, Google click-to-message ads and the ads analytics view. Included in Pro and Business." });
  u("apihigh", "API high volume (200 calls / 10 sec)");
  u("apilimit", "API monthly limit increase (40M)");
  u("forms", "WhatsApp flows (Forms), up to 25", { note: "Pro includes 2 and Business 10. The add-on raises Business to 25." });
  u("blitz", "200 messages a second (Blitz)");
  s("Teams power user (500 teams)", "n", S.teams + " / month", S.teams + " / month");
  s("Dedicated hosting", "n", "n", S.host + " / month", { note: "Annual plans only." });
  u("byoa", v.id === "singapore" || v.id === "malaysia" || v.id === "indonesia" ? "Bring your own AI agent (AI Operator)" : "Bring your own AI agent (BYOA)");
  s("Dedicated onboarding", S.onb + " one-time", S.onb + " one-time", "y", { note: "Sold with monthly Growth and Pro plans." });
  s("Multiple Social Channel Accounts", "n", S.social ? S.social + " / month" : "a:price on request", "y:up to 10 each", { note: "Pro add-on, self-serve: up to 10 Instagram, 10 Messenger and 10 TikTok accounts. Business includes it.", tag: "new" });
  s("Shopify app", "USD 4.99 / month" + pq(v, "shopify"), "USD 4.99 / month" + pq(v, "shopify"), "USD 4.99 / month" + pq(v, "shopify"), pendOpt(v, ["shopify"]));
  return rows;
}
function rateRows(v) {
  var r = v.rate; if (!r) return [];
  var sym = v.rateCcy === "INR" ? "₹" : "$", f = function (x) { return sym + x.toLocaleString("en-US", { minimumFractionDigits: 4, maximumFractionDigits: 4 }); };
  return [
    ["Marketing", f(r[0]), f(r[3]), f(r[6])],
    ["Utility", f(r[1]), f(r[4]), f(r[7])],
    ["Authentication", f(r[2]), f(r[5]), f(r[8])],
    ["Service (after the free 1,000)", f(r[9]), f(r[10]), f(r[11]), { note: "The first 1,000 service messages a month are free. Inbound messages and Click-to-WhatsApp ad conversations cost nothing." }]
  ];
}
function bandsHtml(v) {
  if (v.mac) return '<p class="pnote">On MAC plans, automation triggers and Wati AI credits come with the active contacts: ' + v.mac.fup.growth + 'x on Growth, ' + v.mac.fup.pro + 'x on Pro and Business. Buy more MACs (' + vm(v, v.mac.price) + ' per ' + v.mac.pack + ') to raise both.</p>';
  if (v.bandNote) return '<p class="pnote">' + esc(v.bandNote) + ' Credits are bought from 2,000. Neither carries over.</p>';
  var t = v.trig.map(function (b) { return '<li><span>' + num(b[0]) + '</span><b>' + vm(v, b[1]) + '</b></li>'; }).join("");
  var ai = v.aiT, linear = ai.every(function (b) { return Math.abs(b[1] / b[0] - ai[0][1] / ai[0][0]) < 1e-9; });
  var aiH = linear ? '<p class="pnote">' + vm(v, ai[0][1]) + ' per ' + num(ai[0][0]) + ' credits, in steps of 2,000 up to ' + num(ai[ai.length - 1][0]) + ' (' + vm(v, ai[ai.length - 1][1]) + ')' + (v.aiTop ? '; ' + vm(v, v.aiTop) + ' above that' : '') + '. Minimum purchase 2,000.</p>'
    : '<ul class="bands">' + ai.map(function (b) { return '<li><span>' + num(b[0]) + '</span><b>' + vm(v, b[1]) + '</b></li>'; }).join("") + '</ul>';
  return '<h4 class="bh">Extra automation triggers <span>buy the first band that covers the need</span></h4><ul class="bands">' + t + '</ul><h4 class="bh">Extra Wati AI credits</h4>' + aiH;
}

/* ---------- rendering ---------- */
var CHEV = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>';
var EXT = ' <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
var ROWS = {}; /* id -> resolved row, for answers */

function trHtml(id, name, vals, note, tag, kw, strict, extraText, pendHtml, internal, vs) {
  var differs = !(cellKey(vals[0]) === cellKey(vals[1]) && cellKey(vals[1]) === cellKey(vals[2]));
  var L = linkFor(name);
  var shown = vals.map(function (x) { return (vs && vs.length ? vs : [null]).map(function (v) { return askVal(x, v); }).join(" "); });
  var text = [name, note, kw || "", extraText || ""].concat(shown).join(" ").toLowerCase();
  var h = '<tr' + (internal ? ' class="internal-only"' : '') + ' id="' + id + '" data-diff="' + (differs ? 1 : 0) + '" data-text="' + esc(text) + '"><td class="f"><span class="fn">' + esc(name) + '</span>' + (note ? '<button type="button" class="tip" data-tip="' + esc(note) + '" aria-label="About ' + esc(name) + '"><span aria-hidden="true">i</span></button>' : '') + tagHtml(tag);
  if (note) h += '<span class="fnote">' + esc(note) + '</span>';
  if (pendHtml) h += pendHtml;
  if (L) h += '<a class="flink" href="' + L.url + '" target="_blank" rel="noopener">' + L.label + EXT + '</a>';
  h += '</td>' + vals.map(function (x) { return '<td class="v">' + cellFor(x, vs) + '</td>'; }).join("") + '</tr>';
  return h;
}
function tableHtml(first, body) {
  return '<table class="fm"><colgroup><col class="c-feat"><col><col><col></colgroup><thead><tr><th scope="col">' + esc(first) + '</th><th scope="col" class="pl"><span>Growth</span></th><th scope="col" class="pl p"><span>Pro</span></th><th scope="col" class="pl b"><span>Business</span></th></tr></thead><tbody>' + body + '</tbody></table>';
}
function cardHtml(id, title, note, inner, open, count) {
  return '<details class="card cat" id="' + id + '"' + (open ? ' open' : '') + '><summary><h3>' + esc(title) + '</h3>' + (count ? '<span class="n">' + count + '</span>' : '') + '<span class="chev" aria-hidden="true">' + CHEV + '</span></summary>' + (note ? '<p class="catnote">' + note + '</p>' : '') + inner + '</details>';
}
function pricingRowsHtml(v, kind, rows, strict) {
  return rows.map(function (r) {
    var id = v.id + "-" + kind + "-" + slug(r[0]), o = r[4] || {};
    ROWS[id] = { id: id, kind: kind, variant: v.id, name: r[0], vals: [r[1], r[2], r[3]], note: o.note || "", tag: o.tag };
    return trHtml(id, r[0], [r[1], r[2], r[3]], o.note, o.tag, o.kw, strict, v.name, o.pendHtml, o.internal);
  }).join("");
}
function variantHtml(v, tab, first) {
  var links = [];
  if (v.calc) links.push('<a class="w-btn calc" href="' + v.calc + '" data-calc="' + v.id + '">Open ' + esc(v.name.replace(/ \(.*\)/, "")) + ' calculator<span class="w-btn__icon" aria-hidden="true">↗</span></a>');
  else links.push('<a class="w-btn w-btn--ghost calc" href="' + V["middle-east"].calc + '" target="_blank" rel="noopener" data-calc="' + v.id + '">Middle East calculator (USD)' + EXT + '</a>');
  (v.rateCards.items || []).forEach(function (r) { links.push('<a class="pill-link" href="' + r.url + '" target="_blank" rel="noopener">Rate card: ' + esc(r.label) + EXT + '</a>'); });
  var model = v.mac ? "MAC plan" : "Non-MAC plan";
  var h = '<div class="variant' + (first ? '' : ' hidden') + '" data-v="' + v.id + '" id="' + v.id + '" role="tabpanel">';
  h += '<div class="vhead"><div><h3 class="vname">' + esc(v.name) + '</h3><div class="vmeta"><span class="badge">' + esc(v.ccy) + '</span><span class="badge">' + model + '</span>' + (v.rateCcy !== v.ccy ? '<span class="badge">Messages in ' + esc(v.rateCcy) + '</span>' : '') + '</div>' + (VNOTE[v.id] ? '<p class="vnote">' + esc(VNOTE[v.id]) + '</p>' : '') + '</div><div class="vlinks">' + links.join("") + '</div></div>';
  h += cardHtml(v.id + "-prices", "Plan prices", "List prices per month, before discounts.", tableHtml("Price", pricingRowsHtml(v, "price", priceRows(v), true)), true);
  h += cardHtml(v.id + "-included", "What each plan includes", "", tableHtml("Included", pricingRowsHtml(v, "inc", includedRows(v, tab), true)), true);
  h += cardHtml(v.id + "-addons", "Add-ons and prices", "", tableHtml("Add-on", pricingRowsHtml(v, "addon", addonRows(v), true)), false);
  h += cardHtml(v.id + "-bands", v.mac ? "Automations and AI credits" : "Extra automation triggers and AI credits", "", '<div class="bandwrap">' + bandsHtml(v) + '</div>', false);
  if (v.rate) h += cardHtml(v.id + "-rates", "Message rates: " + v.country, "Per message, in " + esc(v.rateCcy) + ", for a recipient in " + esc(v.country) + ". The recipient's country sets the rate; see the rate cards for the rest.", tableHtml("Category", pricingRowsHtml(v, "rate", rateRows(v), true)), false);
  return h + '</div>';
}
function regionHtml(tab) {
  var T = TABS.filter(function (t) { return t[0] === tab; })[0], M = TABMETA[tab], vs = T[2].map(function (k) { return V[k]; });
  var h = '<section class="region hidden" id="' + tab + '" data-region="' + tab + '" data-av="' + vs[0].id + '" aria-label="' + esc(T[1]) + '">';
  h += '<div class="rhead"><div><h1>' + esc(T[1]) + '</h1><div class="meta">' + esc(M.meta) + '</div></div><div class="badges">' + M.badges.map(function (b) { return '<span class="badge' + (b[1] ? ' badge--dark' : '') + '">' + esc(b[0]) + '</span>'; }).join("") + '</div></div>';
  h += '<div class="notes fnote"><ul>' + M.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join("") + '</ul></div>';
  /* Pricing section */
  h += '<details class="sec" open id="' + tab + '-pricing"><summary><span class="secunit" aria-hidden="true">' + PRICE_ICON + '</span><h2>Pricing</h2><span class="sechint">' + (vs.length > 1 ? vs.length + ' price lists' : esc(vs[0].ccy)) + '</span><span class="chev" aria-hidden="true">' + CHEV + '</span></summary><div class="secbody">';
  if (vs.length > 1) h += '<div class="vtabs" role="tablist" aria-label="Price lists in ' + esc(T[1]) + '">' + vs.map(function (v, i) { return '<button type="button" role="tab" data-v="' + v.id + '" aria-selected="' + (i === 0) + '">' + esc(v.name) + '</button>'; }).join("") + '</div>';
  vs.forEach(function (v, i) { h += variantHtml(v, tab, i === 0); });
  h += '</div></details>';
  /* Features section */
  h += '<details class="sec" open id="' + tab + '-features"><summary><span class="secunit" aria-hidden="true">' + FEAT_ICON + '</span><h2>Feature comparison</h2><span class="sechint">' + FEATURES.length + ' groups</span><span class="chev" aria-hidden="true">' + CHEV + '</span></summary><div class="secbody">';
  h += '<div class="legend"><span>' + TICKH() + 'Included</span><span>' + CROSSH() + 'Not available</span><span><span class="addon">Add-on</span>Extra cost</span><span><span class="tag tag--check" style="margin:0">Check</span>Confirm before quoting</span><span class="legend__btns"><button type="button" class="linkbtn" data-all="open">Expand all</button><button type="button" class="linkbtn" data-all="close">Collapse all</button></span></div>';
  FEATURES.forEach(function (c) {
    var rows = c.rows.concat((M.extra && M.extra[c.id]) || []);
    var body = rows.map(function (r) {
      var R = resolveRow(tab, r), id = tab + "-f-" + slug(R.name);
      ROWS[id] = { id: id, kind: "feature", tab: tab, cat: c.title, name: R.name, vals: R.vals, note: R.note, tag: R.tag };
      return trHtml(id, R.name, R.vals, R.note, R.tag, R.kw, false, c.title, null, false, vs);
    }).join("");
    h += cardHtml(tab + "-" + c.id, c.title, c.note ? '<span class="fnote" style="display:inline">' + esc(c.note) + '</span>' : "", tableHtml("Feature", body), true, rows.length);
  });
  h += '</div></details>';
  return h + '</section>';
}
var PRICE_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/></svg>';
var FEAT_ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>';

var main = document.getElementById("main");
main.innerHTML = TABS.map(function (t) { return regionHtml(t[0]); }).join("");
/* cells with prices show the selected price list's version */
(function () {
  var css = Object.keys(V).map(function (id) { return '.region[data-av="' + id + '"] .vp[data-v="' + id + '"]{display:block}'; }).join("");
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
})();
/* tooltips: hover, keyboard focus or tap on the (i) next to a row name */
(function () {
  var box = document.createElement("div"), on = null, openedAt = 0;
  box.className = "tipbox"; box.setAttribute("role", "tooltip"); box.id = "tipbox"; box.hidden = true; document.body.appendChild(box);
  function place(b) {
    if (on !== b) openedAt = Date.now();
    box.textContent = b.getAttribute("data-tip"); box.hidden = false; on = b; b.setAttribute("aria-describedby", "tipbox");
    var r = b.getBoundingClientRect(), w = Math.min(320, window.innerWidth - 24);
    box.style.maxWidth = w + "px";
    var bw = box.offsetWidth, bh = box.offsetHeight, x = Math.max(12, Math.min(r.left + r.width / 2 - bw / 2, window.innerWidth - bw - 12));
    var y = r.top - bh - 8; if (y < 8) y = r.bottom + 8;
    box.style.left = x + "px"; box.style.top = y + "px";
  }
  function hide() { if (on) on.removeAttribute("aria-describedby"); box.hidden = true; on = null; }
  document.addEventListener("mouseover", function (e) { var b = e.target.closest && e.target.closest(".tip"); if (b) place(b); else if (on && !(e.target.closest && e.target.closest(".tipbox"))) hide(); });
  document.addEventListener("focusin", function (e) { var b = e.target.closest && e.target.closest(".tip"); if (b) place(b); else hide(); });
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest(".tip"); if (b) { e.preventDefault(); if (on === b && Date.now() - openedAt > 500) hide(); else place(b); } else hide(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, true);
})();

/* =====================================================================
   Navigation, sub-tabs, sections
   ===================================================================== */
function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
var current = null, curVariant = {};
var btnWrap = document.getElementById("regionBtns");
TABS.forEach(function (t) {
  var b = document.createElement("button"); b.type = "button"; b.textContent = t[1]; b.dataset.r = t[0];
  b.addEventListener("click", function () { if (t[0] !== current) track("region", t[0], "from " + current + " via nav"); show(t[0], true); });
  btnWrap.appendChild(b);
});
function variantsOf(tab) { return TABS.filter(function (t) { return t[0] === tab; })[0][2]; }
function tabOfVariant(vid) { var t = TABS.filter(function (t) { return t[2].indexOf(vid) !== -1; })[0]; return t ? t[0] : null; }
function setVariant(tab, vid, log) {
  var sec = document.getElementById(tab);
  sec.querySelectorAll(".variant").forEach(function (el) { el.classList.toggle("hidden", el.dataset.v !== vid); });
  sec.querySelectorAll(".vtabs button").forEach(function (b) { b.setAttribute("aria-selected", b.dataset.v === vid ? "true" : "false"); });
  curVariant[tab] = vid; store("wfm-v-" + tab, vid); sec.setAttribute("data-av", vid);
  if (log) track("variant", tab, vid);
  buildJump();
  try { if (window.parent && window.parent !== window && window.parent.__hubCmpVariant) window.parent.__hubCmpVariant(tab, vid); } catch (e) {}
}
main.addEventListener("click", function (e) {
  var b = e.target.closest && e.target.closest(".vtabs button");
  if (b) { setVariant(current, b.dataset.v, true); return; }
  var all = e.target.closest && e.target.closest("[data-all]");
  if (all) { var open = all.dataset.all === "open"; document.getElementById(current + "-features").querySelectorAll("details.cat").forEach(function (d) { d.open = open; }); return; }
  var c = e.target.closest && e.target.closest("[data-calc]");
  if (c) { track("calc", current, c.dataset.calc); return; }
  var a = e.target.closest && e.target.closest(".flink");
  if (a) { var row = a.closest("tr"), f = row && row.querySelector(".fn"); track("help", current, (f ? f.textContent : "") + (a.textContent.indexOf("Search") === 0 ? " | search" : "")); }
});

var jump = document.getElementById("jump");
function buildJump() {
  if (!current) return;
  var v = V[curVariant[current]], opts = '<option value="">Jump to section</option><optgroup label="Pricing: ' + esc(v.name) + '">';
  [["prices", "Plan prices"], ["included", "What each plan includes"], ["addons", "Add-ons and prices"], ["bands", v.mac ? "Automations and AI credits" : "Extra triggers and AI credits"]].concat(v.rate ? [["rates", "Message rates"]] : []).forEach(function (s) { opts += '<option value="' + v.id + "-" + s[0] + '">' + esc(s[1]) + '</option>'; });
  opts += '</optgroup><optgroup label="Feature comparison">' + FEATURES.map(function (c) { return '<option value="' + current + "-" + c.id + '">' + esc(c.title) + '</option>'; }).join("") + '</optgroup>';
  jump.innerHTML = opts;
}
jump.addEventListener("change", function () {
  if (!jump.value) return;
  var el = document.getElementById(jump.value);
  if (el) { openTo(el); scrollToEl(el); track("jump", current, jump.value); }
  jump.value = "";
});
function openTo(el) { var p = el; while (p && p !== main) { if (p.tagName === "DETAILS") p.open = true; p = p.parentElement; } }

function show(id, push) {
  if (!document.getElementById(id) || !TABMETA[id]) id = TABS[0][0];
  current = id;
  main.querySelectorAll(".region").forEach(function (s) { s.classList.toggle("hidden", s.id !== id); });
  btnWrap.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.r === id ? "true" : "false"); });
  if (!curVariant[id]) { var sv = store("wfm-v-" + id); setVariant(id, variantsOf(id).indexOf(sv) !== -1 ? sv : variantsOf(id)[0], false); }
  store("wfm-region", id);
  if (push && location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
  buildJump(); applyFilter();
  if (push) window.scrollTo({ top: 0, behavior: "smooth" });
}

var detailsBtn = document.getElementById("detailsBtn");
function setDetails(on) { document.body.classList.toggle("details", on); detailsBtn.setAttribute("aria-pressed", on ? "true" : "false"); syncStick(); }
detailsBtn.addEventListener("click", function () { var on = !document.body.classList.contains("details"); setDetails(on); track("details", current, on ? "on" : "off"); });
setDetails(false);
document.getElementById("themeBtn").addEventListener("click", function () {
  var t = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t); store("wfm-theme", t); track("theme", current, t);
});

/* Filter rows (from an answer, or the differences switch) */
var diff = document.getElementById("diff"), filterTerm = "", chip = document.getElementById("filterChip");
function applyFilter() {
  var sec = document.getElementById(current); if (!sec) return;
  var words = filterTerm.toLowerCase().split(/\s+/).filter(Boolean), only = diff.checked, total = 0;
  sec.querySelectorAll("details.cat").forEach(function (C) {
    var trs = C.querySelectorAll("tbody tr"); if (!trs.length) return;
    var n = 0;
    trs.forEach(function (tr) {
      var t = tr.dataset.text, ok = words.every(function (w) { return t.indexOf(w) >= 0; }) && (!only || tr.dataset.diff === "1");
      tr.classList.toggle("hidden", !ok); if (ok) n++;
    });
    C.classList.toggle("hidden", n === 0);
    if (n && words.length) C.open = true;
    total += n;
  });
  chip.classList.toggle("hidden", !filterTerm);
  if (filterTerm) chip.querySelector("b").textContent = '"' + filterTerm + '" · ' + total + ' rows';
}
diff.addEventListener("change", function () { applyFilter(); track("diff", current, diff.checked ? "on" : "off"); });
chip.querySelector("button").addEventListener("click", function () { filterTerm = ""; applyFilter(); });

var head = document.getElementById("head");
function syncStick() { var h = document.getElementById("head"); if (h) document.documentElement.style.setProperty("--stick", h.offsetHeight + "px"); }
window.addEventListener("resize", syncStick);
function scrollToEl(el) { var h = document.getElementById("head"); window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - h.offsetHeight - 12, behavior: "smooth" }); }
function flash(el) { el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
function goToRow(id) {
  var r = ROWS[id]; if (!r) return;
  var tab = r.tab || tabOfVariant(r.variant);
  if (tab !== current) show(tab, true);
  if (r.variant) setVariant(tab, r.variant, false);
  filterTerm = ""; applyFilter();
  var el = document.getElementById(id); openTo(el);
  setTimeout(function () { scrollToEl(el); flash(el); }, 60);
}

/* Curated answers, based on questions AEs ask in #pre-sales-solutions-doubt-zone and #michael-gcr.
   Only facts with a source (product updates, support articles, rate card). Each answer carries help links.
   rows: feature or pricing rows to show as a plan table for the selected region.
   addon: name of a row in the region's add-on table whose prices are appended. */
var KBU = "https://support.wati.io/en/articles/";
/* FAQ is set by js/comparison-boot.js from kb/ask-answers.md. */

/* =====================================================================
   ASK: question answering inside the page, no LLM.
   1. Read the plan, billing cycle, region and intent words out of the question.
   2. Score curated answers (FAQ) and every row of the region (features, prices,
      what's included, add-ons, message rates) by the words left over, with synonyms.
   3. Write the answer from the page's own data, with a plan table and help links.
   ===================================================================== */
var STOP = "a an the is are am be was were do does did can could would should will shall may might of to in on at for from by with and or not no yes it its this that these those there here what which who whom whose when where why how i we you they he she me my our your their us them have has had get gets got any some all plan plans tier version available availability include includes included including support supported supports offer offers feature features option options possible able there please tell show give know need want customer client prospect lead wati also just only about under per much many".split(" ");
STOP = STOP.concat("additional extra any else".split(" "));
STOP = STOP.concat("en el la los las de del para con se es un una que por como hay puede pode tem um uma do da no na os as".split(" "));
var STOPSET = {}; STOP.forEach(function (w) { STOPSET[w] = 1; });
STOPSET["much"] = 0; STOPSET["many"] = 0; /* kept for intent, removed later */

var SYN = {
  rr: "round robin", roundrobin: "round robin", ctwa: "ctwa click ads ad", ads: "ads ad ctwa", ad: "ad ads ctwa", capi: "conversions api capi conversion",
  mwa: "multiple whatsapp numbers number", byoa: "bring own ai agent byoa", operator: "operator", bot: "chatbot", bots: "chatbot", chatbot: "chatbot", chatbots: "chatbot",
  flow: "flows", flows: "flows", otp: "authentication", auth: "authentication", ig: "instagram", insta: "instagram", fb: "facebook messenger", messenger: "messenger facebook",
  tt: "tiktok", seat: "user", seats: "user", login: "user", logins: "user", mask: "masking", hide: "masking", scoping: "scope", visibility: "visibility privacy scope",
  privacy: "privacy visibility scope", kb: "knowledge", knowbot: "astra agent", copilot: "wati ai credit", credits: "credit", session: "trigger automation", sessions: "trigger automation",
  triggers: "trigger", automations: "automation", broadcasts: "broadcast", bulk: "broadcast bulk", campaigns: "campaign", mps: "speed messages second", whitelist: "whitelisting",
  whitelisting: "whitelisting", ip: "ip whitelisting", csm: "customer success manager", woo: "woocommerce", sf: "salesforce", calls: "call", calling: "call calling",
  groups: "group", widget: "web chat widget", webchat: "web chat", templates: "template", lto: "limited time offer", segments: "segment", tags: "tag",
  reports: "analytics report", report: "analytics report", analytic: "analytics", dashboard: "analytics", coex: "coexistence", coexistance: "coexistence",
  phone: "number", numbers: "number", mac: "mac active contact", macs: "mac active contact", carryover: "carry over", rollover: "carry over", rolled: "carry over",
  expire: "carry over expire", markup: "markup meta rate", payg: "pay go", sso: "sso sign", tenant: "tenant account", tenants: "tenant account", note: "note notes",
  notes: "note notes", webhooks: "webhook", apis: "api", integrations: "integration", crm: "integration crm", agents: "agent", users: "user", operators: "operator user",
  teams: "team", forms: "form", rules: "rule", keywords: "keyword", domain: "domain", hosting: "hosting", onboarding: "onboarding", trial: "trial", quarterly: "quarterly",
  /* Spanish / Portuguese */
  precio: "price", precios: "price", preco: "price", preço: "price", cuanto: "price", cuánto: "price", quanto: "price", costo: "price", custo: "price",
  usuarios: "user", usuario: "user", numeros: "number", números: "number", numero: "number", número: "number", plantillas: "template", grupos: "group", grupo: "group",
  llamadas: "call", chamadas: "call", creditos: "credit", créditos: "credit", dominio: "domain", personalizado: "custom", coexistencia: "coexistence", equipos: "team", equipes: "team"
};
var CJK = [["价格", "price"], ["多少钱", "price"], ["费用", "price"], ["收费", "price"], ["团队", "team"], ["坐席", "user"], ["账号", "account"], ["账户", "account"], ["群", "group"],
  ["聊天记录", "chat export"], ["导出", "export"], ["机器人", "chatbot"], ["自动化", "automation trigger"], ["积分", "credit"], ["模板", "template"], ["广告", "ads ctwa"],
  ["号码", "number"], ["多个", "multiple"], ["同步", "sync integration"], ["回传", "conversion passback"], ["网页", "web chat"], ["通话", "call"], ["录音", "recording"],
  ["季度", "quarterly"], ["年付", "annual"], ["月付", "monthly"], ["上限", "limit"], ["最多", "limit"], ["表单", "form"], ["分组", "segment"], ["标签", "tag"]];

var PLAN_WORDS = { growth: "growth", pro: "pro", professional: "pro", business: "business", biz: "business", bussiness: "business", busines: "business" };
var CYCLE_WORDS = { monthly: "m", month: "m", mensual: "m", mensal: "m", quarterly: "q", quarter: "q", trimestral: "q", annual: "a", annually: "a", yearly: "a", year: "a", anual: "a" };
var REGION_PHRASES = [
  ["saudi arabia", "sar"], ["saudi", "sar"], ["ksa", "sar"], ["riyadh", "sar"], ["jeddah", "sar"], ["sar", "sar"],
  ["united arab emirates", "aed"], ["uae", "aed"], ["dubai", "aed"], ["abu dhabi", "aed"], ["emirates", "aed"], ["aed", "aed"],
  ["middle east", "middle-east"], ["qatar", "middle-east"], ["kuwait", "middle-east"], ["bahrain", "middle-east"], ["oman", "middle-east"], ["egypt", "middle-east"], ["jordan", "middle-east"], ["israel", "middle-east"], ["turkey", "middle-east"], ["iraq", "middle-east"], ["gcc", "middle-east"],
  ["india", "india"], ["indian", "india"], ["inr", "india"], ["rupee", "india"], ["rupees", "india"],
  ["hong kong", "hongkong"], ["hongkong", "hongkong"], ["hk", "hongkong"], ["hkd", "hongkong"], ["macau", "hongkong"], ["macao", "hongkong"],
  ["mainland china", "china"], ["china", "china"], ["chinese", "china"], ["cny", "china"],
  ["singapore", "singapore"], ["sg", "singapore"], ["sgd", "singapore"], ["malaysia", "malaysia"], ["myr", "malaysia"], ["ringgit", "malaysia"], ["indonesia", "indonesia"], ["idr", "indonesia"], ["rupiah", "indonesia"],
  ["brazil", "brazil"], ["brasil", "brazil"], ["brl", "brazil"], ["mexico", "mexico"], ["méxico", "mexico"], ["mxn", "mexico"], ["colombia", "colombia"], ["cop", "colombia"],
  ["latin america", "latam"], ["latam", "latam"], ["argentina", "latam"], ["peru", "latam"], ["chile", "latam"], ["ecuador", "latam"], ["guatemala", "latam"], ["bolivia", "latam"], ["uruguay", "latam"], ["paraguay", "latam"], ["panama", "latam"], ["costa rica", "latam"], ["dominican", "latam"], ["venezuela", "latam"],
  ["europe", "europe"], ["european", "europe"], ["eu", "europe"], ["eur", "europe"], ["euro", "europe"], ["germany", "europe"], ["france", "europe"], ["spain", "europe"], ["italy", "europe"], ["netherlands", "europe"], ["portugal", "europe"], ["ireland", "europe"], ["poland", "europe"], ["sweden", "europe"], ["belgium", "europe"], ["switzerland", "europe"],
  ["united kingdom", "uk"], ["uk", "uk"], ["britain", "uk"], ["england", "uk"], ["gbp", "uk"], ["pound", "uk"], ["pounds", "uk"],
  ["united states", "usd-west"], ["usa", "usd-west"], ["america", "usd-west"], ["canada", "usd-west"], ["australia", "usd-west"], ["norway", "usd-west"], ["iceland", "usd-west"], ["south africa", "usd-west"], ["usd west", "usd-west"], ["west", "usd-west"],
  ["rest of world", "row-east"], ["rest of the world", "row-east"], ["row east", "row-east"], ["nigeria", "row-east"], ["kenya", "row-east"], ["pakistan", "row-east"], ["bangladesh", "row-east"], ["philippines", "row-east"], ["vietnam", "row-east"], ["thailand", "row-east"], ["japan", "row-east"], ["korea", "row-east"], ["taiwan", "row-east"], ["sri lanka", "row-east"], ["nepal", "row-east"], ["lebanon", "row-east"]
];
var TAB_PHRASES = [["gcr", "gcr"], ["greater china", "gcr"], ["sea", "sea"], ["southeast asia", "sea"], ["south east asia", "sea"]];
var PRICE_W = "price prices pricing cost costs charge charges charged fee fees pay paid expensive cheap quote subscription".split(" ");
var RATE_W = "rate rates markup marketing utility authentication conversation conversations".split(" ");
var CALC_W = "calculator calculate estimate estimator".split(" ");
var CMP_W = "difference differences differ vs versus compare comparison between".split(" ");
var WHICH_W = ["which", "lowest", "minimum", "cheapest"];
var BIZ_FOLLOW = ["hours", "verification", "manager", "app", "account", "api", "number", "portfolio", "profile", "card"];

function stem(w) { if (w.length > 4 && /ies$/.test(w)) return w.slice(0, -3) + "y"; if (w.length > 3 && /s$/.test(w) && !/ss$/.test(w)) return w.slice(0, -1); return w; }
function toks(s) {
  s = String(s).toLowerCase();
  CJK.forEach(function (p) { if (s.indexOf(p[0]) !== -1) s += " " + p[1]; });
  return s.replace(/[^a-z0-9áéíóúãõçñ\s]/g, " ").split(/\s+/).filter(Boolean);
}
function expand(list) {
  var out = [];
  list.forEach(function (w) { out.push(stem(w)); if (SYN[w]) SYN[w].split(" ").forEach(function (x) { out.push(stem(x)); }); });
  return out;
}

/* ---------- parse the question ---------- */
function parse(q) {
  var low = " " + q.toLowerCase().replace(/[?!.,;:()\[\]"]/g, " ").replace(/\s+/g, " ") + " ";
  var P = { plans: [], cycle: null, variant: null, tab: null, price: false, rate: false, calc: false, cmp: false, which: false, limit: false, raw: q };
  REGION_PHRASES.some(function (r) { if (low.indexOf(" " + r[0] + " ") !== -1) { P.variant = r[1]; low = low.replace(" " + r[0] + " ", " "); return true; } return false; });
  if (!P.variant) TAB_PHRASES.some(function (r) { if (low.indexOf(" " + r[0] + " ") !== -1) { P.tab = r[1]; low = low.replace(" " + r[0] + " ", " "); return true; } return false; });
  var words = toks(low), keep = [];
  words.forEach(function (w, i) {
    var nx = words[i + 1] || "", pv = words[i - 1] || "";
    if (PLAN_WORDS[w] && !(PLAN_WORDS[w] === "business" && (BIZ_FOLLOW.indexOf(nx) !== -1 || pv === "whatsapp" || pv === "meta"))) { if (P.plans.indexOf(PLAN_WORDS[w]) === -1) P.plans.push(PLAN_WORDS[w]); return; }
    if (CYCLE_WORDS[w]) { P.cycle = CYCLE_WORDS[w]; if (w === "quarterly") keep.push(w); return; }
    if (PRICE_W.indexOf(w) !== -1 || (w === "much" && /how much/.test(low)) || /^(price|precio|preco|preço|cuanto|cuánto|quanto|costo|custo)$/.test(w)) { P.price = true; return; }
    if (RATE_W.indexOf(w) !== -1) { P.rate = true; keep.push(w); return; }
    if (CALC_W.indexOf(w) !== -1) { P.calc = true; return; }
    if (CMP_W.indexOf(w) !== -1) { P.cmp = true; return; }
    if (WHICH_W.indexOf(w) !== -1) { P.which = true; return; }
    if (w === "many" || w === "limit" || w === "limits" || w === "max" || w === "maximum" || w === "upto") { P.limit = true; if (w !== "many") keep.push(w); return; }
    if (STOPSET[w] === 1 || w === "much" || w === "many") return;
    keep.push(w);
  });
  if (/价格|多少钱|费用|收费/.test(q)) P.price = true;
  P.words = keep; P.terms = expand(keep);
  return P;
}

/* ---------- candidates and scoring ---------- */
function docsFor(tab, vid) {
  var out = [];
  Object.keys(ROWS).forEach(function (id) {
    var r = ROWS[id];
    if (r.kind === "feature" ? r.tab !== tab : r.variant !== vid) return;
    out.push({ type: "row", id: id, row: r, name: toks(r.name).map(stem), aux: toks((r.note || "") + " " + (r.cat || "") + " " + (r.kind === "feature" ? "" : r.kind)).map(stem) });
  });
  FAQ.forEach(function (f) { out.push({ type: "faq", faq: f, name: expand(toks(f.q.join(" "))), aux: expand(toks(f.kw)),
    asks: f.asksP || (f.asksP = f.q.map(function (x) { return parse(x).terms; })) }); });   // same parser as the question
  return out;
}
function score(P, docs) {
  var df = {}, N = docs.length;
  docs.forEach(function (d) { var seen = {}; d.name.concat(d.aux).forEach(function (t) { if (!seen[t]) { seen[t] = 1; df[t] = (df[t] || 0) + 1; } }); });
  var terms = P.terms.filter(function (t, i, a) { return a.indexOf(t) === i; });
  docs.forEach(function (d) {
    var s = 0, hits = 0;
    terms.forEach(function (t) {
      var idf = Math.log(1 + N / (1 + (df[t] || 0)));
      if (d.name.indexOf(t) !== -1) { s += 3 * idf; hits++; } else if (d.aux.indexOf(t) !== -1) { s += 1.2 * idf; hits++; }
    });
    /* consecutive word pairs in the name are a strong signal */
    for (var i = 0; i < P.words.length - 1; i++) { var a = stem(P.words[i]), b = stem(P.words[i + 1]), k = d.name.indexOf(a); if (k !== -1 && d.name[k + 1] === b) s += 4; }
    if (d.type === "faq") {
      s *= 0.9;
      /* a question worded like one of the answer's own "ask" lines goes to that answer */
      var best = 0;
      (d.asks || []).forEach(function (a) {
        var u = a.filter(function (t, i, arr) { return arr.indexOf(t) === i; });
        if (!u.length) return;
        var common = u.filter(function (t) { return terms.indexOf(t) !== -1; }).length;
        var r = common / Math.max(u.length, terms.length);
        if (r > best) best = r;
      });
      if (best >= 0.75) s += 14 * best;
    }
    if (d.type === "row") {
      var k2 = d.row.kind;
      if (P.price && k2 === "addon") s *= 1.5;
      if (P.price && k2 === "price") s *= 1.3;
      if (P.rate && k2 === "rate") s *= 2;
      if (!P.rate && k2 === "rate") s *= 0.5;
      s /= (1 + 0.04 * d.name.length);
    }
    d.score = s; d.hits = hits;
  });
  return docs.filter(function (d) { return d.score > 0; }).sort(function (a, b) { return b.score - a.score; });
}

/* ---------- answer pieces ---------- */
function stateOf(v) { var c = parseCell(v); return c; }
function phrase(c) { return c.k === "y" ? "included" : c.k === "n" ? (/^not /.test(c.sub) ? c.sub : "not available") : c.k === "a" ? "an add-on" : (/^CH:/.test(c.val) ? chPlain(c.val) : c.val); }
function joinPlans(list) { var n = list.map(function (p) { return PLAN_NAME[p]; }); return n.length < 2 ? n.join("") : n.slice(0, -1).join(", ") + " and " + n[n.length - 1]; }
function addonRowFor(name, vid) {
  var map = { "Round-robin chat assignment": "Round-robin assignment", "Phone number masking": "Phone number masking", "Operator chat visibility (operator privacy)": "Operator scope and privacy",
    "Operator scope": "Operator scope and privacy", "IP whitelisting": "IP whitelisting", "Custom domain": "Custom domain", "Multiple WhatsApp numbers": "Extra WhatsApp number",
    "200 messages a second (Blitz)": "200 messages a second (Blitz)", "Bring your own AI agent (AI Operator, BYOA)": "Bring your own AI agent", "Webhooks": "Webhooks",
    "Dedicated hosting": "Dedicated hosting", "Guided onboarding": "Dedicated onboarding", "WhatsApp flows (Forms)": "WhatsApp flows (Forms), up to 25", "Monthly API limit": "API monthly limit increase (40M)",
    "API rate limit": "API high volume (200 calls / 10 sec)", "Teams (team management)": "Teams power user (500 teams)", "Multiple Instagram, Messenger and TikTok accounts": "Multiple Social Channel Accounts",
    "Connect a Shopify store": "Shopify app" };
  var target = map[name];
  if (!target && /CTWA|72-hour|Ad clicks|Lead attribution|funnel|Unified CTWA/i.test(name)) target = "CTWA add-on";
  if (!target) return null;
  var hit = null;
  Object.keys(ROWS).some(function (id) { var r = ROWS[id]; if (r.kind === "addon" && r.variant === vid && r.name.indexOf(target) === 0) { hit = r; return true; } return false; });
  return hit;
}
function availabilityText(r, P, vid) {
  var cs = r.vals.map(function (x) { return stateOf(askVal(x, V[vid])); }), add = addonRowFor(r.name, vid), nm = r.name;
  function addPrice(i) { if (!add) return ""; var c = parseCell(add.vals[i]); return c.k === "v" ? " (" + c.val + ")" : ""; }
  var lowest = null; for (var i = 0; i < 3; i++) { if (cs[i].k === "y" || cs[i].k === "v" && !/^n/.test(cs[i].val)) { lowest = PLANS[i]; break; } }
  if (P.plans.length === 1) {
    var p = P.plans[0], ix = PLANS.indexOf(p), c = cs[ix];
    if (c.k === "y") return "Yes. " + nm + " is included on " + PLAN_NAME[p] + (c.sub ? " (" + c.sub + ")" : "") + ".";
    if (c.k === "n") return "No. " + nm + " isn't on " + PLAN_NAME[p] + (c.sub ? " (" + c.sub + ")" : "") + "." + (lowest && PLANS.indexOf(lowest) > ix ? " It's included from " + PLAN_NAME[lowest] + "." : (cs.some(function (x) { return x.k === "a"; }) ? " It's an add-on on " + joinPlans(PLANS.filter(function (q, j) { return cs[j].k === "a"; })) + "." : ""));
    if (c.k === "a") return nm + " is an add-on on " + PLAN_NAME[p] + (c.sub && !/add-on/.test(c.sub) ? " (" + c.sub + ")" : "") + addPrice(ix).replace(/^ \((.*)\)$/, ": $1") + ".";
    var others = PLANS.filter(function (q2) { return q2 !== p; }).map(function (q2) { return PLAN_NAME[q2] + ": " + phrase(cs[PLANS.indexOf(q2)]); }).join(", ");
    return nm + " on " + PLAN_NAME[p] + ": " + c.val + " (" + others + ").";
  }
  if (cs.every(function (c) { return c.k === "y"; })) return nm + " is included on Growth, Pro and Business.";
  if (cs.every(function (c) { return c.k === "v"; })) return nm + ": " + PLANS.map(function (p, i) { return PLAN_NAME[p] + " " + cs[i].val; }).join(" · ") + ".";
  var parts = [], groups = { y: [], n: [], a: [] };
  cs.forEach(function (c, i) { if (groups[c.k]) groups[c.k].push(PLANS[i]); else parts.push(PLAN_NAME[PLANS[i]] + ": " + c.val); });
  if (groups.n.length) parts.unshift("not on " + joinPlans(groups.n));
  if (groups.a.length) parts.push("an add-on on " + joinPlans(groups.a) + (groups.a.length === 1 ? addPrice(PLANS.indexOf(groups.a[0])) : ""));
  if (groups.y.length) parts.push("included on " + joinPlans(groups.y));
  var t = nm + ": " + parts.join(", ") + ".";
  if (P.which && lowest) t = "From " + PLAN_NAME[lowest] + ". " + t;
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function tagLine(r) {
  if (hasTag(r.tag, "roll")) return "Rolling out: live for part of eligible accounts.";
  if (hasTag(r.tag, "check")) return "Check: sources disagree. Confirm before quoting." + (r.note ? " " + r.note : "");
  if (hasTag(r.tag, "soon")) return "Marked coming soon.";
  if (hasTag(r.tag, "beta")) return "In beta.";
  return "";
}
function miniTable(rows, vid) {
  var body = rows.map(function (r) {
    return '<tr><td class="f"><span class="fn">' + esc(r.name) + '</span></td>' + r.vals.map(function (x) { return '<td class="v">' + cellHtml(fillCell(x, V[vid])).replace('sub-v"', 'sub-v always"') + '</td>'; }).join("") + '</tr>';
  }).join("");
  return '<div class="ans__tbl">' + tableHtml("", body) + '</div>';
}
function findRowByName(name, tab, vid) {
  var hit = null;
  Object.keys(ROWS).some(function (id) { var r = ROWS[id]; if (r.name === name && (r.kind === "feature" ? r.tab === tab : r.variant === vid)) { hit = r; return true; } return false; });
  return hit;
}
function priceAnswer(P, v, tab) {
  var plans = (P.plans.length ? P.plans : PLANS).filter(function (p) { return v.hide.indexOf(p) === -1; });
  var cyc = { m: "monthly", q: "quarterly (per month)", a: "annual (per month)" };
  var lines = plans.map(function (p) {
    var x = v.plans[p];
    if (P.cycle) return PLAN_NAME[p] + " " + cyc[P.cycle] + ": " + (P.cycle === "q" && v.noQuarterly ? "quarterly isn't offered here" : vm(v, x[P.cycle]));
    return PLAN_NAME[p] + ": " + vm(v, x.m) + " monthly, " + (v.noQuarterly ? "" : vm(v, x.q) + " quarterly, ") + vm(v, x.a) + " annual (per month)";
  });
  var hidden = v.hide.map(function (p) { return PLAN_NAME[p] + " isn't sold here."; }).join(" ");
  var inc = plans.length === 1 ? " Includes " + v.plans[plans[0]].seats + " users" + (v.mac ? ", " + num(v.mac.base[plans[0]]) + " active contacts" : ", " + num(v.plans[plans[0]].trig) + " automation triggers and " + num(v.plans[plans[0]].ai) + " Wati AI credits") + "." : "";
  var rows = ["Monthly price", "Quarterly price (per month)", "Annual price (per month)"].map(function (n) { return findRowByName(n, tab, v.id); }).filter(Boolean);
  return { text: v.name.replace(/ \(.*\)$/, "") + " (" + v.ccy + "), list prices: " + lines.join("; ") + "." + inc + (hidden ? " " + hidden : ""), rows: rows, ctx: "Plan prices", links: [], go: rows[0] && rows[0].id };
}
function compareAnswer(P, tab) {
  var a = PLANS.indexOf(P.plans[0]), b = PLANS.indexOf(P.plans[1]); if (a > b) { var t = a; a = b; b = t; }
  var diffs = [];
  Object.keys(ROWS).forEach(function (id) { var r = ROWS[id]; if (r.kind === "feature" && r.tab === tab && cellKey(r.vals[a]) !== cellKey(r.vals[b])) diffs.push(r); });
  var list = diffs.slice(0, 12).map(function (r) { return '<li><button type="button" class="ans__row" data-go="' + r.id + '">' + esc(r.name) + '</button> <span class="ans__dim">' + esc(phrase(parseCell(askVal(r.vals[a], V[curVariant[tab]])))) + ' → ' + esc(phrase(parseCell(askVal(r.vals[b], V[curVariant[tab]])))) + '</span></li>'; }).join("");
  return { text: diffs.length + " features differ between " + PLAN_NAME[PLANS[a]] + " and " + PLAN_NAME[PLANS[b]] + " in " + TABS.filter(function (t) { return t[0] === tab; })[0][1] + ". The first " + Math.min(12, diffs.length) + ":", html: '<ul class="ans__list">' + list + '</ul>', ctx: "Feature comparison", diffMode: true };
}

/* ---------- main ---------- */
function answer(q) {
  /* Answers come from the region tab the person is on. A price list named in the
     question is used when it belongs to this tab; another region gets a switch button. */
  var P = parse(q), tab = current, vid = curVariant[current], elsewhere = null;
  if (P.variant) { if (tabOfVariant(P.variant) === tab) vid = P.variant; else elsewhere = { tab: tabOfVariant(P.variant), vid: P.variant, name: V[P.variant].name }; }
  else if (P.tab && P.tab !== tab) elsewhere = { tab: P.tab, vid: curVariant[P.tab] || variantsOf(P.tab)[0], name: TABS.filter(function (t) { return t[0] === P.tab; })[0][1] };
  var v = V[vid], A = null, top = null;
  if (P.cmp && P.plans.length >= 2) A = compareAnswer(P, tab);
  var ranked = P.terms.length ? score(P, docsFor(tab, vid)) : [];
  /* A few phrasings AEs use often go straight to a curated answer. */
  var lowq = q.toLowerCase(), force = null;
  if (/\b(messages?|conversations?|conversational)\b.*\b(included?|includes|part of|covered)\b|\b(subscription|plan)\b.*\binclud\w*\b.*\bmessages?\b/.test(lowq)) force = "messages";
  else if (/\bshopify\b.*\b(cost|price|pricing|charge|charged|free|paid|additional|extra|fee)\b|\b(cost|price|charge|fee)\b.*\bshopify\b/.test(lowq)) force = "shopify";
  else if (/\bastra\b/.test(lowq) && !/voice|channel|training|knowledge|\bkb\b|outbound|learn|shopify|credit|call|number|instagram|multiple|several|deploy|same agent/.test(lowq)) force = "astra";
  else if (/\bgoogle\b.*\bads?\b|\bgoogle ad/.test(lowq)) force = "googleads";
  else if (/\bretry|\bretries|re-try/.test(lowq) && !/\bapi\b/.test(lowq)) force = "retry";
  if (force) {
    var fd = null; ranked.some(function (d) { if (d.type === "faq" && d.faq.id === force) { fd = d; return true; } return false; });
    if (!fd) { var ff = FAQ.filter(function (x) { return x.id === force; })[0]; fd = { type: "faq", faq: ff, score: 99, hits: 1 }; }
    fd.score = 99; fd.hits = Math.max(fd.hits, 1);
    ranked = [fd].concat(ranked.filter(function (d) { return d !== fd; }));
    if (P.price && force !== "shopify") P.price = false;
  }
  top = ranked[0];
  var strong = top && top.score >= 3.2 && top.hits >= 1;
  if (!A && P.calc && !strong) A = { text: v.calc ? "Open the " + v.name + " calculator to price this customer's plan and messages." : "There's no " + v.name + " calculator yet. Use the Middle East calculator (USD) for message costs.", ctx: "Calculator", links: [[v.calc ? "Open " + v.name + " calculator" : "Middle East calculator", v.calc || V["middle-east"].calc]] };
  if (!A && P.price && (!strong || top.type === "row" && top.row.kind === "price")) A = priceAnswer(P, v, tab);
  if (!A && strong) {
    if (top.type === "faq") {
      var f = top.faq, rows = (f.rows || []).map(function (n) { return findRowByName(n, tab, vid); }).filter(Boolean);
      var extra = "";
      if (f.addon) { var ad = null; Object.keys(ROWS).some(function (id) { var r = ROWS[id]; if (r.kind === "addon" && r.variant === vid && r.name.indexOf(f.addon) === 0) { ad = r; return true; } return false; }); if (ad) { rows.push(ad); extra = " Prices for " + v.name + " are below."; } }
      if (f.prices) extra += servicePrices(f.prices, v);
      A = { text: f.a + extra, rows: rows, links: f.links, ctx: "Answer", go: rows[0] && rows[0].id, faq: f.id, internal: f.internal || "" };
    } else {
      var r = top.row, rows2 = [r], txt;
      if (r.kind === "feature") {
        txt = availabilityText(r, P, vid);
        var ad2 = addonRowFor(r.name, vid); if (ad2 && (P.price || r.vals.some(function (x) { return parseCell(x).k === "a"; }))) rows2.push(ad2);
      } else if (r.kind === "addon") {
        txt = r.name + " in " + v.name + ": " + PLANS.map(function (p, i) { return PLAN_NAME[p] + " " + phrase(parseCell(r.vals[i])) + (parseCell(r.vals[i]).sub && phrase(parseCell(r.vals[i])) !== parseCell(r.vals[i]).sub ? " (" + parseCell(r.vals[i]).sub + ")" : ""); }).join(" · ") + ".";
      } else if (r.kind === "rate") {
        txt = r.name + " messages to a recipient in " + v.country + " (" + v.rateCcy + " per message): " + PLANS.map(function (p, i) { return PLAN_NAME[p] + " " + r.vals[i]; }).join(" · ") + ". Rates depend on the recipient's country; see the rate cards for others.";
      } else txt = availabilityText(r, P, vid);
      var tl = tagLine(r); if (tl) txt += " " + tl;
      var L = linkFor(r.name);
      A = { text: txt, rows: rows2, links: L ? [[L.label, L.url]] : [], ctx: (r.kind === "feature" ? r.cat : { price: "Plan prices", inc: "What each plan includes", addon: "Add-ons", rate: "Message rates" }[r.kind]), go: r.id };
    }
  }
  if (!A) A = { text: "I couldn't find that on this page. Try other words (for example \"segments\", \"webhooks\", \"BYOA price\"), or ask in #pre-sales-solutions-doubt-zone.", none: true, ctx: "No match" };
  A.region = TABS.filter(function (t) { return t[0] === tab; })[0][1] + (variantsOf(tab).length > 1 ? " · " + v.name : "");
  A.tab = tab; A.vid = vid; A.elsewhere = elsewhere; A.P = P;
  A.section = A.none ? "No match" : (A.faq ? "Answer (curated)" : A.diffMode ? "Feature comparison" : (A.rows && A.rows[0] ? (A.rows[0].kind === "feature" ? "Feature comparison > " + A.rows[0].cat : "Pricing > " + { price: "Plan prices", inc: "What each plan includes", addon: "Add-ons and prices", rate: "Message rates" }[A.rows[0].kind]) : (A.ctx || "")));
  A.related = ranked.filter(function (d) { return d !== top && d.score >= 2.5; }).slice(0, 4).map(function (d) { return d.type === "faq" ? { label: d.faq.q[0], faq: d.faq.id } : { label: d.row.name, id: d.row.id }; });
  A.matched = top ? (top.type === "faq" ? "faq:" + top.faq.id : top.row.name) : "";
  return A;
}

/* ---------- UI ---------- */
var askIn = document.getElementById("q"), panel = document.getElementById("ans"), lastQ = "", lastAskId = null, lastLog = { key: "", t: 0 };
var EXAMPLES = ["Is carousel on Growth?", "Price of Pro", "Round robin price", "Difference between Pro and Business", "How many chatbots on Growth?", "Do AI credits carry over?", "BYOA price", "Does Growth have webhooks?", "Marketing message rate"];
function renderExamples() {
  panel.innerHTML = '<div class="ans__ex"><div class="ans__ctx">Ask about ' + esc(TABS.filter(function (t) { return t[0] === current; })[0][1]) + ', for example</div>' + EXAMPLES.map(function (e) { return '<button type="button" class="chipq" data-q="' + esc(e) + '">' + esc(e) + '</button>'; }).join("") + '</div>';
  panel.classList.remove("hidden");
}
function renderAnswer(A) {
  var h = '<div class="ans__ctx">Answer for ' + esc(A.region) + ' · ' + esc(A.ctx) + '</div>';
  if (A.elsewhere) h += '<div class="ans__else">You mentioned ' + esc(A.elsewhere.name) + '. This answer is for ' + esc(A.region) + '. <button type="button" class="linkbtn" data-open="' + A.elsewhere.tab + '|' + A.elsewhere.vid + '|1">Switch to ' + esc(A.elsewhere.name) + ' and ask again</button></div>';
  h += '<p class="ans__text">' + esc(A.text) + '</p>';
  if (A.internal) h += '<p class="ans__int internal-only">Internal: ' + esc(A.internal) + '</p>';
  if (A.html) h += A.html;
  if (A.rows && A.rows.length) h += miniTable(A.rows, A.vid);
  var acts = [];
  (A.links || []).forEach(function (l) { acts.push('<a class="pill-link" href="' + l[1] + '" target="_blank" rel="noopener" data-help="1">' + esc(l[0]) + EXT + '</a>'); });
  if (A.go) acts.push('<button type="button" class="pill-link" data-go="' + A.go + '">Show in page</button>');
  if (A.diffMode) acts.push('<button type="button" class="pill-link" data-diff="1">Show only differences</button>');
  if (!A.none && A.P.words.length) acts.push('<button type="button" class="pill-link" data-filter="' + esc(A.P.words.join(" ")) + '">Filter rows</button>');
  if (acts.length) h += '<div class="ans__acts">' + acts.join("") + '</div>';
  if (A.related && A.related.length) h += '<div class="ans__rel"><span>Related:</span>' + A.related.map(function (r) { return r.faq ? '<button type="button" class="chipq" data-q="' + esc(r.label) + '">' + esc(r.label) + '</button>' : '<button type="button" class="chipq" data-go="' + r.id + '">' + esc(r.label) + '</button>'; }).join("") + '</div>';
  h += '<div class="ans__fb" data-ask=""><span>Did this answer it?</span><button type="button" data-fb="yes" aria-label="Yes">Yes</button><button type="button" data-fb="no" aria-label="No">No</button></div>';
  panel.innerHTML = h; panel.classList.remove("hidden");
}
/* A question is submitted with Enter or the Ask button. Every submit is answered and logged. */
function runAsk() {
  var q = askIn.value.trim();
  if (q.length < 2) { renderExamples(); askIn.focus(); return; }
  var A = answer(q); renderAnswer(A);
  var kind = A.none ? "none" : A.faq ? "faq" : A.diffMode ? "compare" : (A.rows && A.rows[0] ? A.rows[0].kind : "summary");
  /* The same question asked again in the same price list within 15 seconds is shown but not logged twice. */
  var key = A.vid + "|" + q.toLowerCase(), now = Date.now();
  if (!(lastLog.key === key && now - lastLog.t < 15000)) {
    lastAskId = track("ask", A.tab, q, { variant: A.vid, section: A.section, q: q, a: A.text, k: kind });
    lastLog = { key: key, t: now };
  }
  var fb = panel.querySelector(".ans__fb"); if (fb) fb.dataset.ask = lastAskId || "";
}
document.getElementById("askForm").addEventListener("submit", function (e) { e.preventDefault(); runAsk(); });
askIn.addEventListener("focus", function () { if (!askIn.value.trim()) renderExamples(); });
askIn.addEventListener("input", function () { if (!askIn.value.trim()) renderExamples(); });
askIn.addEventListener("keydown", function (e) { if (e.key === "Escape") { panel.classList.add("hidden"); askIn.blur(); } });
document.addEventListener("click", function (e) {
  if (!panel.contains(e.target) && !document.getElementById("askForm").contains(e.target)) panel.classList.add("hidden");
});
panel.addEventListener("click", function (e) {
  var t = e.target.closest("button, a"); if (!t) return;
  if (t.dataset.q) { askIn.value = t.dataset.q; runAsk(); askIn.focus(); return; }
  if (t.dataset.go) { panel.classList.add("hidden"); goToRow(t.dataset.go); return; }
  if (t.dataset.open) { var p = t.dataset.open.split("|"); track("region", p[0], "from " + current + " via answer"); show(p[0], true); setVariant(p[0], p[1], false); if (p[2]) runAsk(); else panel.classList.add("hidden"); return; }
  if (t.dataset.filter) { panel.classList.add("hidden"); filterTerm = t.dataset.filter; applyFilter(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  if (t.dataset.diff) { panel.classList.add("hidden"); diff.checked = true; applyFilter(); return; }
  if (t.dataset.fb) {
    var box = t.closest(".ans__fb"); track("feedback", current, t.dataset.fb, { ref: box.dataset.ask || lastAskId || "", q: askIn.value.trim() });
    box.innerHTML = "<span>Thanks, noted.</span>"; return;
  }
  if (t.dataset.help) track("help", current, "answer: " + t.textContent.trim());
});
document.addEventListener("keydown", function (e) {
  var tag = document.activeElement && document.activeElement.tagName;
  if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(tag)) { e.preventDefault(); askIn.focus(); askIn.select(); }
});

/* =====================================================================
   USAGE LOG
   Paste the Apps Script Web app URL (ends in /exec) below. Empty = nothing is sent.
   ===================================================================== */
/* Usage tracking goes through the Pricing Hub around this page. */
function track(type, region, detail, extra) {
  try {
    if (window.parent && window.parent !== window && window.parent.__hubCmp)
      return window.parent.__hubCmp(type, region || "", detail || "", extra || {}, (typeof curVariant !== "undefined" && current) ? (curVariant[current] || "") : "");
  } catch (e) {}
  return null;
}

/* ---------- start ---------- */
function fromHash() {
  var h = decodeURIComponent(location.hash.slice(1));
  var tab = TABMETA[h] ? h : null, target = null;
  if (!tab && h) { var vt = tabOfVariant(h.split("-")[0] === "middle" ? "middle-east" : h.replace(/-(prices|included|addons|bands|rates)$/, "")); if (vt) tab = vt; }
  if (!tab && h) { TABS.some(function (t) { if (h.indexOf(t[0] + "-") === 0) { tab = t[0]; return true; } return false; }); }
  show(tab || store("wfm-region") || TABS[0][0], false);
  if (TABMETA[h]) setTimeout(function () { window.scrollTo(0, 0); }, 0);
  if (h && !TABMETA[h]) {
    var vv = h.replace(/-(prices|included|addons|bands|rates)$/, "");
    if (V[vv]) setVariant(current, vv, false);
    target = document.getElementById(h);
    if (target) { openTo(target); setTimeout(function () { scrollToEl(target); }, 40); }
  }
}
window.addEventListener("hashchange", function () { var before = current; fromHash(); if (current !== before) track("region", current, "from " + before + " via link"); });
fromHash(); syncStick();
track("open", current, (location.hash ? "link " + location.hash : "direct") + (document.referrer ? " | from " + document.referrer.replace(/^https?:\/\//, "").split("/")[0] : ""));
window.addEventListener("beforeprint", function () { main.querySelectorAll("details").forEach(function (d) { d.open = true; }); });
