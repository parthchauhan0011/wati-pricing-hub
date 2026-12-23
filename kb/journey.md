# Customer journey KB (Journey tab, work in progress)

What a new customer gets after they subscribe, by plan, for the Journey tab. The rep shows it live on
the call after the plans and the estimate.

Source: "Wati Post-Sales Service Scope Notice_All Clients" (English, updated 30 Nov 2026). Every newly
subscribed customer receives it in their first automated email since 1 Dec 2026, so this page must say
the same thing. Anything outside it needs approval before a rep promises it. The call topics under
onboarding come from the Global Onboarding Framework (Onboarding team, Dec 2026).

How the page reads this file:
- Pro means Pro bought through a Wati sales rep (Guided onboarding). Pro bought online is Digital.
- Cells are shown as written. `-` hides that line for that plan.
- At a glance cells are `headline: detail`; the part before the first ": " is shown large.
- A cell can change with the billing cycle: `annual: text ;; else: text` (also `quarterly:` and `monthly:`).
- `{name}` and `{email}` are replaced with what the rep typed; a sentence with an empty one is dropped.
- Support hours come from the "Support and onboarding" rows in kb/features.md, not from here.
- Plan prices come from kb/pricing/<region>.md, not from here.
- Paid service prices come from the "Paid service prices" table below, in the price list's own
  currency (Chargebee item prices). A currency with no row there (SAR, AED) shows USD.

## At a glance

| item | growth | pro | business |
| --- | --- | --- | --- |
| Onboarding | Digital: guides, videos and group webinars, no 1:1 calls | Guided: 2 calls with an onboarding specialist, 30 min each | Strategic: 4 calls with a dedicated specialist, 1 hour each |
| Customer success | Scaled: group tutorial calls and feature updates | Scaled: group tutorial calls and feature updates | 1:1 CSM: a Success Plan, regular calls and reviews |
| Advisory calls | None: paid builds are available | 5 a year*: free, 30 to 45 min, advice only | 8 to 12 a year*: free, 30 to 45 min, advice only |

## Timeline

| stage | when | growth | pro | business |
| --- | --- | --- | --- | --- |
| You subscribe | Day 0 | A welcome message, your onboarding checklist and an invite to the group webinars. They go to {email}. | A welcome message, your onboarding checklist and an invite to the group webinars. They go to {email}. | A welcome message, your onboarding checklist and an invite to the group webinars. They go to {email}. Your onboarding specialist then books your kickoff call. |
| Onboarding | Days 1 to 30 | Guides by email and in-app, videos and group webinars take you through going live: number connected, first messages sent and received, templates approved and 2 campaigns sent. An automation is optional. No 1:1 calls on Growth. | Guides and group webinars, plus 2 calls with your onboarding specialist (30 min each). Call 1: connect your number, send a test message, start business verification and submit your first template. Call 2: build your first automation and first campaign with your specialist's guidance. Aim: live by day 14. | 4 calls with your onboarding specialist (1 hour each): kickoff and discovery, where you sign your Success Plan; setup and guided build of automations, AI agents, templates and integrations; role-based training for admins, agents and marketers; go-live review. Aim: live by day 30. |
| Success Plan | Days 31 to 60 | - | - | Your CSM aligns a Success Plan with you: business goals, workflows, success metrics and next steps. 2 calls a month (1 hour each) on features, setup and best practice, plus standard templates: up to 2 automation rules and 2 chatbots. |
| After onboarding | From day 31 | Weekly free tutorial group calls, monthly feature updates, and a 15-minute 1:1 call when you need one. | Weekly free tutorial group calls, monthly feature updates, and a 15-minute 1:1 call when you need one. | - |
| Reviews | From day 61 | - | - | A monthly call (30 min) and a quarterly business review (1 hour): priorities, expansion plans, adoption by other teams, feature requests and updates. |
| Renewal planning | Before renewal | - | - | annual: Your CSM checks in 90 days before your renewal. ;; else: Your CSM checks in every 180 days. |

## Who helps you

| team | when | growth | pro | business |
| --- | --- | --- | --- | --- |
| Support | Any time, from day 0 | Raise a ticket from the support widget in your Wati account or at support.wati.io, for daily questions, technical issues and Meta appeals. | Raise a ticket from the support widget in your Wati account or at support.wati.io, for daily questions, technical issues and Meta appeals. | Raise a ticket from the support widget in your Wati account or at support.wati.io, for daily questions, technical issues and Meta appeals. |
| Onboarding team | Days 1 to 30 | Guides, videos and group webinars. | An onboarding specialist for your 2 calls, with help between calls. | A dedicated onboarding specialist from kickoff to go-live. |
| Customer success | After onboarding | Scaled: group tutorial calls, feature updates and check-ins by email or WhatsApp. | Scaled: group tutorial calls, feature updates and check-ins by email or WhatsApp. | Your 1:1 CSM, by email: Success Plan, regular calls, reviews and renewal planning. |
| Technical advisory | On request | Not included. Paid builds are available. | Written solutions by email, 5 free advisory calls a year* (30 to 45 min, advice only, your team builds) and a simple proof of concept on a Wati demo account. | 8 to 12 free advisory calls a year* (30 to 45 min, advice only, your team builds), written solutions and a simple proof of concept on a Wati demo account. |

## Paid services

| key | service | what you get | unit | plans |
| --- | --- | --- | --- | --- |
| advisory | Extra advisory calls | 12 advisory calls with a solutions engineer (30 to 45 min each, advice only, your team builds). | for 12 calls | pro business |
| standard | Standard build | We build it for you, no API or webhook: a chatbot up to 50 steps, chat assignment rules, or a click-to-WhatsApp ad to chatbot to agent flow. Delivered in 1 to 2 business days. | per build | growth pro business |
| advanced | Advanced build | One outside system: a chatbot over 50 steps, a booking bot linked to your calendar, a Shopify or WooCommerce order status bot, an AI agent that takes actions or a voice AI use case. Delivered in 5 to 10 business days. | per build | growth pro business |
| custom | Strategic, migration or optimisation | 2 or more connected systems, several chatbots or AI agents, a rebuild from another provider, or improving what is live. | Custom quote | growth pro business |

## Paid service prices

One-time charges, as priced in Chargebee (Professional Services: Advisory Calls, Paid Implementation
(Standard), Paid Implementation (Advanced)), read 23 Dec 2026.

| currency | advisory | standard | advanced |
| --- | --- | --- | --- |
| USD | 300 | 200 | 500 |
| INR | 19,999 | 18,810 | 47,025 |
| GBP | 224 | 151.23 | 378.07 |
| EUR | 268 | 181.06 | 452.64 |
| SGD | 384 | 257.50 | 643.74 |
| MYR | 1,222 | 817 | 2,042.50 |
| IDR | 5,445,600 | 3,647,400 | 9,118,500 |
| HKD | 2,353 | 1,568.88 | 3,922.20 |
| BRL | 1,675 | 1,110 | 2,775 |
| MXN | 5,577 | 3,722 | 9,305 |
| COP | 984,479 | 655,400 | 1,638,500 |

## Footnotes

- *Eligibility and the number of calls depend on your plan, region and total subscription with Wati. Your CSM confirms what you have. Unused calls expire at the end of your subscription term.
- Onboarding and customer success teams guide and advise; your team does the setup. Every paid build includes 5 business days for your testing, go-live and 5 days of aftercare.
- Post-sales teams work Monday to Friday in business hours. Support tickets are open any time.

## Internal notes

| when | note |
| --- | --- |
| always | Source: Post-Sales Service Scope Notice (30 Nov 2026), sent to every new subscriber since 1 Dec 2026. Promise nothing outside it without approval; the onboarding handoff comes back if you do. |
| plan=pro | Shown as Pro bought through a sales rep (Guided). Pro bought online is Digital: no specialist calls, one 15-min call for number connection issues and Open House group calls. |
| plan=pro&cycle=annual | The Onboarding Framework puts Pro annual (and paid onboarding) in Strategic, but the customer notice does not. Confirm with Onboarding before promising Strategic onboarding on Pro annual. |
| plan=business | 1:1 CSM is the default on Business. Larger accounts on other plans can also get a 1:1 CSM; Customer Success decides. |
| group=not:latam,sea,europe | The onboarding tiers started on 1 Dec 2026 in Brazil, LATAM, Iberia and SEA. Other regions keep the current onboarding structure for now: confirm with Onboarding for this region. |
| always | Paid service prices are Chargebee's one-time charges in the price list's currency. Standard build in USD: the notice and every local price equal USD 200, but Chargebee's USD price reads USD 300 (asked as Q21 in the pricing questions sheet). |
| list=sar,aed | Chargebee has no SAR or AED price for paid services, so they show in USD. |
