# Region notes for the plan comparison

One section per region tab, in the order the hub's region row shows them. "label" is the tab's
name in the hub; its price lists are the rows of kb/pricing/<tab>.md "Price lists" with that group.
"Extra" tables add region-only rows to a feature group.

## india
- label: India
- meta: India · billed in INR
- badges: Non-MAC bundle (Wati + Astra) (main) ;; INR

Notes:
* The ₹999 pay-as-you-go plan was removed for India in Oct 2026.

Extra rows in commerce:

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp Pay checkout in catalog (Razorpay and PayU) | n | y | y |  | region |  |

## latam
- label: LATAM
- meta: Latin America · USD, with BRL, MXN and COP pricing
- badges: MAC bundle for new customers (main) ;; USD · BRL · MXN · COP

Notes:
* New customers are on MAC plans: Brazil since 16 Jun 2026, rest of LATAM since 1 Jul 2026. Older customers stay non-MAC and got Astra free from 2 Nov 2026.
* Business includes 10 users on MAC plans.
* Automation triggers and AI credits come with the active contacts (5x on Growth, 10x on Pro and Business) and are not sold separately.
* The old non-MAC calculator links now serve the MAC build.

## gcr
- label: GCR
- meta: Hong Kong and Macau (HKD) · mainland China (USD)
- badges: Non-MAC bundle (Wati + Astra) (main) ;; HKD · USD

Notes:
* Mainland China sells Pro and Business only, with no quarterly billing.
* Messages are charged in USD on the GCR rate card.

## sea
- label: SEA
- meta: Singapore (SGD) · Malaysia (MYR) · Indonesia (IDR)
- badges: Non-MAC bundle (Wati + Astra) (main) ;; SGD · MYR · IDR

Notes:
* Messages are charged in USD on the GCR rate card, whatever the plan currency.
* Indonesia moved to local IDR pricing on 30 Oct 2026.
* Business prices are not shown on the website or by the AI sales agent: Business goes to a person on the sales team (23 Dec 2026). Quarterly stays on the public pricing page.

## me
- label: Middle East
- meta: Middle East · USD, with SAR and AED for Saudi and UAE customers
- badges: Non-MAC bundle (Wati + Astra) (main) ;; USD · SAR · AED

Notes:
* Customers in Saudi Arabia and the UAE see plans and add-ons in SAR and AED. Messages are billed from the USD wallet on the Middle East rate card.
* Messages are still billed in USD from the wallet on the Middle East rate card.
* Lebanon and Syria moved to ROW East on 10 Dec 2026.
* Business annual pricing is now published on the website (23 Dec 2026).

## europe
- label: Europe & UK
- meta: Europe (EUR) · United Kingdom (GBP)
- badges: Non-MAC bundle (Wati + Astra) (main) ;; EUR · GBP
- over: {"Profile signals in segment builder (campaign engagement, link clicks, calls)": ["y", "y", "y", {"note": "Available on all plans in Europe."}]}

Notes:
* Messages are charged in USD on the West rate card.

## west
- label: USD West
- meta: United States, Canada, Australia, Norway, Iceland, South Africa · USD
- badges: Non-MAC bundle (Wati + Astra) (main) ;; USD

Notes:
* Messages are charged on the West rate card.

## row
- label: ROW East
- meta: Every country not covered by another region · USD
- badges: Non-MAC bundle (Wati + Astra) (main) ;; USD

Notes:
* Plan prices went up about 20% on 1 Dec 2026 (add-on prices unchanged).
* Business annual pricing is now published on the website (23 Dec 2026).
* Lebanon and Syria bill here since 10 Dec 2026.

## Price list notes

Shown under a price list's name.

| Price list | Note |
| --- | --- |
| sar | Plan and add-ons billed in SAR; messages from the USD wallet on the Middle East rate card. |
| aed | Plan and add-ons billed in AED; messages from the USD wallet on the Middle East rate card. |
| china | Growth is not sold in mainland China. Quarterly billing is not launched here. |
| latam | Covers every LATAM country except Brazil, Mexico and Colombia, which have local pricing. |
