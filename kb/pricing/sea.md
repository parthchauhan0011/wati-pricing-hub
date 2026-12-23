# Pricing: SEA

Price lists in this file: `singapore` Singapore (SGD), `malaysia` Malaysia (MYR), `indonesia` Indonesia (IDR).
Edit a number here, save, and push this one file: the calculators and the plan comparison
read it on their next load. Column meanings, add-on rules, policies and the open questions
that apply to every region are in all-regions.md. Formats: thousands commas are fine,
'-' means not sold, 'none' means no limit, `␠` in the symbol column is a trailing space.

## Price lists

| id | group | name | calculator label | plan currency | symbol | message currency | rate card | default country | model | quarterly launched |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| singapore | sea | Singapore | Singapore | SGD | S$ | USD | G | SG | non-MAC | yes |
| malaysia | sea | Malaysia | Malaysia | MYR | RM | USD | G | MY | non-MAC | yes |
| indonesia | sea | Indonesia | Indonesia | IDR | Rp␠ | USD | G | ID | non-MAC | yes |

## Plan prices (per month, plan currency)

| id | plan | monthly | quarterly | annual | users | extra user | triggers incl. | AI credits incl. | broadcast cap | WhatsApp numbers | sold |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| singapore | Growth | 159 | 145 | 119 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| singapore | Pro | 429 | 389 | 329 | 5 | 35 | 2,000 | 5,000 | none | 1 | yes |
| singapore | Business | 1,299 | 1,169 | 1,299 | 5 | 89 | 5,000 | 20,000 | none | none | yes |
| malaysia | Growth | 399 | 359 | 299 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| malaysia | Pro | 1,099 | 989 | 799 | 5 | 140 | 2,000 | 5,000 | none | 1 | yes |
| malaysia | Business | 3,599 | 3,239 | 3,599 | 5 | 370 | 5,000 | 20,000 | none | none | yes |
| indonesia | Growth | 930,000 | 837,000 | 740,000 | 3 | - | 1,000 | 2,000 | 15,000 | 1 | yes |
| indonesia | Pro | 1,875,000 | 1,687,500 | 1,500,000 | 5 | 460,000 | 2,000 | 5,000 | none | 1 | yes |
| indonesia | Business | 4,750,000 | 4,275,000 | 3,800,000 | 5 | 1,120,000 | 5,000 | 20,000 | none | none | yes |

## Other fees

| id | extra number | per-user pack | free service msgs | pay-as-you-go |
| --- | --- | --- | --- | --- |
| singapore | 39 | 5 | 1,000 | - |
| malaysia | 119 | 5 | 1,000 | - |
| indonesia | 540,000 | 5 | 1,000 | - |

## Add-on prices (plan currency; per user, per agent or per month)

| id | opscope | masking | roundrobin | apilimit | apihigh | forms | byoa | blitz |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| singapore | 15 | 15 | 15 | 269 | 269 | 129 | 129 | 269 |
| malaysia | 40 | 40 | 40 | 800 | 800 | 400 | 399 | 800 |
| indonesia | 180,000 | 180,000 | 180,000 | 3,600,000 | 3,600,000 | 1,800,000 | 1,800,000 | 3,600,000 |

## Rate card add-ons (quoted by hand, not priced in the calculator)

| id | domain | wh | whp | ctwa | ipw | teams | host | onb | wh10 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| singapore | S$69 | S$29 | gp | S$139 | S$225 | S$139 | S$1,389 | S$500 | S$129 |
| malaysia | RM200 | RM80 | gp | RM400 | RM600 | RM400 | RM4,000 | RM1,600 | RM400 |
| indonesia | Rp 900,000 | Rp 360,000 | gp | Rp 1,800,000 | - | Rp 3,600,000 | Rp 18,000,000 | Rp 1,800,000 | Rp 1,800,000 |

## Extra automation trigger bands (non-MAC; plan currency)

| id | bands (need up to: price) |
| --- | --- |
| singapore | 1,000: 35; 2,000: 70; 3,000: 105; 4,000: 140; 6,000: 210; 8,000: 250; 10,000: 325; 15,000: 420; 20,000: 560; 30,000: 725; 40,000: 925; 50,000: 1,120; 75,000: 1,500; 100,000: 1,850; 150,000: 2,500; 200,000: 3,100; 250,000: 3,700; 300,000: 4,300; 400,000: 5,250; 500,000: 6,250; 750,000: 8,150; 1,000,000: 10,000 |
| malaysia | 1,000: 100; 2,000: 200; 3,000: 300; 4,000: 400; 6,000: 600; 8,000: 720; 10,000: 900; 15,000: 1,200; 20,000: 1,600; 30,000: 2,100; 40,000: 2,600; 50,000: 3,200; 75,000: 4,200; 100,000: 5,500; 150,000: 7,000; 200,000: 8,800; 250,000: 10,500; 300,000: 12,500; 400,000: 15,000; 500,000: 17,750; 750,000: 23,500; 1,000,000: 29,000 |
| indonesia | 1,000: 450,000; 2,000: 900,000; 3,000: 1,350,000; 4,000: 1,800,000; 6,000: 2,700,000; 8,000: 3,240,000; 10,000: 4,050,000; 15,000: 5,400,000; 20,000: 7,200,000; 30,000: 9,450,000; 40,000: 11,700,000; 50,000: 14,400,000; 75,000: 18,900,000; 100,000: 23,850,000; 150,000: 31,500,000; 200,000: 39,600,000; 250,000: 47,250,000; 300,000: 54,900,000; 400,000: 67,500,000; 500,000: 79,920,000; 750,000: 104,850,000; 1,000,000: 129,600,000 |

## Extra Wati AI credit bands (non-MAC; plan currency)

| id | step | up to | price per step | above the top band |
| --- | --- | --- | --- | --- |
| singapore | 2,000 | 100,000 | 35 | 1,785 |
| malaysia | 2,000 | 100,000 | 100 | 5,100 |
| indonesia | 2,000 | 100,000 | 360,000 | 18,360,000 |

## Rate cards

| id | effective | label | file | url | folder |
| --- | --- | --- | --- | --- | --- |
| singapore | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-G.pdf | https://drive.google.com/file/d/1k-YrSBZROZI51SM4ncLyYWtppkBQgcl1/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |
| singapore | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-G.pdf | https://drive.google.com/file/d/1DnPr1dcc8ilAQQ4ffgs9FFjmU63rItz0/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |
| malaysia | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-G.pdf | https://drive.google.com/file/d/1k-YrSBZROZI51SM4ncLyYWtppkBQgcl1/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |
| malaysia | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-G.pdf | https://drive.google.com/file/d/1DnPr1dcc8ilAQQ4ffgs9FFjmU63rItz0/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |
| indonesia | 1 October 2026 | Growth & Pro | Wati-Pricing-Rate-Card-Growth-Plan-Pro-Plan-USD-G.pdf | https://drive.google.com/file/d/1k-YrSBZROZI51SM4ncLyYWtppkBQgcl1/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |
| indonesia | 1 October 2026 | Business | Wati-Pricing-Rate-Card-Business-Plan-USD-G.pdf | https://drive.google.com/file/d/1DnPr1dcc8ilAQQ4ffgs9FFjmU63rItz0/view | https://drive.google.com/drive/folders/16NOulCBtjAxQFGSWNwwfRqZWdEc3hLBi |

## Pending confirmation (shown with a "?" in the page until answered)

One row per value billing still has to confirm; the page shows it with a "?". Field names
and the rule for answered questions are in all-regions.md.

| id | field | Q | note |
| --- | --- | --- | --- |
| singapore | plan.business.q | 1 | Sheet S$1,169; Chargebee has S$1,169 and S$1,299 quarterly prices; James asked for S$1,299. |
| malaysia | plan.business.q | 2 | Sheet and Chargebee RM3,239; James asked for RM3,599. |
| singapore | plan.business.a | 3 | Annual equals monthly (no annual discount). |
| malaysia | plan.business.a | 3 | Annual equals monthly (no annual discount). |
| malaysia | addon.forms | 10 | Sheet price, no Chargebee price. |
| indonesia | addon.forms | 10 | Sheet price, no Chargebee price. |
