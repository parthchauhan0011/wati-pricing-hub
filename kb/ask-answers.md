# Ask box: curated answers

Each answer: the ways people ask it, extra search words, the answer, help links, and the feature
rows to show beside it (names exactly as in features.md). Optional: region tab, add-on name.

## messages
- ask: are messages included in the subscription
- ask: conversational messages included in the plan
- ask: marketing messages included in subscription
- ask: does the plan include messages
- ask: free messages in plan
- words: messages included subscription conversational conversation wallet charged separately
- answer: No. The plan price covers the platform (users, automations, AI credits and features). WhatsApp messages are charged separately from a prepaid wallet, per message, at the region's rate card: by category (marketing, utility, authentication, service) and by the recipient's country. Inbound messages and conversations from Click-to-WhatsApp ads are free, and so are the first 1,000 service messages a month.
- link: [Service messages and click-to-WhatsApp ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Marketing ;; Utility ;; Service (after the free 1,000)

## shopify
- ask: shopify any additional cost
- ask: is shopify integration free
- ask: shopify price
- ask: shopify app cost
- ask: shopify features per plan
- words: shopify store ecommerce app cost
- answer: Yes. The Shopify app is billed separately at USD 4.99 a month on every plan. Catalog sync, checkout, abandoned cart recovery and Shopify triggers work on every plan. Segment sync, the newer triggers, Astra for Shopify, CDP attributes and campaign ROI need Pro or Business.
- link: [Integrating Shopify](https://support.wati.io/en/collections/15693016-integrating-shopify)
- rows: Shopify app ;; Astra for Shopify (AI commerce agent) ;; Shopify CDP attributes (lifetime spend, AOV, lifecycle stage)

## googleads
- ask: google ads
- ask: what plan is google ad integration available on
- ask: google click to message ads
- ask: tiktok ads analytics
- words: google tiktok ads ad click message whitelisting whitelisted
- answer: Google click-to-message ads and the Google and TikTok ads analytics view are on Pro and Business. The analytics view appears once the ad account is whitelisted; whitelisting is requested through the Ads team. Meta Click-to-WhatsApp ads work on every plan; Growth buys the CTWA add-on for conversion tracking.
- link: [Click-to-WhatsApp and ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Google click-to-message ads ;; Google and TikTok ads analytics view

## retry
- ask: can growth do auto retry campaigns
- ask: retry failed campaign
- ask: auto retry failed messages
- ask: campaign retry
- ask: retry failed broadcast
- words: retry auto failed failure campaign broadcast pacing 131049
- answer: Campaigns paused by Meta's template pacing can be retried for only the failed contacts, with a new template or an AI-fixed one: that's Smart Campaign Pacing, on every plan. Separately, messages that fail with Meta error 131049 ("Meta chose not to deliver") are auto-retried every 24 hours for up to 7 days from the dashboard. A campaign that stops because the wallet ran out of credits can be re-triggered after a top-up, within 7 days. The API version (Auto retry API) is Pro and Business; the update doesn't state the plan for the dashboard version, so confirm before promising it on Growth.
- link: [Manage and retry paused campaigns](https://support.wati.io/en/articles/14119866-how-to-manage-and-retry-campaigns-paused-due-to-template-pacing)
- link: [Auto retry API](https://docs.wati.io/reference/enable-auto-retry)
- rows: Smart campaign pacing ;; Auto retry API ;; Re-trigger a campaign stopped for low credits

## triggers
- ask: how do automation triggers work
- ask: what counts as an automation trigger
- ask: do triggers reset
- ask: pro quarterly automation triggers 2k every month or 6k
- ask: automation sessions limit
- words: trigger triggers automation session sessions count counts reset quarterly runs quota
- answer: Each time an automation fires it counts as one trigger: a keyword that starts a chatbot is one, a keyword reply plus a separately triggered chatbot is two. Chatbots an operator starts from the Team Inbox, and templates or chatbots started through the API, don't count. The allowance (1,000 / 2,000 / 5,000 a month) resets on the billing date and doesn't carry over. When it runs out, automations stop until you buy more, upgrade or the cycle resets; email alerts go out at 80%, 90% and 100%. For quarterly plans, confirm with billing whether the allowance resets monthly.
- link: [Automation triggers and their cost](https://support.wati.io/en/articles/11462996-understanding-automation-triggers-and-their-cost)
- rows: Automation triggers a month

## credits
- ask: how do ai credits work
- ask: do ai credits carry over
- ask: how are ai credits consumed
- ask: ai credits for calls
- ask: how much credit does a transcript use
- words: ai credit credits copilot astra pool consume consumed usage expire transcript summary voice
- answer: Wati AI credits are one pool for Wati AI and Astra: 2,000 / 5,000 / 20,000 a month on Growth / Pro / Business (on LATAM MAC plans, 5x or 10x the active contacts). They expire on the billing date and the allowance renews; top-ups start at 2,000 credits. Known costs: a Smart Automation rule uses 1 credit when it runs, a call transcript 3 credits plus 1 for a summary, an Astra voice call 2 credits per 15 seconds (8 a full minute), and Astra for Shopify 3 credits per successful Shopify call.
- link: [Wati and Astra bundle plans and AI credits](https://support.wati.io/en/articles/17565154-understanding-wati-and-astra-bundle-plans-and-ai-credits)
- rows: Wati AI credits a month

## mac
- ask: what is mac
- ask: what counts as an active contact
- ask: mac add on 250 for 20
- ask: monthly active contacts
- ask: mac packs enterprise
- words: mac active contact contacts monthly pack packs 250 fup latam brazil mexico colombia
- tab: latam
- answer: MAC plans (new LATAM, Brazil, Mexico and Colombia customers) are sized by monthly active contacts: any contact you send a free-form message to or who messages you. Broadcast-only contacts don't count, and the count resets on the billing date. Growth includes 500 and can't top up; Pro includes 1,000 and tops up in packs of 250 to 2,500; Business includes 2,500 with no ceiling (the support article still says 5,000). Automation triggers and AI credits come with the contacts: 5x on Growth, 10x on Pro and Business.
- link: [Wati MAC bundle plans](https://support.wati.io/es/articles/15165857-entender-los-planes-de-paquetes-mac-de-wati)
- rows: Monthly active contacts (MAC) included ;; Extra MACs

## service
- ask: are service messages free
- ask: service messages free in ctwa window
- ask: 72 hour ctwa window
- ask: are inbound messages charged
- ask: free messages
- words: service free inbound 72 hour window ctwa conversation charged charge entry point
- answer: Inbound messages are free. The first 1,000 service messages a month are free, then charged at the region's service rate. Conversations that start from a Click-to-WhatsApp ad are free.
- link: [Service messages and click-to-WhatsApp ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Service (after the free 1,000)

## groups
- ask: whatsapp groups
- ask: how many people in a group
- ask: maximum number of groups
- ask: group api on pro
- ask: when will group api launch on pro
- words: group groups participant participants members invite oba api
- answer: WhatsApp Groups are Business only. The number must be Official Business Account (OBA) verified. Each group can have up to 7 contacts, groups can be managed across multiple numbers, and group chats land in the Team Inbox. There is also a Groups API to create, manage and delete groups. Customers on other plans need to upgrade to Business.
- link: [Create and manage WhatsApp groups](https://support.wati.io/en/articles/15957723-how-to-create-and-manage-whatsapp-groups)
- link: [WhatsApp Groups API](https://support.wati.io/en/articles/16390325-whatsapp-groups-api-create-manage-and-delete-groups)
- rows: WhatsApp Groups

## coex
- ask: can we use coexistence
- ask: coexistence on all plans
- ask: connect whatsapp business app via coex
- ask: keep using whatsapp business app and api
- ask: coex without facebook profile
- words: coex coexistence coexistance business app keep history sync
- answer: Coexistence (the WhatsApp Business app and the API on the same number) is available on Growth, Pro and Business. Customers can complete sign-up through Coexistence from the WhatsApp Business app without a Facebook profile.
- link: [Connect via WhatsApp Coexistence](https://support.wati.io/en/articles/11822421-how-to-connect-your-whatsapp-number-to-wati-via-whatsapp-coexistence-coex)
- rows: Coexistence (WhatsApp Business app and API on the same number)

## mwa
- ask: multiple whatsapp numbers
- ask: how many numbers on business
- ask: assign one number to one user
- ask: restrict user to a number
- ask: templates on additional numbers
- words: multiple numbers number mwa additional extra scoping restrict assign
- addon: Extra WhatsApp number
- answer: Multiple WhatsApp numbers are a Business add-on, charged per extra number a month. With Number scoping, admins choose which numbers each user can see. Contact visibility can also be scoped to numbers and teams on CSV import.
- link: [Multiple numbers in one account](https://support.wati.io/en/articles/11561205-manage-multiple-whatsapp-numbers-in-a-single-wati-account)
- link: [User access with multiple numbers](https://support.wati.io/en/articles/13867076-how-to-manage-user-access-with-multiple-whatsapp-numbers-connected-in-wati)
- rows: Multiple WhatsApp numbers ;; Number scoping (limit users to specific WhatsApp numbers)

## social
- ask: multiple instagram accounts
- ask: how many instagram accounts
- ask: multiple facebook messenger accounts
- ask: multiple tiktok accounts
- ask: multiple social channel accounts add on
- words: instagram ig facebook fb messenger tiktok accounts multiple social add on 10
- answer: Business can connect up to 10 TikTok accounts and multiple Instagram and Messenger accounts with no add-on. Pro can buy the Multiple Social Channel Accounts add-on (self-serve): up to 10 Instagram, 10 Messenger and 10 TikTok accounts. Inbox and automations work across the connected accounts.
- link: [Multiple Instagram accounts](https://support.wati.io/en/articles/15501075-how-to-connect-and-manage-multiple-instagram-accounts-in-wati)
- link: [Multiple Messenger accounts](https://support.wati.io/en/articles/16298577-how-to-connect-and-manage-multiple-facebook-messenger-accounts-in-wati)
- link: [TikTok accounts](https://support.wati.io/en/articles/15701340-how-to-connect-and-manage-tiktok-messages-dms-in-wati)
- addon: Multiple Social Channel Accounts
- rows: Multiple Instagram, Messenger and TikTok accounts

## byoa
- ask: byoa
- ask: bring your own ai agent
- ask: connect our own gpt agent
- ask: ai operator add on
- ask: is ai operator still an add on
- ask: byoa on growth
- words: byoa ai operator own agent gpt openai custom external third party
- addon: Bring your own AI agent
- answer: Bringing your own AI agent (BYOA, also called AI Operator) is an add-on on Pro and Business, billed per agent. It isn't available on Growth. Astra agents come with every plan and aren't charged this way.
- link: [Bring your own AI agent](https://support.wati.io/en/articles/12320095-how-to-use-connect-ai-agents-feature-to-connect-and-manage-your-own-ai-agents-in-wati)
- rows: Bring your own AI agent (AI Operator, BYOA)

## capi
- ask: capi on pro
- ask: conversions api pro
- ask: ctwa add on free for pro
- ask: is ctwa included in pro
- ask: ctwa add on on pro
- ask: customer cannot access capi
- ask: ctwa conversion tracking
- words: capi conversion conversions ctwa ads add on free pro tracking
- addon: CTWA add-on
- answer: The CTWA add-on (Conversions API, conversion tracking, ad insights, Google click-to-message ads and the ads analytics view) is included in Pro and Business. Growth can buy it.
- link: [Click-to-WhatsApp ads](https://support.wati.io/en/collections/13040159-ctwa-click-to-whatsapp-ads)
- rows: CTWA conversion tracking (Conversions API)

## api
- ask: api rate limit
- ask: api limits per plan
- ask: how many api calls
- ask: 200000 api calls include messages
- ask: api high volume
- words: api rate limit calls monthly quota 10k 200k 20m
- answer: Monthly API calls: 10K on Growth, 200K on Pro, 20M on Business. Rate limit: 30 / 60 / 100 calls every 10 seconds. Pro and Business can buy API high volume (200 calls every 10 seconds); Business can raise the monthly limit to 40M.
- link: [Wati APIs and their usage limits](https://support.wati.io/en/articles/11823158-understanding-wati-apis-and-their-usage-limits)
- rows: Monthly API limit ;; API rate limit

## webhooks
- ask: does growth have webhooks
- ask: how many webhooks
- ask: webhook events on pro
- ask: webhooks per plan
- words: webhook webhooks events subscription
- addon: Webhooks
- answer: Webhooks: not available on Growth, 2 on Pro, 4 on Business. Business can buy more, up to 10. Custom webhooks work on WhatsApp, Instagram, Messenger and TikTok.
- link: [Webhooks for message status](https://support.wati.io/en/articles/11463225-how-to-track-template-message-delivery-and-message-status-using-wati-webhooks)
- rows: Webhooks

## mcp
- ask: is wati mcp available on all plans
- ask: wati mcp
- ask: mcp server
- ask: build chatbots with chatgpt or claude
- words: mcp chatgpt claude assistant hermes server
- answer: The Wati MCP server is available on Growth, Pro and Business. Teams can build chatbots and rules, and manage contacts, campaigns and Instagram posts and comments, from ChatGPT, Claude or another AI assistant.
- link: [Wati MCP server](https://support.wati.io/en/articles/15899958-how-to-manage-your-wati-workspace-using-the-wati-mcp-server)
- link: [Build chatbots and rules with MCP](https://support.wati.io/en/articles/17731713-how-to-build-and-manage-chatbots-and-automation-rules-with-wati-mcp)
- rows: Wati MCP server (connect ChatGPT, Claude and other assistants)

## integrations
- ask: is zapier on growth
- ask: is zoho on growth
- ask: integrations per plan
- ask: salesforce on pro
- ask: hubspot on growth
- words: zapier zoho hubspot salesforce woocommerce google sheets integration integrations crm
- answer: Growth includes 2 integrations, Pro 5 and Business unlimited. Google Sheets, Zapier, Shopify, WooCommerce and Zoho work on every plan. HubSpot needs Pro or Business. Salesforce, Twilio for SMS, MoEngage and Schedule reminders are Business only.
- link: [Salesforce integration](https://support.wati.io/en/collections/15691894-integrating-salesforce)
- rows: Number of integrations ;; HubSpot ;; Salesforce (incl. automatic contact sync)

## limits
- ask: how many chatbots and rules
- ask: how many forms and segments
- ask: chatbot limit growth
- ask: keyword rules limit
- ask: max steps chatbot
- words: chatbot chatbots rules rule keyword forms segments limit how many steps
- answer: Growth: 2 chatbots and 30 keyword actions or rules. Pro and Business: unlimited. Every plan allows 200 steps per chatbot. WhatsApp flows (Forms): none on Growth, 2 on Pro, 10 on Business (Business can buy up to 25). Custom segments are Pro and Business only, launched with up to 10 segments an account (raised on request).
- link: [Rule-based automation](https://support.wati.io/en/articles/11463193-understanding-rule-based-automation-in-wati)
- rows: Chatbots ;; Keyword actions and attribute rules ;; WhatsApp flows (Forms) ;; Custom segments

## teams
- ask: maximum teams on business
- ask: how many teams on pro
- ask: teams and seats
- ask: team limit
- words: team teams maximum seats power user
- addon: Teams power user (500 teams)
- answer: Teams: Pro 10, Business 20 (not on Growth). The Teams power user add-on raises this to 500 on Pro and Business. Teams aren't tied to the number of users.
- rows: Teams (team management)

## flows
- ask: whatsapp flows on pro
- ask: how many flows
- ask: whatsapp flow growth
- ask: how many forms
- words: flow flows whatsapp form forms
- addon: WhatsApp flows (Forms), up to 25
- answer: WhatsApp flows (Forms): none on Growth, 2 on Pro, 10 on Business. Business can buy more, up to 25. Business accounts with multiple numbers can use Flows on every number.
- link: [WhatsApp Flows in Wati](https://support.wati.io/en/articles/11463180-how-to-create-and-use-whatsapp-flows-in-wati)
- rows: WhatsApp flows (Forms)

## segments
- ask: can growth do segments
- ask: custom contact segment
- ask: segment growth plan
- words: segment segments audience custom contact
- answer: Custom segments (active or static) are Pro and Business only. Profile signals in the segment builder are on all plans in Europe, with Growth rolling out elsewhere.
- link: [Profile signals in custom segments](https://support.wati.io/en/articles/15374013-how-to-use-profile-signals-in-custom-segments)
- rows: Custom segments ;; Profile signals in segment builder (campaign engagement, link clicks, calls)

## visibility
- ask: round robin on pro
- ask: chat visibility on pro
- ask: operator privacy pro
- ask: masking on pro
- words: round robin chat visibility privacy scope masking operator pro add on
- addon: Round-robin assignment
- answer: Round-robin, phone number masking and operator chat visibility (scope and privacy) are built into Business. Pro can buy each as an add-on, priced per user and sold in packs of users (5 in most price lists, 10 in LATAM). With packs of 5, 8 users means 2 packs, billed as 10. Growth can't.
- link: [Round-robin assignment](https://support.wati.io/en/articles/14270796-how-to-use-round-robin-assignment-for-chats-in-wati)
- link: [Chat visibility](https://support.wati.io/en/articles/11865694-how-to-restrict-operators-to-view-only-their-assigned-conversations)
- rows: Round-robin chat assignment ;; Operator chat visibility (operator privacy) ;; Phone number masking

## switch
- ask: switch between tenants without logout
- ask: same email multiple wati accounts
- ask: login without tenant id
- words: tenant tenants switch logout login sso otp account accounts email
- ask: account switcher
- ask: does account switcher replace multiple numbers
- answer: Yes, on every plan. Click the profile icon, then Switch, and pick an account; it opens in a new tab and your other Wati tabs move to it. Log in with an email code or Google to see every account linked to your email (with a password you only see accounts that use that password). One account at a time per browser, an account with 2FA may ask for a code, and it is not in the mobile app yet. It does not replace multiple numbers: each account keeps its own number, inbox, contacts and subscription. One team handling several numbers in one inbox still needs Business.
- link: [Log in without a Client ID and switch accounts](https://support.wati.io/en/articles/17780128-how-to-log-in-to-wati-without-a-client-id)
- rows: Account switcher (move between Wati accounts without logging in again) ;; Google SSO and OTP sign-in

## trial
- ask: what plan is the trial
- ask: full trial features
- ask: trial extra number
- words: trial free full ft
- answer: Full-trial users start on Business features, plus 1 extra WhatsApp number during the trial. If they buy Pro or Growth they lose Business features, and the extra number is deleted unless they buy Business with the Multiple numbers add-on.

## quarterly
- ask: is quarterly billing available
- ask: quarterly plan
- ask: quarterly price
- words: quarterly quarter billing cycle
- answer: Quarterly billing is self-serve in every region except China, at about 10% under monthly. Check the region's plan prices for the exact figures.
- internal: Quotes with a quarterly cycle or any discount go to approval in CPQ (#sales-ops-support, 19 Dec 2026).
- rows: Quarterly price (per month)

## astra
- ask: is astra included
- ask: how many astra agents
- ask: astra voice agent
- ask: standard plan astra
- ask: astra outbound calling
- ask: astra available on growth
- ask: is astra on growth plan
- words: astra agent agents voice included bundle outbound
- answer: Astra comes with every Wati plan at no extra cost: 1 agent on Growth, 2 on Pro, unlimited on Business. Voice agents, call recording and transcripts, and the outbound calling API are Business only. Pro cannot buy more than 2 agents: there is no add-on, so a customer who needs more moves to Business.
- internal: Voice is on Wati Business and Enterprise only. The 15-second billing post lists "Pro, Business": that Pro is the standalone Astra Pro plan (Astra team, 17 Dec 2026).
- internal: Pro limit of 2 agents with no add-on confirmed by Naman, 23 Dec 2026.
- link: [Wati and Astra bundle plans](https://support.wati.io/en/articles/17565154-understanding-wati-and-astra-bundle-plans-and-ai-credits)
- link: [Astra outbound calling API](https://support.wati.io/en/articles/19021273-how-to-set-up-and-use-the-astra-outbound-calling-api)
- rows: Astra AI agents ;; Voice AI agent and custom voices

## channels
- ask: how many channels on growth
- ask: growth one channel
- ask: can growth connect instagram and whatsapp
- words: channel channels growth one single restriction
- answer: Every plan connects WhatsApp, RCS, Instagram, Messenger and TikTok. SMS is Business only, through the Twilio for SMS integration. Connecting several Instagram, Messenger or TikTok accounts needs Business, or Pro with the Multiple Social Channel Accounts add-on.
- rows: Channels included ;; Multiple Instagram, Messenger and TikTok accounts

## notes
- ask: private notes
- ask: internal notes
- ask: bulk assign chats
- words: private internal note notes bulk assign assignment
- answer: Private notes and bulk chat assignment are on Pro and Business.
- link: [Private notes](https://support.wati.io/en/articles/16798275-how-to-use-private-notes-to-collaborate-with-your-team)
- link: [Bulk actions](https://support.wati.io/en/articles/16798280-how-to-perform-bulk-actions-on-multiple-conversations)
- rows: Private notes ;; Bulk chat assignment

## calling
- ask: call recording
- ask: whatsapp calling plans
- ask: outbound calls
- ask: call transcription
- words: call calls calling recording transcript transcription summary voice dialer
- answer: WhatsApp Calling works on every plan, on web and the mobile app, with call routing and post-call automations. Call recording, transcription and summaries are on Pro and Business. The first 1,000 recording minutes a month are free; transcripts use 3 AI credits and summaries 1.
- link: [Call recordings, transcripts and summaries](https://support.wati.io/en/articles/15252330-how-to-access-and-manage-call-recordings-transcripts-and-summaries-in-wati)
- link: [WhatsApp Calling](https://support.wati.io/en/collections/15896977-whatsapp-calling)
- rows: Call recording, transcription and summaries

## retrigger
- ask: campaign stopped no credits
- ask: retrigger campaign after top up
- ask: campaign ran out of credits
- ask: resend campaign after recharge
- ask: re trigger broadcast
- words: retrigger re-trigger resend restart top up topup recharge wallet credits stopped campaign broadcast
- answer: When a campaign stops because the wallet ran out of credits, it shows Stopped · No credits with a Re-trigger button. Top up (Admins and Billing Managers can do it right there), then an Admin or Broadcast Manager clicks Re-trigger and the campaign continues from where it stopped. Anyone already reached is not messaged or charged again. It works for 7 days after the send date and is not automatic. Live for all Business accounts; Growth and Pro are rolling out in phases.
- rows: Re-trigger a campaign stopped for low credits ;; Smart campaign pacing

## sar-aed
- ask: saudi pricing
- ask: uae pricing in aed
- ask: sar price list
- ask: aed calculator
- ask: dirham pricing
- ask: riyal pricing
- words: sar aed riyal riyals dirham dirhams saudi uae emirates ksa dubai local currency
- tab: me
- answer: Customers in Saudi Arabia and the UAE are billed in SAR or AED: plans and add-ons in local currency, messages from the USD wallet on the Middle East rate card. Both price lists, and their calculators, are under Middle East in this hub.
- internal: Open deals can stay on old pricing, but billing must set that up by hand (#pricing_updates_gtm, 16 Dec 2026).
- rows: Monthly price

## lebanon
- ask: lebanon pricing
- ask: which region is lebanon
- ask: syria price list
- words: lebanon syria lebanese row east middle east region
- answer: Lebanon and Syria bill as ROW East, not Middle East. Use the ROW East price list and calculator.

## sea-business
- ask: can we share business pricing in singapore
- ask: business price on website malaysia
- ask: should the ai agent quote business
- words: business pricing disclose website ai agent maya sea singapore malaysia indonesia custom
- tab: sea
- answer: In Singapore, Malaysia and Indonesia, Business plan prices are quoted by the sales team rather than shown on the website. Growth and Pro prices, including quarterly, are public.
- internal: The website and the AI sales agent don't show Business prices in SEA; Business is handed to a person on sales (Sandeep, 23 Dec 2026). AEs can still quote it from this page and the calculators.

## hub
- ask: how do i switch region
- ask: where is the calculator
- ask: show prices in another currency
- ask: how to use this page
- words: switch region country currency calculator comparison hub navigation detected location
- answer: Use the top bar to switch between Plan comparison, Calculator and Journey (the customer journey, work in progress), the region row under it to change region, and the price list chips to pick a currency inside a region (for example SAR or AED under Middle East). Your detected location only sets the starting region; you can switch at any time. In a calculator, Show prices in changes the display currency without changing what Wati bills.

## rates
- ask: which country rate applies
- ask: message rate depends on country
- ask: why is the rate different for another country
- ask: rate for messages to customers in another country
- ask: message rate per country
- words: rate rates country recipient destination where customer number per message tier cheaper international
- answer: WhatsApp charges each message by the recipient's country (the country code of the customer's number), not by where the business is. Rates move a lot between markets, so each region's rate card has a rate per country and category. Higher plans pay less per message: Business has the lowest rates. This page shows the default country; the calculator reprices the bill for any country.
- link: [Service messages and click-to-WhatsApp ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Marketing ;; Utility ;; Authentication

## categories
- ask: what is a marketing message
- ask: what is a utility message
- ask: what is an authentication message
- ask: difference between marketing and utility messages
- ask: message categories
- words: category categories marketing utility authentication otp transactional promotional template delivered
- answer: WhatsApp bills each delivered template message by category, not per contact. Marketing: offers, launches, re-engagement and abandoned cart, the most expensive category. Utility: order, delivery, payment and appointment updates tied to a transaction already made. Authentication: one-time passwords and login codes. Service messages are the free-form replies sent inside the 24-hour window.
- link: [Avoid utility templates being reclassified as marketing](https://support.wati.io/en/articles/15932488-best-practices-to-reduce-whatsapp-utility-to-marketing-template-reclassification)
- rows: Marketing ;; Utility ;; Authentication

## oct2026
- ask: what changed on 1 october 2026
- ask: are utility messages free in the 24 hour window
- ask: service message pricing change
- ask: utility template inside customer service window
- words: october 2026 change changed utility window 24 hour billable new pricing
- answer: Since 1 Oct 2026, service messages (free-form replies inside the 24-hour window) are billable per message after the first 1,000 a month per WhatsApp Business Account, and utility templates sent inside the 24-hour window are billable again. Inbound messages stay free, and so do conversations that start from a Click-to-WhatsApp ad.
- link: [Service messages and click-to-WhatsApp ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Utility ;; Service (after the free 1,000)

## broadcastcap
- ask: growth broadcast limit
- ask: how many broadcasts on growth
- ask: is there a limit on campaign messages
- ask: broadcast cap
- words: broadcast broadcasts cap limit campaign campaigns 15000 growth month monthly
- answer: Growth can send up to 15,000 broadcast messages a month, counted as marketing plus utility. Authentication messages go one to one by API and don't count. Pro and Business have no broadcast cap. The calculator checks this before it suggests Growth.
- link: [Is there a limit to campaign messages](https://support.wati.io/en/articles/11463452-is-there-a-limit-to-campaign-messages)
- rows: Broadcasts a month

## bestfit
- ask: how does the calculator pick a plan
- ask: which plan is cheapest for us
- ask: why does the calculator recommend business
- ask: best fit plan
- words: best fit recommend recommendation cheapest plan pick suggest calculator estimate why
- answer: The calculator prices all three plans for the same requirements and picks the cheapest one that covers them: users, WhatsApp numbers, broadcasts, automation triggers, AI credits, Astra agents and add-ons. A cheaper plan isn't always the cheaper bill: Business has lower message rates, so at high volumes it can cost less than Pro. Pin a plan to quote a higher one; anything it can't cover is left out of the total and flagged.
- rows: Monthly price ;; Annual price (per month)

## seats
- ask: how many users per plan
- ask: extra user price
- ask: can growth add more users
- ask: add more seats
- ask: how many logins
- words: users user seats seat logins operators agents team members extra additional
- answer: Growth includes 3 users and can add more only in LATAM and Brazil. Pro includes 5 users. Business includes 5 users, or 10 in LATAM, Brazil, Mexico and Colombia. Pro and Business can add users at the extra user price below.
- rows: Users included ;; Extra users

## fx
- ask: which exchange rate does the calculator use
- ask: currency conversion rate
- ask: why does the converted price change
- words: exchange rate conversion convert fx display currency daily reference bank
- answer: Plan prices are list prices in the price list's own currency (INR in India, GBP in the UK and so on), and messages come from the wallet in the rate card's currency. When the calculator shows another display currency, it converts at a daily reference rate (Frankfurter, falling back to Exchange Rate API), not a dealing rate, so a bank's rate on the day differs slightly. Shopify is USD 4.99 a month, so it moves with the exchange rate.

## excluded
- ask: what is not included in the estimate
- ask: does the estimate include onboarding
- ask: volume discount
- ask: what does the calculator leave out
- words: excluded exclude estimate leave out not included volume discount large professional services
- answer: The estimate uses the published plan, user and add-on prices and the region's rate card. It leaves out volume discounts above roughly a million messages a month, custom onboarding and setup, technical account management and professional services (extra advisory calls and paid builds).
- prices: advisory standard advanced

## onboarding
- ask: how many onboarding calls
- ask: what onboarding do we get
- ask: onboarding on growth
- ask: is onboarding included
- ask: onboarding calls on pro
- words: onboarding calls specialist setup go live guided digital strategic webinar webinars kickoff
- answer: Every plan gets 30 days of onboarding: guides by email and in-app, videos and group webinars. Growth has no 1:1 calls. Pro bought through a Wati sales rep gets 2 calls with an onboarding specialist (30 min each); Pro bought online gets one 15-minute call for number connection issues. Business gets 4 calls of 1 hour each with a dedicated specialist, against a Success Plan the customer signs. The Journey tab shows it as a timeline.
- rows: Guided onboarding ;; Dedicated customer success manager

## csm
- ask: do we get a customer success manager
- ask: csm on pro
- ask: dedicated csm
- ask: account manager
- ask: quarterly business review
- words: csm customer success manager account manager dedicated review reviews qbr success plan renewal
- answer: Business customers get a 1:1 customer success manager by default: a Success Plan in days 31 to 60 with 2 calls a month (1 hour each), then a monthly call and a quarterly business review, plus renewal planning. Growth and Pro are on scaled customer success: weekly free tutorial group calls, monthly feature updates and a 15-minute 1:1 call when needed.
- internal: Larger accounts on other plans can also get a 1:1 CSM; Customer Success decides (Post-Sales Service Scope Notice, 30 Nov 2026).
- link: [What a dedicated CSM does](https://support.wati.io/en/articles/15054074-understanding-the-role-of-your-dedicated-customer-success-manager-csm)
- rows: Dedicated customer success manager ;; Priority support

## advisory
- ask: advisory calls
- ask: how many advisory calls
- ask: technical advisory
- ask: calls with a solutions engineer
- words: advisory calls technical solutions engineer advice consultation written solution poc proof concept
- answer: Advisory calls are 30 to 45 minutes of advice from a solutions engineer; the customer's team builds. Growth has none. Eligible Pro accounts get 5 free a year plus written solutions by email; Business and selected accounts get 8 to 12 free a year. Eligibility depends on plan, region and total subscription (the CSM confirms it), and unused calls expire at the end of the term. Extra calls are sold in packs of 12.
- prices: advisory

## services
- ask: paid implementation
- ask: can wati build the chatbot for us
- ask: implementation cost
- ask: professional services price
- ask: paid build price
- words: implementation build builds professional services paid done for you migration developer
- answer: Wati's Technical Advisory and Implementation Services team can build it for a one-time fee. Standard build (no API or webhook, for example a chatbot up to 50 steps): 1 to 2 business days. Advanced build (one outside system, for example a booking bot, an order status bot or an AI agent that takes actions): 5 to 10 business days. Two or more systems, migrations and optimisation are quoted. Every build includes 5 business days for testing, go-live and 5 days of aftercare, and work starts after payment.
- internal: Standard build in USD: the notice and the local prices equal USD 200, but the billing system's USD price reads USD 300 (Q21 in the pricing questions).
- prices: standard advanced

## rcs
- ask: rcs pricing
- ask: rcs setup fee
- ask: how much does rcs cost
- ask: is rcs available on growth
- words: rcs rich communication services setup fee registration carrier google beta
- answer: RCS (beta) works on every plan and is switched on by request. The business pays a one-time setup fee for the country it sends from: USD 100 in most countries, USD 250 in France and USD 350 in the US (the US needs 100,000 messages a month and a US company). After that, each message is charged by the recipient's country, billed monthly in USD. The fee is refunded if Google or the carriers reject the registration. Approval takes about 7 to 10 working days in India and about 3 weeks in the US. The RCS row shows the fees for this region.
- internal: The setup fee is a one-time charge in USD only; the sales deck's INR 10,000 for India is out of date. Enablement steps are in the Detailed SOP for RCS (Notion).
- link: [RCS in Wati](https://support.wati.io/en/articles/12538755-introducing-rcs-in-wati)
- rows: RCS

## attributes
- ask: how many custom attributes
- ask: contact attribute limit
- ask: attribute limit on growth
- words: attribute attributes custom contact limit fields
- answer: Custom contact attributes an account can create: Growth 50, Pro 100, Business 500. The limit can be raised on request. After a downgrade, attributes above the new limit stay; only new ones are blocked.
- link: [Contact attributes](https://support.wati.io/en/articles/11463439-how-to-add-and-use-contact-attributes-in-wati)
- rows: Custom contact attributes

## astramulti
- ask: one astra agent on multiple numbers
- ask: astra agent on several whatsapp numbers
- ask: same agent on many instagram accounts
- words: astra agent multiple several numbers instagram accounts deploy one same
- answer: One Astra agent can go live on several WhatsApp numbers or on several Instagram accounts, with one set of instructions and one knowledge base. One channel type per agent: numbers or Instagram accounts, not both. Several WhatsApp numbers need Business. Several Instagram accounts need Business, or Pro with the Multiple Social Channel Accounts add-on. Growth has one number and one Instagram account.
- rows: One Astra agent deployed across multiple WhatsApp numbers or multiple Instagram accounts

## calllog
- ask: call logging hubspot
- ask: whatsapp calls in zoho
- ask: crm call logging on growth
- words: call calls logging log crm hubspot zoho
- answer: WhatsApp calls are logged in HubSpot or Zoho CRM as call activities. You need WhatsApp Calling and the CRM integration. HubSpot is Pro and Business, so Growth can log calls to Zoho only, with the call details but no recording, transcript or summary (those are Pro and Business).
- link: [Call logging](https://support.wati.io/en/articles/15841175-how-to-enable-whatsapp-call-logging-for-hubspot-and-zoho-crm)
- rows: CRM call logging (HubSpot and Zoho)

## voicebilling
- ask: astra voice call cost
- ask: how are astra voice calls billed
- ask: voice credits per minute
- ask: 15 second pulse billing
- words: astra voice call calls credits minute second pulse billing cost charged rounding
- answer: Astra voice calls are billed in 15-second pulses at 2 Wati AI credits each, so a full minute is 8 credits. After each full 15 seconds, 7 to 14 extra seconds count as one more pulse and 0 to 6 seconds are free. Example: a 26-second call is 2 pulses, 4 credits. Voice agents are Business only.
- link: [Credit usage and billing in Astra](https://support.wati.io/en/articles/12135485-understanding-credit-usage-and-billing-in-astra)
- rows: Astra voice call billing (15-second pulses) ;; Voice AI agent and custom voices

## chatrecap
- ask: what is the chat recap
- ask: chat recap after coexistence
- ask: see customers who never got a reply
- words: chat recap coex coexistence history imported summary missed customers
- answer: After a business connects through Coexistence and shares its chat history, Team Inbox opens a one-time "Your chat recap" of up to 6 months of chats: customers who never heard back, customers to follow up, first reply time, repeated replies and top topics, each with a button to act. It is on every plan, for owners and admins, and stays through the trial and for 30 days after they subscribe. It is rolling out to 20% of new Coexistence sign-ups, so don't promise it on a specific account. Shopify sign-ups are not included yet.
- rows: Your chat recap (summary of imported chats after connecting with Coexistence) ;; Coexistence (WhatsApp Business app and API on the same number)

## campaigngoals
- ask: campaign goals
- ask: campaign goals on growth
- ask: click goals on which plan
- words: campaign goal goals read reply click target benchmark
- answer: Campaign goals let you set a read, reply or click target for a campaign and track results against it month on month. Read and reply goals are on every plan; click goals need click tracking, so Pro and Business. It is rolling out to about 20% of accounts first.
- link: [Set campaign goals](https://support.wati.io/en/articles/18710353-how-to-set-campaign-goals-and-track-goal-completion)
- rows: Campaign goals and ROI ;; URL click tracking
