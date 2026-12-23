# Pricing: Middle East

Price lists in this file: `middle-east` Middle East (USD), `sar` Saudi Arabia (SAR), `aed` UAE (AED).
Edit a number here, save, and push this one file: the calculators and the plan comparison
read it on their next load. Column meanings, add-on rules, policies and the open questions
that apply to every region are in all-regions.md. Formats: thousands commas are fine,
'-' means not sold, 'none' means no limit, `␠` in the symbol column is a trailing space.

## Price lists

| id | group | name | calculator label | plan currency | symbol | message currency | rate card | default country | model | quarterly launched |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| middle-east | me | Middle East (USD) | Middle East | USD | $ | USD | M | AE | non-MAC | yes |
| sar | me | Saudi Arabia (SAR) | Saudi Arabia (SAR) | SAR | SAR␠ | USD | M | SA | non-MAC | yes |
| aed | me | UAE (AED) | UAE (AED) | AED | AED␠ | USD | M | AE | non-MAC | yes |

## Plan prices (per month, plan currency)

| id | plan | monthly | quarterly | annual | users | extra user | triggers incl. | AI credits incl. | broadcast cap | WhatsApp numbers | sold |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| middle-east | Growth | 69 | 64 | 59 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| middle-east | Pro | 149 | 135 | 119 | 5 | 39 | 2,000 | 5,000 | none | 1 | yes |
| middle-east | Business | 349 | 315 | 279 | 5 | 89 | 5,000 | 20,000 | none | none | yes |
| sar | Growth | 285 | 260 | 230 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| sar | Pro | 615 | 560 | 490 | 5 | 140 | 2,000 | 5,000 | none | 1 | yes |
| sar | Business | 1,440 | 1,300 | 1,150 | 5 | 330 | 5,000 | 20,000 | none | none | yes |
| aed | Growth | 279 | 249 | 229 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| aed | Pro | 599 | 539 | 479 | 5 | 149 | 2,000 | 5,000 | none | 1 | yes |
| aed | Business | 1,399 | 1,259 | 1,129 | 5 | 329 | 5,000 | 20,000 | none | none | yes |

## Other fees

| id | extra number | per-user pack | free service msgs | pay-as-you-go |
| --- | --- | --- | --- | --- |
| middle-east | 29 | 5 | 1,000 | - |
| sar | 110 | 5 | 1,000 | - |
| aed | 110 | 5 | 1,000 | - |

## Add-on prices (plan currency; per user, per agent or per month)

| id | opscope | masking | roundrobin | apilimit | apihigh | forms | byoa | blitz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| middle-east | 10 | 10 | 10 | 200 | 200 | 100 | 100 | 200 |
| sar | 38 | 38 | 38 | 750 | 750 | 380 | 375 | 750 |
| aed | 37 | 37 | 37 | 740 | 740 | 370 | 370 | 740 |

## Rate card add-ons (quoted by hand, not priced in the calculator)

| id | domain | wh | whp | ctwa | ipw | teams | host | onb | wh10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| middle-east | $50 | $20 | g | $100 | $149 | $200 | $1,000 | $100 | $100 |
| sar | SAR 185 | SAR 75 | g | SAR 380 | SAR 559 | SAR 750 | SAR 3,800 | SAR 375 | SAR 380 |
| aed | AED 185 | AED 75 | g | AED 370 | AED 550 | AED 740 | AED 3,700 | AED 370 | AED 370 |

## Extra automation trigger bands (non-MAC; plan currency)

| id | bands (need up to: price) |
| --- | --- |
| middle-east | 1,000: 25; 2,000: 50; 3,000: 75; 4,000: 100; 6,000: 150; 8,000: 180; 10,000: 225; 15,000: 300; 20,000: 400; 30,000: 525; 40,000: 650; 50,000: 800; 75,000: 1,050; 100,000: 1,325; 150,000: 1,750; 200,000: 2,200; 250,000: 2,625; 300,000: 3,050; 400,000: 3,750; 500,000: 4,440; 750,000: 5,825; 1,000,000: 7,200 |
| sar | 1,000: 95; 2,000: 190; 3,000: 285; 4,000: 380; 6,000: 570; 8,000: 675; 10,000: 850; 15,000: 1,200; 20,000: 1,500; 30,000: 2,000; 40,000: 2,400; 50,000: 3,000; 75,000: 4,000; 100,000: 5,000; 150,000: 6,500; 200,000: 8,300; 250,000: 9,900; 300,000: 11,500; 400,000: 14,000; 500,000: 16,700; 750,000: 21,900; 1,000,000: 27,000 |
| aed | 1,000: 90; 2,000: 180; 3,000: 270; 4,000: 360; 6,000: 540; 8,000: 660; 10,000: 825; 15,000: 1,100; 20,000: 1,470; 30,000: 1,930; 40,000: 2,390; 50,000: 2,950; 75,000: 3,900; 100,000: 4,900; 150,000: 6,500; 200,000: 8,100; 250,000: 9,700; 300,000: 11,200; 400,000: 13,800; 500,000: 16,300; 750,000: 21,400; 1,000,000: 26,500 |

## Extra Wati AI credit bands (non-MAC; plan currency)

| id | step | up to | price per step | above the top band |
| --- | --- | --- | --- | --- |
| middle-east | 2,000 | 100,000 | 25 | 1,275 |
| sar | 2,000 | 100,000 | 95 | 5,000 |
| aed | 2,000 | 100,000 | 90 | 4,700 |

## Rate cards

| id | effective | label | file | url | folder |
| --- | --- | --- | --- | --- | --- |
| middle-east | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-M.pdf | https://drive.google.com/file/d/1pK567rsmuya2N2BTL5LQ-iRqci8X92YB/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |
| middle-east | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-M.pdf | https://drive.google.com/file/d/19d3yz00K8sbecG599PcTO1PzYhnUruJr/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |
| sar | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-M.pdf | https://drive.google.com/file/d/1pK567rsmuya2N2BTL5LQ-iRqci8X92YB/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |
| sar | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-M.pdf | https://drive.google.com/file/d/19d3yz00K8sbecG599PcTO1PzYhnUruJr/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |
| aed | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-M.pdf | https://drive.google.com/file/d/1pK567rsmuya2N2BTL5LQ-iRqci8X92YB/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |
| aed | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-M.pdf | https://drive.google.com/file/d/19d3yz00K8sbecG599PcTO1PzYhnUruJr/view | https://drive.google.com/drive/folders/1Cw8QdxUA9O2q87ZQyW_Rq9PbccnqbiUl |

## Pending confirmation (shown with a "?" in the page until answered)

One row per value billing still has to confirm; the page shows it with a "?". Field names
and the rule for answered questions are in all-regions.md.

| id | field | Q | note |
| --- | --- | --- | --- |
