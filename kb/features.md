# Wati plan features KB

Feature rows for the plan comparison, the same in every region (region-only rows live in regions.md).
Edit a cell, save, push this one file: the page reads it on its next load. Cell codes: y = included, n = not available, a = add-on,
a:<detail> = add-on with a detail, y:<detail> = included with a detail, CH:<channels> = channel icons
(wa rcs sms ig fb tt), <value> ;; <detail> = a value with a detail line under it, anything else is shown as
written. In a cell, {price:<add-on>} is that add-on's price
in the price list's currency ({pack} = users per pack). Put the price phrase in [ ] so it reads "price on
request" where a list has no price. Add-ons: number social domain opscope masking roundrobin blitz ctwa byoa
wh10 ipw host onb forms apihigh apilimit teams build.
Show current plans and prices only: no "for new customers" or "since <date>" wording.
Tags: new, roll (rolling out), beta, soon, check (sources disagree), region (region only). Two tags on one
row: separate them with a space, e.g. "new roll".
Search words help the Ask box and the page search find a row by other names.

## channels | Channels
> Which messaging channels each plan can connect.

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Channels included | CH:wa rcs ig fb tt | CH:wa rcs ig fb tt | CH:wa rcs sms ig fb tt | WhatsApp, RCS, Instagram, Messenger and TikTok on every plan. SMS is Business only. Connecting several Instagram, Messenger or TikTok accounts is a separate row below. |  | connected channels all channels |
| WhatsApp Business API (official) | y | y | y |  |  |  |
| Coexistence (WhatsApp Business app and API on the same number) | y | y | y | Sign up through coexistence with the WhatsApp Business app, no Facebook profile needed (Nov 2026). |  | coex coexistance |
| Multiple WhatsApp numbers | n | n | a:[{price:number} per number a month] | Number scoping lets admins limit which numbers each user sees. |  |  |
| Instagram DMs and comments | y | y | y |  |  |  |
| Facebook Messenger DMs and comments | y | y | y |  |  |  |
| TikTok DMs and comments | y | y | y | TikTok Inbox (Jun 2026), comments in Team Inbox and comment automation (Dec 2026). |  |  |
| Multiple Instagram, Messenger and TikTok accounts | n | a:[{price:social} a month], up to 10 each | y:up to 10 each | Pro: the Multiple Social Channel Accounts add-on, self-serve. Business: included, no add-on needed. | new | multiple social channel accounts |
| RCS | y | y | y | One-time setup fee, then per-message rates. The page fills the fee for each region from kb/rcs.md. | beta | rich communication services |
| SMS | n | n | y | Through the Twilio for SMS integration. |  |  |
| Web chat widget with Team Inbox | y | y | y | WebChat phase 2: full Team Inbox channel, lead qualification form, permanent history (Sep 2026). |  |  |
| WhatsApp Calling | y | y | y | Calling on web and the Wati mobile app (iOS and Android). |  |  |
| WhatsApp Groups | n | n | y | Number must be OBA verified. Up to 7 contacts a group. Groups API included. |  |  |
| Your chat recap (summary of imported chats after connecting with Coexistence) | y | y | y | A one-time summary in Team Inbox of up to 6 months of imported chats: customers who never heard back, follow-ups, first reply time and top topics, each with a button to act. For owners and admins who connect with Coexistence and share chat history. Rolling out to 20% of new Coexistence sign-ups; Shopify sign-ups are not included yet. "See all topics" is on trial, Pro and Business. | new roll | coex chat history recap insights |
| WhatsApp usernames (BSUID) support | y | y | y |  |  |  |

## setup | WhatsApp and account setup

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Blue tick verification assistance | y | y | y |  |  |  |
| Meta business verification assistance | y | y | y |  |  |  |
| Custom domain | a:[{price:domain} one time] | a:[{price:domain} one time] | y |  |  |  |
| Google SSO and OTP sign-in | y | y | y | Log in with Google or an email code, no Client ID needed. |  | login without tenant id client id |
| Account switcher (move between Wati accounts without logging in again) | y | y | y | Profile icon, then Switch. Shows every account linked to your email; search by WhatsApp name, number or Client ID. Log in with an email code or Google to see them all. One account at a time per browser, and an account with 2FA may ask for a code. Works on desktop and mobile web; not in the mobile app yet. Each account keeps its own number, inbox and subscription, so it does not replace multiple numbers on Business. | new | switch accounts multi-account switching tenants |

## inbox | Team Inbox and operators

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Shared Team Inbox | y | y | y |  |  |  |
| Assign chats to operators or bots | y | y | y |  |  |  |
| Quick replies | y | y | y |  |  |  |
| Mobile app inbox | y | y | y |  |  |  |
| Tags, filters and chat export | y | y | y |  |  |  |
| Trigger chatbots from the inbox | y | y | y |  |  |  |
| AI translations | y | y | y |  | beta |  |
| Typing indicator | y | y | y |  |  |  |
| Operator handover summary | y | y | y | AI summary of the chat when it is handed to a human. Uses Wati AI credits. |  |  |
| Message routing | Manual assignment only | Team or operator routing | Round-robin routing |  |  |  |
| Round-robin chat assignment | n | a:[{price:roundrobin} per user a month], packs of {pack} | y | With Away mode, chats skip operators who are away (Sep 2026). |  |  |
| Phone number masking | n | a:[{price:masking} per user a month], packs of {pack} | y |  |  |  |
| Operator chat visibility (operator privacy) | n | a:[{price:opscope} per user a month], packs of {pack} | y | Operators see only chats assigned to them. Sold together with operator scope. |  | operator scoping visibility privacy |
| Operator scope | n | a:[{price:opscope} per user a month], packs of {pack} | y |  |  | operator scoping |
| Operator name in messages | n | y | y |  |  |  |
| Lead stages | n | y | y |  |  |  |
| Contact owner and contact owner routing (chats and calls) | n | y | y |  |  |  |
| Private notes | n | y | y |  |  |  |
| Bulk chat assignment | n | y | y |  |  |  |
| Number scoping (limit users to specific WhatsApp numbers) | n | n | y | For accounts with multiple WhatsApp numbers. |  |  |
| Operator-based contact visibility on CSV import | n | n | y | Assign imported contacts to teams; operators see only their teams' contacts. Multiple-number accounts. | new |  |
| Teams (team management) | n | 10 ;; 500 for [{price:teams} a month] | 20 ;; 500 for [{price:teams} a month] | The Teams power user add-on raises this to 500 on Pro and Business. |  |  |

## contacts | Contacts and segments

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Import and export contacts | y | y | y |  |  |  |
| Custom contact attributes | 50 | 100 | 500 | The most custom attributes an account can create. Can be raised on request. After a downgrade, attributes above the new limit stay; only new ones are blocked. |  | attribute limit how many attributes |
| Typed contact attributes (number, date, and so on) | y | y | y |  |  |  |
| Custom segments | n | y | y | Active (auto-updating) or static segments, reused in broadcasts and automations. |  |  |
| Profile signals in segment builder (campaign engagement, link clicks, calls) | n:rolling out | y | y | Already on all plans in Europe. Growth rollout to follow elsewhere. | roll |  |
| Signal-to-signal date comparison in segments | n | y | y |  |  |  |
| Merge WhatsApp and Instagram contacts | n | y | y |  | soon |  |

## automation | Automations and chatbots
> Automation quotas are shared across WhatsApp and Instagram when both are connected.

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Business hours and default actions | y | y | y |  |  |  |
| Chatbots | 2 | Unlimited | Unlimited |  |  |  |
| Keyword actions and attribute rules | 30 | Unlimited | Unlimited |  |  |  |
| Keyword routing | y | y | y |  |  |  |
| Max steps per chatbot | 200 | 200 | 200 |  |  |  |
| Chatbot webhooks and third-party connectors | n | y | y |  |  |  |
| Chatbot data enrichment | n | y | y |  |  |  |
| Chatbot workflow automations | n | y | y |  |  |  |
| Interconnected chatbots | n | y | y |  |  |  |
| Instagram and Messenger automations (comment to DM, welcome, out of office, chatbots) | y | y | y |  |  |  |
| Facebook and TikTok comment automation | y | y | y |  |  |  |
| Instagram ad comment automation | n | n | y | Also available to accounts with the ads add-on. | new |  |
| Smart Automations (AI intent matching in rules) | y | y | y | 1 Wati AI credit each time the rule runs; does not use automation triggers. | roll |  |
| Astra AI agent node and custom AI agent node in chatbots | y | y | y | Custom node needs a connected BYOA agent. |  |  |
| Smart escalation to a human | y | y | y |  |  |  |
| AI Assist node (collect details in normal conversation) | n | y | y |  |  |  |
| Customer no-response trigger with follow-up sequence | n | y | y |  |  |  |
| Run on a routine (hourly, daily, weekly rules) | n | y | y |  | roll |  |
| Run on a date and time (fixed date or contact's own date) | n | y | y | For renewals, birthdays, anniversaries and appointment reminders. Runs once, every month or every year, before or after the date. Rolling out to 15% of Pro and Business accounts first. | new roll | birthday renewal reminder anniversary schedule |
| Link campaigns to automation actions | y | y | y |  |  |  |
| Build chatbots and rules from ChatGPT or Claude via MCP | y | y | y |  |  |  |
| Automations overview in analytics | y | y | y |  | new |  |

## campaigns | Campaigns and broadcasts

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Catalog and coupon templates | y | y | y |  |  |  |
| AI template assistant | y | y | y |  | beta |  |
| Carousel templates | n | y | y |  |  |  |
| Limited-time offer templates | n | y | y |  |  | LTO |
| Broadcast scheduling | n | y | y |  |  |  |
| Retargeting on reads and replies | n | y | y |  |  |  |
| Retargeting on specific quick replies | n | y | y |  |  |  |
| Broadcast sequences | n | y | y |  |  |  |
| URL click tracking | n | y | y |  |  |  |
| Custom branded tracking links | n | y | y |  | roll |  |
| Drip campaigns (stop on reply) | y | y | y | WhatsApp only for now. |  |  |
| Smart campaign pacing | y | y | y |  |  |  |
| Auto-launch campaign when template is approved | y | y | y |  |  |  |
| Invalid contacts no longer stop a campaign | y | y | y |  |  |  |
| Re-trigger a campaign stopped for low credits | y | y | y | A campaign that ran out of credits shows Stopped · No credits with a Re-trigger button: top up, click, and it picks up where it stopped. Contacts already reached are not messaged or charged again. An Admin or Broadcast Manager clicks it, within 7 days of the send date. Live for all Business accounts; Growth and Pro are rolling out in phases. | new roll | retrigger re-trigger resend restart top up topup wallet out of credits stopped campaign no credits |
| Campaign calendar and Wati recommended campaigns | n | y | y |  |  |  |
| Campaign goals and ROI | y:read and reply goals | y:read, reply and click goals | y:read, reply and click goals | Set a read, reply or click goal for a campaign and track results against it month on month. Click goals need click tracking (Pro and Business). Rolling out to about 20% of accounts first. | new roll | campaign goal target benchmark |
| Measure campaign ROI (Shopify revenue) | n | y | y | For Shopify app users. |  |  |
| 200 messages a second (Blitz) | n | n | a:[{price:blitz} a month] |  |  |  |

## ctwa | Click to WhatsApp ads (CTWA) and ads
> Pro and Business include every ads feature. Growth can buy the CTWA add-on.

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| CTWA Team Inbox | y | y | y |  |  |  |
| Automate CTWA lead engagement | n | y | y |  |  |  |
| CTWA tag and priority inbox view | n | y | y |  |  |  |
| CTWA conversion tracking (Conversions API) | a:[{price:ctwa} a month] | y | y |  |  | CAPI |
| Zero-cost remarketing in the 72-hour window | a:[{price:ctwa} a month] | y | y |  |  |  |
| Ad clicks and conversion insights | a:[{price:ctwa} a month] | y | y |  |  |  |
| Lead attribution and conversion tracking | a:[{price:ctwa} a month] | y | y |  |  |  |
| Customer funnel and ROI insights | a:[{price:ctwa} a month] | y | y |  |  |  |
| Unified CTWA analytics | a:[{price:ctwa} a month] | y | y |  |  |  |
| Google click-to-message ads | n | y | y |  |  |  |
| Google and TikTok ads analytics view | n | y | y | After the ad account is whitelisted. |  |  |
| Multiple Meta business managers for CTWA | n | n | y |  | roll |  |
| TikTok click-to-message conversion passback | n | y | y |  |  |  |

## forms | WhatsApp flows (Forms)

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp flows (Forms) | n | 2 | 10 ;; up to 25 for [{price:forms} a month] | Input-based forms inside WhatsApp, built with WhatsApp Flows. |  | forms whatsapp flows flow |
| WhatsApp lead generation form | n | y | y |  |  |  |

## analytics | Analytics and reporting

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Export reports on demand | y | y | y |  |  |  |
| Team Inbox analytics | Basic dashboard | Full analytics | Full analytics |  |  |  |
| Campaign and broadcast analytics | n | y | y |  |  |  |
| Operator availability metrics | n | y | y |  |  |  |
| Ticket efficiency metrics | n | y | y |  |  |  |
| Broadcast quick-reply metrics | n | y | y |  |  |  |
| Scheduled Team Inbox reports | n | y | y |  |  |  |
| CTWA analytics | n | y | y |  | beta |  |
| Sales analytics | n | y | y |  |  |  |
| Chatbot analytics (overview, user journey, session logs) | y | y | y |  |  |  |
| WhatsApp calls analytics | y | y | y |  |  |  |
| Topic insights and operator insights | n | y | y | Needs CX score auto-rating switched on. |  |  |
| Inbox analytics across multiple WhatsApp numbers | n | n | y |  |  |  |

## commerce | Commerce and payments

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| WhatsApp catalog | y | y | y |  |  |  |
| Order management | y | y | y |  |  |  |
| Catalog checkout | y | y | y |  |  |  |
| Pre-built commerce automations | y | y | y |  |  |  |
| Third-party payments in checkout (Shopflo, PayTabs and others) | n | y | y |  |  |  |
| WhatsApp Pay APIs | n | n | y |  |  |  |

## shopify | Shopify
> The Shopify app is billed separately at USD 4.99 a month on every plan.

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Connect a Shopify store | y | y | y |  |  |  |
| WhatsApp catalog sync | y | y | y |  |  |  |
| Catalog checkout | y | y | y |  |  |  |
| Abandoned cart and abandoned checkout recovery (pre-built rules) | y | y | y |  |  |  |
| Shopify events as automation triggers | y | y | y |  |  |  |
| Third-party checkout apps | n | y | y |  |  |  |
| Shopify filters synced to Wati attributes (segment sync) | n | y | y |  |  |  |
| New triggers: customer created, product viewed, page viewed | n | y | y | Product and page viewed need App Embed switched on. |  |  |
| Astra for Shopify (AI commerce agent) | n | y | y | 3 Wati AI credits per successful Shopify call. |  |  |
| Shopify CDP attributes (lifetime spend, AOV, lifecycle stage) | n | y | y |  |  |  |
| Campaign ROI from Shopify revenue | n | y | y |  |  |  |

## ai | Wati AI and Astra AI agents
> Every plan includes Astra at no extra cost. Wati AI credits are one shared pool for Wati AI and Astra.

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Astra AI agents | 1 | 2 | Unlimited |  |  |  |
| Astra channels | Up to 3 channels | All channels, 1 account | All channels, multiple accounts |  |  |  |
| Astra training data | 5 MB | 25 MB | 50 MB |  |  |  |
| Lead qualification | Form based | Advanced (BANT) | Advanced (BANT) |  |  |  |
| Agent actions library | Basic (Google Sheets) | All except Salesforce | Complete |  |  |  |
| Knowledge base automation | n | y | y |  |  |  |
| Slack summaries | n | y | y |  |  |  |
| Voice AI agent and custom voices | n | n | y |  |  |  |
| Astra voice call billing (15-second pulses) | n | n | 2 credits per 15 seconds ;; 8 credits a full minute | Calls are charged for the time used, not rounded up to a full minute. After each full 15 seconds, 7 to 14 extra seconds count as one more pulse and 0 to 6 seconds are free. A 26-second call is 2 pulses, 4 credits. | new | voice credits per minute pulse call cost |
| Astra call recording and transcripts | n | n | y |  |  |  |
| Astra outbound calling API | n | n | y |  | new |  |
| Astra learns from Wati chat history | n | y | y |  | roll |  |
| One Astra agent deployed across multiple WhatsApp numbers or multiple Instagram accounts | n | Multiple Instagram accounts only (with the Multiple Social Channel Accounts add-on) | y:multiple WhatsApp numbers or multiple Instagram accounts | One channel type per agent: several WhatsApp numbers or several Instagram accounts, not both. Growth has one number and one Instagram account. Multiple WhatsApp numbers are Business only. | new | one agent many numbers multi number |
| Wati AI Ask and Agents | y | y | y |  |  |  |
| Service message cost saver agents | y | y | y |  | new |  |
| Bring your own AI agent (AI Operator, BYOA) | n | a:[{price:byoa} per agent a month] | a:[{price:byoa} per agent a month] |  |  |  |

## calling | WhatsApp Calling

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Inbound and outbound WhatsApp calls (web and mobile) | y | y | y |  |  |  |
| Call routing and post-call automations | y | y | y |  |  |  |
| Contact owner routing for calls | n | y | y |  |  |  |
| Dialer list | y | y | y |  |  |  |
| Call recording, transcription and summaries | n | y | y | First 1,000 recording minutes a month free. Transcript 3 credits, summary 1 credit. |  |  |
| Call recordings vault and auto-deletion policy | y | y | y |  |  |  |
| Calling APIs and webhooks | n | n | y |  |  |  |

## integrations | Integrations

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Number of integrations | 2 | 5 | Unlimited |  |  |  |
| Google Sheets, Zapier, Shopify, WooCommerce, Zoho | y | y | y |  |  |  |
| HubSpot | n | y | y |  |  |  |
| Google Sheets plugin in chatbots | n | y | y |  |  |  |
| CRM call logging (HubSpot and Zoho) | Zoho only: call details without recording, transcript or summary | y | y | Needs the HubSpot or Zoho integration and WhatsApp Calling. HubSpot is Pro and Business. Recording, transcript and summary are Pro and Business. |  | call log hubspot zoho |
| Salesforce (incl. automatic contact sync) | n | n | y |  |  |  |
| Schedule reminders | n | n | y |  |  |  |
| Twilio for SMS | n | n | y | SMS campaigns and SMS fallback for failed WhatsApp messages, through your own Twilio account. One-way only. Twilio can't send from Indian local numbers. |  | twilio sms text message |
| MoEngage (send WhatsApp campaigns from MoEngage) | n | n | y |  | new |  |
| Pabbly Connect, Yotpo, ActiveCampaign | n | y | y |  | soon |  |
| Wati MCP server (connect ChatGPT, Claude and other assistants) | y | y | y |  |  |  |

## api | APIs and webhooks

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Contact, messaging and assign-to-operator APIs | y | y | y |  |  |  |
| Multichannel v3 APIs and MCP (WhatsApp, Instagram, Messenger, TikTok) | y | y | y |  | new |  |
| Ticket status change API | n | y | y |  |  |  |
| Start chatbot API | n | y | y |  |  |  |
| Auto retry API | n | y | y |  |  |  |
| Bulk contact attribute update API | n | n | y |  |  |  |
| Monthly API limit | 10K | 200K | 20M ;; 40M for [{price:apilimit} a month] | Business can raise the limit to 40M with an add-on. |  |  |
| API rate limit | 30 calls / 10 sec | 60 calls / 10 sec ;; 200 for [{price:apihigh} a month] | 100 calls / 10 sec ;; 200 for [{price:apihigh} a month] | The API high volume add-on gives 200 calls / 10 sec on Pro and Business. |  |  |
| Webhooks | n | 2 | 4 ;; up to 10 for [{price:wh10} a month] | Not available on Growth. Business can buy up to 10. |  |  |

## security | Access and security

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Basic roles | y | y | y |  |  |  |
| Granular roles | n | y | y |  |  |  |
| Auto-deletion of chats | n | n | y |  |  |  |
| IP whitelisting | n | a:[{price:ipw} a month] | y |  |  |  |
| Dedicated hosting | n | n | a:[{price:host} a month], annual plans |  |  |  |

## support | Support and onboarding

| Feature | Growth | Pro | Business | Note | Tag | Search words |
| --- | --- | --- | --- | --- | --- | --- |
| Help docs and WhatsApp bot support | y | y | y |  |  |  |
| Email support | 24/5 | 24/7 | 24/7 |  |  |  |
| Chat support | n | 24/7 | 24/7 |  |  |  |
| Priority support | n | n | y |  |  |  |
| Dedicated customer success manager | n | n | y |  |  |  |
| Guided onboarding | a:[{price:onb} one time], monthly plans | a:[{price:onb} one time], monthly plans | y |  |  |  |
| Custom onboarding and setup | a:from [{price:build} per build] | a:from [{price:build} per build] | a:from [{price:build} per build] |  |  |  |
| Technical account management | n | n | a |  |  |  |
