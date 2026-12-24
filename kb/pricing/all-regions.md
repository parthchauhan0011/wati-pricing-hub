# Pricing: rules shared by every region

The pricing KB is one file per region in this folder plus this file. The hub reads them in the
browser, so a price change is one edit to one region file. Nothing is generated or rebuilt.

- Checked against: "WATI Pricing rate card 2025 - FINAL" (live sheet, last edited 17 Dec, re-read 23 Dec 2026),
  the "AED/SAR Price List" launch (16 Dec 2026), the Chargebee check of 21 Dec 2026, the MXP/COP/BRL
  MAC workbook, the rate card PDFs effective 1 October 2026, and Chargebee item prices re-read on
  23 Dec 2026 (plans, extra numbers and every add-on).
- Open pricing questions live in the sheet "Pricing Hub - Pricing questions for Naman":
  https://docs.google.com/spreadsheets/d/1-wsKCjLbJeV2jgWGTsLVxH_pisU6sQDcFGfgSQu9-JE
- All prices are list prices, per month, in the plan currency. Quarterly and annual are per-month equivalents.
- Message rates are not in these files: they come from the rate card PDFs and live in data/rates/
  (one file per rate card: INR, M, W, E, L, G).
- Internal costs and markups are deliberately not recorded here or anywhere in the page.

## Region files

The file name is the region tab id in kb/regions.md. A new region needs a tab there and a file here.

| file | region | price lists |
| --- | --- | --- |
| india.md | India | india |
| latam.md | LATAM | latam, brazil, mexico, colombia |
| gcr.md | GCR | hongkong, china |
| sea.md | SEA | singapore, malaysia, indonesia |
| me.md | Middle East | middle-east, sar, aed |
| europe.md | Europe & UK | europe, uk |
| west.md | USD West | usd-west |
| row.md | ROW East | row-east |

## How to update from the sheet

Open the region's tab in the rate card sheet, copy Monthly / Quarterly (per month) / Yearly (per month)
and the add-on prices into the matching rows of that region's file, keep '-' for anything not sold,
then run the checks (`python3 tools/test.py`) and push the one file.

## Column guide

- **Plan prices:** Extra users: '-' means the plan cannot add seats. Growth sells no extra seats outside Brazil and LATAM (decided 4 Dec 2026), even where the sheet or Chargebee carries a price.
- **Other fees:** Extra WhatsApp numbers are Business only. Shopify is USD 4.99 a month everywhere (confirmed by Naman, 23 Dec 2026).
- **Rate card add-ons:** domain = custom domain (one time); ctwa = CTWA add-on (Growth; Pro and Business include it); ipw = IP whitelisting; teams = Teams power user (500 teams); host = dedicated hosting (Business yearly); onb = dedicated onboarding (one time); wh10 = up to 10 webhooks on Business; social = Multiple Social Channel Accounts (Pro, a month; Business includes it). Webhooks are never sold on Growth: Pro has 2 included, Business 4 and can buy up to 10.
- **Extra automation trigger bands:** You pay the first band that covers the need above the plan's included triggers.
- **Extra Wati AI credit bands:** Credits are one pool for Wati AI and Astra, bought from 2,000, and do not roll over.
- **MAC plans:** On MAC plans automation triggers and AI credits come with the contacts (contacts x FUP) and are never billed. Growth cannot top up. Business is sold with no ceiling; the support article still documents 5,000, so the calculator warns above it.

## Add-on definitions

Labels, units and the plans each add-on is sold from. Prices per region are in each region file, in
the plan currency. Write a price as `USD 100` only where Chargebee bills that add-on in USD instead.

| add-on | what it is | unit | from plan | built into |
| --- | --- | --- | --- | --- |
| opscope | Operator scope and privacy | user | Pro | Business |
| masking | Phone number masking | user | Pro | Business |
| roundrobin | Round-robin chat assignment | user | Pro | Business |
| apilimit | API monthly limit increase (20M to 40M) | month | Business | - |
| apihigh | API high volume (200 calls / 10 s) | month | Pro | - |
| forms | WhatsApp flows (Forms), up to 25 | month | Business | - |
| byoa | BYOA, bring your own AI agent (AI Operator) | agent | Pro | - |
| blitz | Blitz, 200 messages a second | month | Business | - |

## Policies used by the page

- Quarterly is shown in every calculator for AEs to offer, at the sheet's price (about 10% under
  monthly, live since 10 Dec 2026). China has no public quarterly launch (Naman, 10 Dec).
  CPQ quotes with any discount or a quarterly cycle go to approval (sales ops, 19 Dec 2026).
- SAR and AED: new customers from Saudi Arabia and the UAE are billed in SAR or AED (16 Dec 2026).
  Existing customers stay on USD. Messages still bill from the USD wallet on the Middle East
  rate card. Growth has no extra seats.
- Lebanon and Syria bill as ROW East (billing, 10 Dec 2026).
- SEA Business: the website and the AI sales agent do not show Business prices; Business goes to a
  person on the sales team (James Chan and Sandeep, 23 Dec 2026). The internal calculators still
  price it for AEs. Quarterly stays on the SEA pricing page (Sandeep, 23 Dec).
- ME and ROW: Business annual pricing is published on the website (Naman, 23 Dec 2026).
- Pro carries at most 2 Astra agents and there is no add-on for more; upgrade to Business
  (Naman, 23 Dec 2026).
- Rate cards are shared with customers as downloaded PDFs, never Drive links.

## Pending confirmation (shown with a "?" in the page until answered)

field: plan.<plan>.<m|q|a|seats|extraSeat>, addon.<id>, mac.<ceil|fup>.<plan>, pack, shopify, aiTop, cycle.quarterly
Q = the question number in the Naman questions sheet. Region rows live in each region file; rows
here with id `*` apply to every price list. When an answer comes in: change the value in the region
file, delete its pending row, and mark the question "Applied" in the sheet.

| id | field | Q | note |
| --- | --- | --- | --- |
| * | aiTop | 17 | Flat, or per extra 100,000 credits. |

## Change log

| id | field | was | now | source |
| --- | --- | --- | --- | --- |
| hongkong | addon.byoa | HKD 100 | HKD 800 | Chargebee AI-Operator-Pro/Business-Plan(-GCR) HKD |
| brazil | addon.byoa | BRL 100 | BRL 600 | Chargebee AI-Operator-Pro/Business-Plan(-LATAM) BRL |
| hongkong, brazil, uk | addon.byoa currency | billed in USD in the old calculators | plan currency (HKD 800, BRL 600, GBP 100) | Chargebee AI-Operator item prices, re-read 23 Dec 2026 |
| middle-east | home countries | incl. Lebanon | Lebanon and Syria moved to ROW East | billing, 10 Dec 2026 |
| sar, aed | new price lists | - | SAR and AED calculators | sheet SAR/AED tabs, launch 16 Dec 2026 |
| * | shopify | USD 4.99 (pending) | USD 4.99 (confirmed) | Naman, Q16 in the pricing questions sheet (23 Dec 2026) |
