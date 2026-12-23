# Pricing: LATAM

Price lists in this file: `latam` LATAM (USD), `brazil` Brazil (BRL), `mexico` Mexico (MXN), `colombia` Colombia (COP).
Edit a number here, save, and push this one file: the calculators and the plan comparison
read it on their next load. Column meanings, add-on rules, policies and the open questions
that apply to every region are in all-regions.md. Formats: thousands commas are fine,
'-' means not sold, 'none' means no limit, `␠` in the symbol column is a trailing space.

## Price lists

| id | group | name | calculator label | plan currency | symbol | message currency | rate card | default country | model | quarterly launched |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| latam | latam | LATAM (USD) | LATAM | USD | $ | USD | L | MX | MAC | yes |
| brazil | latam | Brazil | Brazil | BRL | R$ | USD | L | BR | MAC | yes |
| mexico | latam | Mexico | Mexico | MXN | MX$ | USD | L | MX | MAC | yes |
| colombia | latam | Colombia | Colombia | COP | COP␠ | USD | L | CO | MAC | yes |

## Plan prices (per month, plan currency)

| id | plan | monthly | quarterly | annual | users | extra user | triggers incl. | AI credits incl. | broadcast cap | WhatsApp numbers | sold |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| latam | Growth | 59 | 55 | 45 | 3 | 12 | 1,000 | 2,000 | 15,000 | 1 | yes |
| latam | Pro | 119 | 109 | 95 | 5 | 24 | 2,000 | 5,000 | none | 1 | yes |
| latam | Business | 299 | 269 | 239 | 10 | 59 | 5,000 | 20,000 | none | none | yes |
| brazil | Growth | 299 | 269 | 239 | 3 | 75 | 1,000 | 2,000 | 15,000 | 1 | yes |
| brazil | Pro | 599 | 539 | 479 | 5 | 145 | 2,000 | 5,000 | none | 1 | yes |
| brazil | Business | 1,499 | 1,349 | 1,199 | 10 | 345 | 5,000 | 20,000 | none | none | yes |
| mexico | Growth | 1,049 | 949 | 829 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| mexico | Pro | 2,099 | 1,889 | 1,689 | 5 | 449 | 2,000 | 5,000 | none | 1 | yes |
| mexico | Business | 5,299 | 4,769 | 4,249 | 10 | 1,279 | 5,000 | 20,000 | none | none | yes |
| colombia | Growth | 219,900 | 197,910 | 174,900 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| colombia | Pro | 444,900 | 400,410 | 355,900 | 5 | 93,000 | 2,000 | 5,000 | none | 1 | yes |
| colombia | Business | 1,116,900 | 1,005,210 | 899,900 | 10 | 269,000 | 5,000 | 20,000 | none | none | yes |

## Other fees

| id | extra number | per-user pack | free service msgs | pay-as-you-go |
| --- | --- | --- | --- | --- |
| latam | 29 | 10 | 1,000 | - |
| brazil | 199 | 10 | 1,000 | - |
| mexico | 550 | 10 | 1,000 | - |
| colombia | 117,000 | 10 | 1,000 | - |

## Add-on prices (plan currency; per user, per agent or per month)

| id | opscope | masking | roundrobin | apilimit | apihigh | forms | byoa | blitz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| latam | 10 | 10 | 10 | 200 | 200 | 100 | 100 | 200 |
| brazil | 60 | 60 | 60 | 600 | 1,200 | 600 | 600 | 600 |
| mexico | 185 | 185 | 185 | 3,700 | 3,700 | 1,850 | 1,850 | 3,700 |
| colombia | 39,000 | 39,000 | 39,000 | 780,000 | 780,000 | 39,000 | 390,000 | 780,000 |

## Rate card add-ons (quoted by hand, not priced in the calculator)

| id | domain | wh | whp | ctwa | ipw | teams | host | onb | wh10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| latam | $50 | $20 | g | $100 | $149 | $200 | $1,000 | $150 | $100 |
| brazil | R$300 | R$120 | g | R$600 | R$900 | R$1,200 | R$6,000 | R$900 | R$600 |
| mexico | MX$900 | MX$370 | g | MX$1,850 | - | MX$3,700 | MX$18,500 | MX$4,000 | MX$1,850 |
| colombia | COP 195,000 | COP 78,000 | g | COP 390,000 | - | COP 780,000 | COP 3,900,000 | COP 550,000 | COP 390,000 |

## MAC plans (active-contact bundles)

| id | pack | pack price | included G / P / B | ceiling G / P / B | FUP G / P / B | documented ceiling |
| --- | --- | --- | --- | --- | --- | --- |
| latam | 250 | 20 | 500 / 1,000 / 2,500 | 500 / 2,500 / none | 5 / 10 / 10 | 5,000 |
| brazil | 250 | 100 | 500 / 1,000 / 2,500 | 500 / 2,500 / none | 5 / 10 / 10 | 5,000 |
| mexico | 250 | 370 | 500 / 1,000 / 2,500 | 500 / 2,500 / none | 5 / 10 / 10 | 5,000 |
| colombia | 250 | 78,000 | 500 / 1,000 / 2,500 | 500 / 2,500 / none | 5 / 10 / 10 | 5,000 |

## Extra automation trigger bands (non-MAC; plan currency)

| id | bands (need up to: price) |
| --- | --- |
| latam | 1,000: 20; 2,000: 40; 3,000: 60; 4,000: 80; 6,000: 110; 8,000: 150; 10,000: 180; 15,000: 250; 20,000: 310; 30,000: 420; 40,000: 525; 50,000: 630; 75,000: 850; 100,000: 1,060; 150,000: 1,400; 200,000: 1,750; 250,000: 2,100; 300,000: 2,450; 400,000: 3,000; 500,000: 3,550; 750,000: 4,660; 1,000,000: 5,770 |
| brazil | 1,000: 120; 2,000: 240; 3,000: 360; 4,000: 480; 6,000: 680; 8,000: 880; 10,000: 1,080; 15,000: 1,480; 20,000: 1,880; 30,000: 2,520; 40,000: 3,160; 50,000: 3,800; 75,000: 5,080; 100,000: 6,360; 150,000: 8,440; 200,000: 10,520; 250,000: 12,600; 300,000: 14,680; 400,000: 18,000; 500,000: 21,320; 750,000: 27,960; 1,000,000: 34,600 |
| mexico | 1,000: 370; 2,000: 740; 3,000: 1,110; 4,000: 1,480; 6,000: 2,050; 8,000: 2,800; 10,000: 3,330; 15,000: 4,650; 20,000: 5,750; 30,000: 7,770; 40,000: 9,700; 50,000: 11,650; 75,000: 15,750; 100,000: 19,500; 150,000: 26,000; 200,000: 32,500; 250,000: 38,850; 300,000: 45,300; 400,000: 55,500; 500,000: 65,650; 750,000: 86,200; 1,000,000: 107,000 |
| colombia | 1,000: 78,000; 2,000: 156,000; 3,000: 234,000; 4,000: 312,000; 6,000: 429,000; 8,000: 585,000; 10,000: 702,000; 15,000: 975,000; 20,000: 1,209,000; 30,000: 1,638,000; 40,000: 2,047,500; 50,000: 2,457,000; 75,000: 3,315,000; 100,000: 4,134,000; 150,000: 5,460,000; 200,000: 6,825,000; 250,000: 8,190,000; 300,000: 9,555,000; 400,000: 11,700,000; 500,000: 13,845,000; 750,000: 18,174,000; 1,000,000: 22,503,000 |

## Extra Wati AI credit bands (non-MAC; plan currency)

| id | step | up to | price per step | above the top band |
| --- | --- | --- | --- | --- |
| latam | 2,000 | 100,000 | 20 | 1,020 |
| brazil | 2,000 | 100,000 | 120 | 6,120 |
| mexico | 2,000 | 100,000 | 370 | 18,870 |
| colombia | 2,000 | 100,000 | 78,000 | 3,978,000 |

## Rate cards

| id | effective | label | file | url | folder |
| --- | --- | --- | --- | --- | --- |
| latam | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-L.pdf | https://drive.google.com/file/d/1N0Ej_8cK0U1CnsbT9w6gKIzj6pOm4L0W/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| latam | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-L.pdf | https://drive.google.com/file/d/1zB0xa4le3za8lUULUZhVf7cZufxYN1Rf/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| brazil | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-L.pdf | https://drive.google.com/file/d/1N0Ej_8cK0U1CnsbT9w6gKIzj6pOm4L0W/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| brazil | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-L.pdf | https://drive.google.com/file/d/1zB0xa4le3za8lUULUZhVf7cZufxYN1Rf/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| mexico | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-L.pdf | https://drive.google.com/file/d/1N0Ej_8cK0U1CnsbT9w6gKIzj6pOm4L0W/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| mexico | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-L.pdf | https://drive.google.com/file/d/1zB0xa4le3za8lUULUZhVf7cZufxYN1Rf/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| colombia | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-L.pdf | https://drive.google.com/file/d/1N0Ej_8cK0U1CnsbT9w6gKIzj6pOm4L0W/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |
| colombia | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-L.pdf | https://drive.google.com/file/d/1zB0xa4le3za8lUULUZhVf7cZufxYN1Rf/view | https://drive.google.com/drive/folders/11XO011jss3CKYw5kFShtN7QPdUhRYtPB |

## Pending confirmation (shown with a "?" in the page until answered)

One row per value billing still has to confirm; the page shows it with a "?". Field names
and the rule for answered questions are in all-regions.md.

| id | field | Q | note |
| --- | --- | --- | --- |
| colombia | addon.forms | 7 | COP 39,000 looks 10x low next to other COP add-ons. |
| brazil | addon.forms | 10 | Sheet price, no Chargebee price. |
| mexico | addon.forms | 10 | Sheet price, no Chargebee price. |
| brazil | addon.apilimit | 10 | Sheet price, no Chargebee price. |
| brazil | plan.growth.extraSeat | 11 | Growth extra users still listed in Brazil. |
| latam | plan.growth.extraSeat | 11 | Growth extra users still listed in LATAM USD. |
| brazil | mac.ceil.business | 12 | Sold with no ceiling; support article says 5,000. |
| latam | mac.ceil.business | 12 | Sold with no ceiling; support article says 5,000. |
| colombia | mac.ceil.business | 12 | Sold with no ceiling; support article says 5,000. |
| mexico | mac.ceil.business | 12 | Sold with no ceiling; support article says 5,000. |
| brazil | mac.fup.growth | 13 | 5x or 10x. |
| latam | mac.fup.growth | 13 | 5x or 10x. |
| colombia | mac.fup.growth | 13 | 5x or 10x. |
| mexico | mac.fup.growth | 13 | 5x or 10x. |
| brazil | plan.business.seats | 14 | MAC workbook 10, Features tab 5. |
| latam | plan.business.seats | 14 | MAC workbook 10, Features tab 5. |
| colombia | plan.business.seats | 14 | MAC workbook 10, Features tab 5. |
| mexico | plan.business.seats | 14 | MAC workbook 10, Features tab 5. |
| brazil | pack | 15 | Packs of 10 (MAC workbook) or minimum 5 users (sheet). |
| latam | pack | 15 | Packs of 10 (MAC workbook) or minimum 5 users (sheet). |
| colombia | pack | 15 | Packs of 10 (MAC workbook) or minimum 5 users (sheet). |
| mexico | pack | 15 | Packs of 10 (MAC workbook) or minimum 5 users (sheet). |
