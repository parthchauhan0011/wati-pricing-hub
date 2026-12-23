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
- answer: Yes. The Shopify app is billed separately at USD 4.99 a month on every plan (the rate card's Features tab lists 4.9). Catalog sync, checkout, abandoned cart recovery and Shopify triggers work on every plan. Segment sync, the newer triggers and Astra for Shopify need Pro or Business. CDP attributes and campaign ROI are Business only.
- link: [Integrating Shopify](https://support.wati.io/en/collections/15693016-integrating-shopify)
- rows: Shopify app ;; Astra for Shopify (AI commerce agent) ;; Shopify CDP attributes (lifetime spend, AOV, lifecycle stage)

## googleads
- ask: google ads
- ask: what plan is google ad integration available on
- ask: google click to message ads
- ask: tiktok ads analytics
- words: google tiktok ads ad click message whitelisting whitelisted
- answer: Google click-to-message ads are Business only. The Google and TikTok ads analytics view on the ads page is also Business only and appears once the ad account is whitelisted; whitelisting is requested through the Ads team. Meta Click-to-WhatsApp ads work on every plan, with the CTWA add-on for conversion tracking.
- link: [Click-to-WhatsApp and ads pricing](https://support.wati.io/en/articles/16954666-whatsapp-business-platform-api-pricing-changes-service-messages-and-click-to-message-ads)
- rows: Google click-to-message ads ;; Google and TikTok ads analytics view

## retry
- ask: can growth do auto retry campaigns
- ask: retry failed campaign
- ask: auto retry failed messages
- ask: campaign retry
- ask: retry failed broadcast
- words: retry auto failed failure campaign broadcast pacing 131049
- answer: Campaigns paused by Meta's template pacing can be retried for only the failed contacts, with a new template or an AI-fixed one: that's Smart Campaign Pacing, on every plan. Separately, messages that fail with Meta error 131049 ("Meta chose not to deliver") are auto-retried every 24 hours for up to 7 days from the dashboard. A campaign that stops because the wallet ran out of credits can be re-triggered after a top-up, within 7 days (new, 23 Dec 2026). The API version (Auto retry API) is Pro and Business; the update doesn't state the plan for the dashboard version, so confirm before promising it on Growth.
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
- answer: Wati AI credits are one pool for Wati AI and Astra: 2,000 / 5,000 / 20,000 a month on Growth / Pro / Business (on LATAM MAC plans, 5x or 10x the active contacts). They expire on the billing date and the allowance renews; top-ups start at 2,000 credits. Known costs: a Smart Automation rule uses 1 credit when it runs, a call transcript 3 credits plus 1 for a summary, and Astra for Shopify 3 credits per successful Shopify call.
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
- answer: Coexistence (the WhatsApp Business app and the API on the same number) is available on Growth, Pro and Business. Since Nov 2026 customers can complete sign-up through Coexistence from the WhatsApp Business app without a Facebook profile.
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
- ask: customer cannot access capi
- ask: ctwa conversion tracking
- words: capi conversion conversions ctwa ads add on free pro tracking
- addon: CTWA add-on
- answer: The CTWA add-on (Conversions API, conversion tracking and ad insights) is free for every new Pro customer since 27 Oct 2026, in all regions. For an existing Pro customer, support can ask the tech team to switch it on. Growth can buy it; Business includes it.
- link: [Click-to-WhatsApp ads](https://support.wati.io/en/?q=click%20to%20whatsapp%20ads)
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
- addon: Additional webhooks (2 more)
- answer: Webhooks: none on Growth (some regions sell 2 as an add-on), 2 on Pro, 4 on Business. Business can buy up to 10. Custom webhooks now work on WhatsApp, Instagram, Messenger and TikTok.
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
- answer: Growth includes 2 integrations, Pro 5 and Business unlimited. Google Sheets, Zapier, Shopify, WooCommerce and Zoho work on every plan. HubSpot needs Pro or Business. Salesforce, Twilio, MoEngage and Schedule reminders are Business only.
- link: [Salesforce integration](https://support.wati.io/en/collections/15691894-integrating-salesforce)
- rows: Number of integrations ;; HubSpot ;; Salesforce (incl. automatic contact sync)

## limits
- ask: how many chatbots and rules
- ask: how many forms and segments
- ask: chatbot limit growth
- ask: keyword rules limit
- ask: max steps chatbot
- words: chatbot chatbots rules rule keyword forms segments limit how many steps
- answer: Growth: 2 chatbots and 30 keyword actions or rules. Pro and Business: unlimited. Every plan allows 200 steps per chatbot. Forms: none on Growth, 2 on Pro, 10 on Business (Business can buy up to 25). Custom segments are Pro and Business only, launched with up to 10 segments an account (raised on request).
- link: [Rule-based automation](https://support.wati.io/en/articles/11463193-understanding-rule-based-automation-in-wati)
- rows: Chatbots ;; Keyword actions and attribute rules ;; Forms ;; Custom segments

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
- words: flow flows whatsapp form
- answer: WhatsApp Flows: none on Growth, 10 on Pro, 25 on Business. Business accounts with multiple numbers can use Flows on every number.
- link: [WhatsApp Flows in Wati](https://support.wati.io/en/articles/11463180-how-to-create-and-use-whatsapp-flows-in-wati)
- rows: WhatsApp Flows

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
- answer: Round-robin, phone number masking and operator chat visibility (scope and privacy) are built into Business. Pro can buy each as an add-on, priced per user with a minimum of 5. Growth can't.
- link: [Round-robin assignment](https://support.wati.io/en/articles/14270796-how-to-use-round-robin-assignment-for-chats-in-wati)
- link: [Chat visibility](https://support.wati.io/en/articles/11865694-how-to-restrict-operators-to-view-only-their-assigned-conversations)
- rows: Round-robin chat assignment ;; Operator chat visibility (operator privacy) ;; Phone number masking

## switch
- ask: switch between tenants without logout
- ask: same email multiple wati accounts
- ask: login without tenant id
- words: tenant tenants switch logout login sso otp account accounts email
- answer: Google SSO and OTP sign-in let users with several Wati accounts switch between them without logging out (Dec 2025). Since Oct 2026 users can also log in without a Tenant ID.
- rows: Google SSO and OTP sign-in, multi-account switching

## trial
- ask: what plan is the trial
- ask: full trial features
- ask: trial extra number
- words: trial free full ft
- answer: Full-trial users start on Business features, plus 1 extra WhatsApp number during the trial. If they buy Pro or Growth they lose Business features, and the extra number is deleted unless they buy Business with the Multiple numbers add-on.
- rows: Full trial runs on Business plan features

## quarterly
- ask: is quarterly billing available
- ask: quarterly plan
- ask: quarterly price
- words: quarterly quarter billing cycle
- answer: Quarterly billing is self-serve in every region except China (since 10 Dec 2026), at about 10% under monthly. Check the region's plan prices for the exact figures.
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
- answer: Astra comes with every Wati plan at no extra cost (Oct to Nov 2026): 1 agent on Growth, 2 on Pro, unlimited on Business. Voice agents, call recording and transcripts, and the outbound calling API are Business only. Pro cannot buy more than 2 agents: there is no add-on, so a customer who needs more moves to Business.
- internal: Pro limit of 2 agents with no add-on confirmed by Naman, 23 Dec 2026.
- link: [Wati and Astra bundle plans](https://support.wati.io/en/articles/17565154-understanding-wati-and-astra-bundle-plans-and-ai-credits)
- link: [Astra outbound calling API](https://support.wati.io/en/articles/19021273-how-to-set-up-and-use-the-astra-outbound-calling-api)
- rows: Astra AI agents ;; Voice AI agent and custom voices

## channels
- ask: how many channels on growth
- ask: growth one channel
- ask: can growth connect instagram and whatsapp
- words: channel channels growth one single restriction
- answer: Growth sign-ups from 23 Apr 2026 connect 1 channel (WhatsApp, Instagram, Messenger or RCS), except in GCR and LATAM. Pro connects all channels on one account; Business adds multiple accounts.
- rows: Connected channels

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
- answer: WhatsApp Calling works on every plan, on web and the mobile app, with call routing and post-call automations. Call recording, transcription and summaries were released for Pro and above (the mobile recording post lists all plans; confirm). The first 1,000 recording minutes a month are free; transcripts use 3 AI credits and summaries 1.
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
- answer: New on 23 Dec 2026: when a campaign stops because the wallet ran out of credits, it shows Stopped · No credits with a Re-trigger button. Top up (Admins and Billing Managers can do it right there), then an Admin or Broadcast Manager clicks Re-trigger and the campaign continues from where it stopped. Anyone already reached is not messaged or charged again. It works for 7 days after the send date and is not automatic. Rolled out to all Business users first; the release lists Growth, Pro and Business.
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
- answer: Since 16 Dec 2026, new customers in Saudi Arabia and the UAE are billed in SAR or AED: plans and add-ons in local currency, messages still from the USD wallet on the Middle East rate card. Existing customers stay on USD. Both price lists, and their calculators, are under Middle East in this hub.
- internal: Open deals can stay on old pricing, but billing must set that up by hand (#pricing_updates_gtm, 16 Dec 2026).
- rows: Monthly price

## lebanon
- ask: lebanon pricing
- ask: which region is lebanon
- ask: syria price list
- words: lebanon syria lebanese row east middle east region
- answer: Lebanon and Syria bill as ROW East (since 10 Dec 2026), not Middle East. Use the ROW East price list and calculator.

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
- answer: Use the top bar to switch between Plan comparison and Calculator, the region row under it to change region, and the price list chips to pick a currency inside a region (for example SAR or AED under Middle East). Your detected location only sets the starting region; you can switch at any time. In a calculator, Show prices in changes the display currency without changing what Wati bills.
