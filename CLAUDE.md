# Ériu Sports: working notes and writing rules

Read this first. It records how the site is run, how we write everything, and the rules we must follow.

## 1. The business

- **eriusports.com**: Irish-run reseller of retro football shirts, GAA jerseys and training vests, AFL jerseys and kids football kits. Based at Elevation Business Park, Ennis, Co. Clare.
- **Stack**: Next.js 16 (App Router, static generation), Tailwind v4, OpenNext on Cloudflare Workers. `main` auto-deploys.
- **Contact**: noel@eriusports.com (also sales@ and hello@, received through Cloudflare Email Routing). Open Monday to Saturday, 9am to 3pm Irish time.
- **Audience**: UK and Ireland first, plus worldwide. SEO, AI search and GEO all matter.
- **Stock**: shipped by Noel directly from China, sent DDP (duties paid). Not VAT registered.

## 2. Writing rules (apply to every listing, page, story and email)

**Voice**
- Irish-run, written by a fan. Warm and plain, never over the top. Personal but restrained.
- Short sentences, one idea each. Mobile first: 2–3 line paragraphs.
- Say it the way you'd tell a mate in the pub, not a brochure.
- UK English: colour, organise, "shirts" not "jerseys" for football. Exception (user approved 22 October 2026): Ireland and League of Ireland retro pages say "jersey", because that is how Irish customers search.

**Honesty (non-negotiable)**
- Never say "official" or "authentic". Say "replica" or "fan replica" where it matters.
- Never claim a link to any club, county board, federation or kit brand.
- Flag fan-style prints: say so if the player never wore that number on that shirt.
- Never claim charity money from our sales. A shirt may mention a charity event; we don't.
- No false superlatives ("best", "perfect", "highest quality", "number one"). Be specific instead.
- Don't invent history. If a fact can't be confirmed, leave it out. Check every date, score and name against a source.
- Leave competition and sleeve badges (Champions League, league, FIFA, UEFA Foundation and so on) out of listings: they vary and may not be on the shirt we send (user, 25 November 2026). Badges that are part of the design (a centenary crest, a final's embroidered badge) can stay. Photos too (user, 2 December 2026): Champions League, UEFA Foundation and league sleeve badges were painted out of the current-season photos (Betis Parrott home and third, Barcelona Yamal kids kit, Betis home kids kit render); check new current-season photos for them.
- "Authentic" hem tags on the shirts stay in the photos, and don't raise them again (user, 25 December 2026: "just ignore the authentic tags - they are part of the retro jersey and reprodution look"). Our own text still never says "authentic".
- Describe only what's visible in the photo. Don't guess sponsors we can't read (ask the user, or say what is legible).
- Leave sensitive subjects out of a shop listing (e.g. Hillsborough).
- Don't name kit makers or their logos (adidas, Nike, Umbro, Reebok, trefoil, swoosh and so on) in listings. Sponsors on the shirt (Emirates, Spotify, Carlsberg) are fine. Retro adult shirts from the supplier import still carry some maker names; clean up when asked.

**Never use**
- Words: "elevate", "unleash", "game-changer", "iconic" (more than once), "timeless", "must-have", "world-class", "passion", "journey".
- Phrases: "Whether you're a die-hard fan or…", "Look no further", "in today's world".
- Rhetorical-question openers, dramatic one-word sentences, triple lists, em dashes (use a full stop or comma), exclamation marks (except a thank-you).
- Use the stop-slop skill when drafting longer prose.

**Product listings (2–4 sentences)**
- Order: what makes it that shirt (season, kit, a visible detail) → colours and trim → sponsor → crest or print → one line of fan context.
- Kids kits end with: "Shirt and shorts; socks aren't included." Exception: a kit the user says comes with socks says so instead (the Betis away Parrott 19 kids kit did from 25 November 2026; on 16 December 2026 the user sent a new photo without socks, so it now ends with the standard line).
- Check every listing against the full-size photo, never a thumbnail (a contact sheet caused the USA 94 away error).
- Best sellers and pages that already get search impressions may carry two or three short paragraphs (separated by a blank line in `description`): visible details, a short fact-checked story, then fit and sizes. Reuse facts from our blog posts. Product pages link to any blog post that lists the product in its `products`.
- GAA: player fit, "go up a size for a looser fit".
- Keep new listings consistent with the existing ones in the same collection (look at neighbouring entries first).
- Fan context for current kits comes from the club's or maker's own kit launch plus a trusted kit site. Cite sources in the reply to the user.

**Shirt stories (blog)**
- A fan telling a story, not a list of facts. Lead with the moment, end on the shirt.
- Researched and fact-checked. No slop. Aimed at the Irish and UK core market.
- Each post has `dateModified` when updated, and FAQs where useful.

**Before publishing, check**
1. Could a fan verify every claim? If not, cut it.
2. Does it read well on a phone?
3. Is anything from the "never use" list in it?
4. Is it shorter than the first draft?

## 3. Prices, sizes and rules for stock

| Product | Price |
|---|---|
| Retro football shirt (plain) | €27.95 (user, 24 December 2026; was €25) |
| Retro football shirt (named/numbered) | €35 |
| GAA jerseys | €29.95 |
| GAA training vests | €27.95 (user, 24 December 2026; was €25) |
| AFL jerseys | €27.95 (user, 24 December 2026; was €25) |
| Kids football kits | €30 |
| Kids football kits (named/numbered) | €35 (user, 25 November 2026) |
| Current-season adult shirts, named (e.g. Parrott) | €30 (user, 25 November 2026) |
| Retro long-sleeve goalkeeper shirt (plain) | €30 (user, 15 December 2026) |
| Retro long-sleeve goalkeeper shirt (numbered) | €35 (user, 21 December 2026: Man United 1992-93 with a 1 on the back) |
| Kids GAA jerseys (when added) | €25 |

- **2 for €50** (user, 24 December 2026): any two items priced €27.95 (plain football shirts, GAA training vests, AFL jerseys) cost €50, on every pair, mixed. The rule lives in `lib/offer.ts`; the price itself marks an item as in the offer, so a new product at €27.95 joins it. The server works it out in `lib/order-pricing.ts`; PayPal gets it as `breakdown.discount`, Stripe as `metadata[discount]`, and it shows in the bag, checkout and order emails. A returned or out-of-stock item from a pair is refunded at €25 (Terms section 3). Never explain the price rise on the site.
- Supplier imports: no long sleeves, no seasons starting 2010 or later, no photos showing a person wearing the shirt. Don't duplicate existing products (plain and named versions of the same shirt are allowed).
- The user's own photos may be current-season (e.g. 2025/26, 2026/27).
- "New Season" badge only when the title contains 2026 or 2027 (current season is 2026-27).
- Size charts: football = retro chart (S–2XL); GAA = GAA flat chart (S–2XL; 2XL confirmed by the user on 22 October 2026: 60 cm chest); AFL = AFL chart (women's AFL jerseys, "Women's" in the title, get the women's AFL chart from the supplier's table, user 16 November 2026, and are tagged female in structured data and the feed); kids football = kids football chart (XXS–2XL, ages 2–13); kids GAA chart is ready for when kids GAA jerseys are added. Kids sizes show as ages on the site (e.g. "2–3"); orders carry both size and age.
- All adult products, in every category, come in S to 2XL (user, 22 October 2026). No shirt comes in 3XL (user, 24 December 2026). The default `SIZES` in `lib/products.ts` is S–2XL; set `soldOut` for gaps rather than removing sizes.
- Stock updates arrive as "X – size – SOLD OUT": set `soldOut` sizes on the product. A product sold out in every size keeps its own page (sizes crossed out, still in the sitemap and feed) but is hidden from every list: collections, catalog, club and player pages, homepage, related shirts, blog shirt lists and search (`inStockProducts` and `isSoldOut` in `lib/products.ts`; user 16 and 25 November 2026). A club or player with nothing left in stock loses its page, and product pages then leave out the club link. When a range sells out, take it out of the collection intro and about copy too.

## 4. Customer-facing facts (keep identical everywhere)

- **Delivery**: tracked, worldwide, flat €5, free on orders of €49 or more. Usually 10–16 days to Ireland and the UK, and busy times like Christmas can add a few days (user, 6 November 2026, was 8–14: "i would say 10-16 due to christmas,, with delays possible"). The Terms say times are estimates, not guaranteed dates. Promise (user approved, 6 November 2026): "If your order hasn't arrived 30 days after you order, contact us and we'll trace it or refund you" (Shipping & Returns, FAQ, Terms, llms.txt). Christmas 2026 (user, 1 December 2026): last day to order for delivery to Ireland and the UK before Christmas is Friday 4 December; shown in a green banner above the header (`components/layout/ChristmasBanner.tsx`; from 5 December it turns red and warns that new orders may arrive after Christmas, user 1 December 2026: some will order on the 12th expecting it for Christmas; it hides itself from the start of 24 December, Irish time (user, 9 December 2026: "remove on 24 Dec"; was after Christmas Day); the user closed Christmas orders early on the evening of 4 December, so the red banner now says the cut-off has passed); from 9 December (user: people still bought and asked about Christmas delivery despite the banner) the red banner and Shipping & Returns say "Orders placed now will not arrive by Christmas Day", and the same red note (`components/ChristmasNotice.tsx`, same dates, gone from 24 December) sits above Add to bag, above the cart's Checkout button and at checkout above Continue to Payment and again above the payment buttons and on Shipping & Returns. A green "Delivery over Christmas and New Year" box (`components/HolidayDeliveryNote.tsx`, user 9 December 2026: "yes add it", hours "the same") sits at the top of Shipping & Returns and the FAQ until it removes itself on 4 January 2027: An Post makes no deliveries 25 to 29 December or 1 to 3 January, UK deliveries stop over the bank holidays, emails answered as usual Monday to Saturday, 9am to 3pm; also a line in llms.txt to remove after the holidays. Other countries vary, so quote no time. Exception: Google's product structured data gives other countries 10–21 days (user, 31 October 2026), because Google wants a time for every country; the site text still says times vary.
- **Customs**: every order is sent duties paid. Nothing to pay on delivery. If a courier asks for a charge, the customer should contact us.
- **Returns**: 30 days, unworn with tags on. The buyer pays return postage unless the item is faulty or not as described. Refund within 14 days of the return arriving. EU/UK 14-day cancellation right is unaffected.
- **Out of stock after ordering** (user asked for it in the Terms, 16 November 2026): we email the customer and refund that item in full the way the customer paid (card or PayPal), without delay and within 14 days at the latest; any delivery charge paid is refunded too, even when the rest of the order still ships (user, 16 November 2026: "we refund the shipping as thats only fair if they bought 2 and only 1 is in stock"); no substitutes unless the customer asks (Terms section 4, FAQ, llms.txt).
- **Prices**: euro, no VAT added (not VAT registered).
- **Payment**: debit or credit card through Stripe (switched on 5 December 2026, user: "turn cards on") or PayPal. Phone is optional at checkout (user, 29 October 2026).
- **Washing** (user, 25 November 2026, all jerseys): machine wash warm; wash and iron inside out; no fabric softener; no bleach; remove straight away; line dry; no tumble dryer; touch up with a cool iron; no dry cleaning. Lives in `lib/care.ts` (product pages, FAQ) and llms.txt.
- **Not official**: the Terms say these are fan replicas, with no affiliation to any club, board, federation or brand.

## 5. Naming

- Collections: "Retro Ireland Jerseys" (slug `ireland-classics`, includes League of Ireland; one name everywhere since 24 December 2026, was also "Irish Classics" and "Retro Irish Jerseys"), Premier League Classics, European & World Classics (clubs only), Retro International Shirts (slug `retro-international-shirts`, adult country shirts, split out on 25 December 2026; Ireland and Northern Ireland stay in Retro Ireland Jerseys, kids country kits in Kids Football Kits), Kids Football Kits, GAA Jerseys, GAA Training Vests, AFL Jerseys.
- Titles: "Team Season Kit [Kids Kit]" e.g. "Arsenal 2026-27 Home Kids Kit". Named shirts add "– Player Number".
- Team names in data: "Arsenal FC", "Chelsea FC", "Liverpool FC", "Manchester United", "Barcelona", "Republic of Ireland". Don't change them.
- Kids kit sections (auto): Premier League, International, European & World Clubs, Retro Classics (anything before 2020; changed from 2015 on 12 November 2026 so the 2016-17 Real Madrid kit sits with the retro kits).

## 6. How we work (workflow rules)

1. The user sends supplier links or photos with text. Import or add, then **build and verify**: `npm run build`, start with `npx next start -p 3457`, check every sitemap URL returns 200, take a screenshot, kill the server.
2. **Commit and push to the branch `claude/jersey-seo-uk-ie`**. Never push to `main` until the user says "go live". Then fast-forward main (`git checkout main && git pull && git merge --ff-only claude/jersey-seo-uk-ie && git push origin main`), switch back to the branch, and tell the user how to check the deploy.
3. Don't create pull requests unless asked.
4. Commit messages end with the attribution lines the session gives (Co-Authored-By and Claude-Session). No model names elsewhere in code or commits.
5. Reply format: what was added, the key facts used, anything to check, and sources (as links) when research was used. Be short and plain.
6. Never use the user's email for anything except identification.
7. If the project folder is on another branch, or `node_modules` is missing, run `git checkout -B claude/jersey-seo-uk-ie origin/claude/jersey-seo-uk-ie` and `npm ci` first. Another branch (`claude/sports-site-rebrand-rebuild-jaqy18`) exists; it lacks the page cache that stops Error 1102, so don't make it live without keeping that.

## 7. Technical reference

- **Data**: `data/products.json` is the source of truth. Fields: `id`, `title`, `slug`, `description`, `price`, `images`, `collection`, `currency`, `details {team, season, kit, sponsor, colours, fit, condition, print?, player?}`, `sizes?`, `soldOut?`, `sizeGuide?`, `test?`.
- **Manual IDs**: `9000000xx`. Last used 900000264 (Ireland 2026 goalkeeper kids kit, Kelleher 1). 900000099 was the old test product and is skipped. The hidden €1 payment test product (900000099) was deleted after a full PayPal test passed on 11 October 2026, re-added on 5 December 2026 at `/products/payment-test` to test the Stripe methods, and removed again the same day after card, Google Pay and Revolut Pay tests and the webhook all passed; re-added on 12 December 2026 to check the checkout after a day of incomplete Stripe payments, and removed on 24 December 2026 (user); the `test: true` flag still works in the code (hidden from lists, sitemap and feed, free delivery) if a new one is needed. Its old data is in git (commit e220023).
- **Images**: convert to WebP (max 1200px, quality 80, flattened on white) with `sharp`. Product photos must be clean: no supplier logos (Boru Sportswear, Camisetas), size badges or supplier size charts (60 charts were removed and 82 photos cleaned on 29 October 2026; paint the plain backdrop over a corner logo, or crop it off a close-up). On 31 October 2026 a third mark was found and removed: a "Real images" pill in the top-right corner of 219 close-up photos (painted out on plain fabric; 45 photos where it sat over a crest or pattern were dropped from the galleries). Check supplier-link imports for all of these before adding. Photos the user attaches are already edited and cleaned by the user (from 5 November 2026), so they need no mark check. Named shirts and kits (with a `player`) show the back, with the name and number, as the first photo, like the supplier ones (user, 7 December 2026); plain shirts show the front first. New photos are named by view where possible (`<slug>-front`, `-back`, `-detail`, `-sponsor`, `-crest`, `-sleeve`, `-collar`, `-shorts`, `-print` for a name-and-number close-up): the gallery turns those into alt text ("…, back", "…, close-up of the crest") for image search, and the image sitemap lists every product photo. Kids kits live in `public/images/kids-kits/<id>-1.webp`; GAA in `gaa-gear`, AFL in `afl-jerseys`. Every photo also has a 640px copy in `public/images/w640/` (same path), made by `scripts/make-thumbs.mjs` before each build (`prebuild`); `lib/image-loader.ts` serves it to product grids and gallery thumbnails (about a third of the data). Commit the new copies and `scripts/thumbs-manifest.json` with new photos.
- **Kids kits**: collection "Kids Football Kits", price 30, `sizes` XXS–2XL, fit text "Kids sizes, ages 2 to 13. Go by height rather than age". A title containing "Kids" selects the kids size chart.
- **Story covers**: every post's `heroImage` is either an openly licensed Commons photo with `heroCredit` (shown under the header and in the structured data) or a designed cover `public/images/blog/cover-<slug>.webp` (the jersey cut out on club colours with the season in outline). Never use press or agency photos (Getty, Sportsfile, Inpho). The Cork City, Italia 90 and Liverpool 95-96 hero photos came with the original site; the user confirmed on 31 October 2026 that they are licensed.
- **Blog photos**: only openly licensed images (Wikimedia Commons CC BY or CC BY-SA, or public domain), saved to `public/images/blog/` as WebP, set as `image` on a section in `lib/blog.ts` with author, licence, licence URL and file page. The post shows the credit under the photo and adds it to the structured data. Check that the shirt in the photo matches the caption.
- **Logo and icons**: the header and footer wordmark are SVGs (`public/logo.svg`, `public/logo-white.svg`), drawn from the Lexend font as outlines so they look the same on every device. Icons: `app/favicon.ico` (16, 32, 48 px), `public/icon.svg`, `public/apple-touch-icon.png`, `public/icon-192.png` and `public/icon-512.png` (also the logo in the store's structured data), plus `app/manifest.ts`. All are a white É on brand green #0A7A44. (Until 29 October 2026 the favicon was still the Next.js starter icon.)
- **Cookies**: `components/layout/CookieConsent.tsx` loads Google Analytics (G-NEML64KY0M) only after the visitor accepts; Reject is equal in weight; the footer "Cookie settings" link reopens the banner; the Privacy Policy has a Cookies section. Don't add other tracking scripts outside this component.
- **Security and quality**: security headers are set in `next.config.ts` (HSTS with includeSubDomains; no full script CSP, because PayPal, Stripe and Analytics need inline scripts). `wrangler.jsonc` sets `workers_dev` and `preview_urls` to false so the Worker is only reachable on eriusports.com, behind the Cloudflare rules; keep them. `public/.well-known/security.txt` expires 2027-10-01: renew the date before then. The contact form posts to `/api/contact` (emails the shop through Resend, honeypot field). The homepage newsletter box posts to `/api/subscribe`, which emails each signup to sales@ the same way (user keeps the mailing list). Buyer reviews (real 5-star Depop reviews, data and rules in `lib/reviews.ts`) appear in three places: a line in the homepage hero, the full "What buyers say" section after Latest Arrivals (`components/home/BuyerReviews.tsx`; a swipeable row on phones, a grid from tablet up), two matched reviews under Add to bag on every product page (`reviewsFor`: same jersey, then same kind, then general), and one line above the payment buttons at checkout. Each shows the @handle, what they bought and a thumbnail (linked to our product page where we stock it). Never link to Depop (user: their selling fees); no review markup. The checkout "Email me about new shirts" box signs the customer up through `/api/subscribe` after a successful order. `npx eslint .` and `npx tsc --noEmit` should both pass before a push. Run `npm audit --omit=dev` now and then; the only open items are build-time tools. `public/llms.txt` summarises the shop for AI search and must match section 4 facts. Shared share image: `lib/seo.ts`, which also has `pageTitle` (drops "| Ériu Sports" from long titles) and `clipDescription` (160 characters). Kids kits carry an age range (2 to 13) in their Product structured data. JSON-LD goes through `lib/jsonld.ts`.
- **Do not upgrade Next.js or @opennextjs/cloudflare without testing the Worker.** Next 16.4.0 with OpenNext 1.20.10 built fine but crashed on Cloudflare (error 1101, `Unexpected loadManifest(preview-props.json)`) on every server-rendered route; it was rolled back once (commit b099584). Next 16.3.8 with OpenNext 1.20.10 passes. Test any upgrade with `npx opennextjs-cloudflare build`, then `npx wrangler dev --port 8799` and check `/catalog`, an unknown URL and a POST to `/api/contact` (and the whole sitemap) before going live. Don't use `pkill -f` with those words, it kills your own shell.
- **Best sellers (user, 22 October 2026)**: Ireland Italia 90 home, Manchester United 1998-99 Treble home, Ireland 1992-94 home.
- **Search Console (3 months to October 2026)**: Ireland is the core market (116 of ~207 clicks). Strong or close: AFL collection, Euro 88 jersey, GAA 2026 county jerseys (positions 5-12), the Bohemians music shirts post, Ronaldinho. Man United retro searches sit at positions 45-65, so they are not a priority. Filtered `/catalog?category=` views are noindex and out of the sitemap so they don't compete with `/collections`.
- **About copy**: longer copy under the grid on collection, club and player pages lives in `lib/page-copy.ts` (`COLLECTION_ABOUT`, `CLUB_ABOUT`, `PLAYER_ABOUT`), with links to the blog posts the facts come from.
- **Search** (`lib/search.ts`, 24 December 2026): jersey, shirt, kit and top mean the same; nicknames, kids and women's words, decades and adult sizes are understood; small typos are corrected (never into another real team: `REAL_NAMES`); no exact match shows the closest shirts. Test new words there after adding clubs.
- **Page tops** (24 December 2026): collection pages show only a one-line `lead` above the shirts, and the full `intro` sits under the grid, so the first shirt is high up on a phone. Keep it that way.
- **Shop lists** (24 December 2026): every list (collections, catalog, clubs, offer page) uses `components/catalog/ProductBrowser.tsx`: filters for size or age, decade, print and club, sorting, 24 at a time, choices kept in the address. The opening order is fixed (`lib/featured.ts`: the user's best sellers, then a club mix), so nothing moves as the page loads; only the homepage still reshuffles. Club pages show every shirt, which keeps a plain link to each product for Google. Cards show the kind of item and, when some are gone, the sizes left. `components/BagNotice.tsx` confirms anything added to the bag.
- **2 for €50 page**: `/offers/2-for-50` lists everything priced €27.95, linked from the top bar, menu, bag and product pages.
- **Ireland 2002 jersey** (900000017) is sold out in every size, so 2002 was taken out of the Ireland collection copy, SEO title and llms.txt (user, 24 December 2026). Put it back when it's restocked.
- **Teal on dark blue**: use the lighter `#5CC4CB` for small text on navy `#0F2131` (contrast 8.0). `#1C7C83` is only 3.3 there, so keep it for white backgrounds (user, 24 December 2026).
- **Collections copy** in `lib/collections.ts` (intro, SEO title, description, keywords) should mention new clubs as they are added.
- **Feed**: Google Merchant Center feed at `/merchant-feed.xml` (one item per size). Counterfeit-policy risk was explained to the user.
- **Page cache**: `open-next.config.ts` uses the static assets incremental cache with cache interception, and product cards get only card fields (`toCard`). Do not remove them (Error 1102).
- **Payments**: prices and delivery are always set on the server (`lib/order-pricing.ts`). Every PayPal order the site creates is signed in `reference_id` (HMAC with `PAYPAL_CLIENT_SECRET` over reference, total and line prices, `signOrder` in `lib/paypal-orders.ts`); capture and the webhook only capture orders whose signature matches, because anyone can create a PayPal order in the browser with our public client ID. Don't remove this. PayPal and Stripe routes under `app/api`. Webhooks at `/api/paypal/webhook` and `/api/stripe/webhook`. Settings live in Cloudflare (`RESEND_API_KEY`, `ORDER_TO_EMAIL` = sales@, `ORDER_FROM_EMAIL` = hello@, `PAYPAL_CLIENT_SECRET`, `PAYPAL_WEBHOOK_ID`, `STRIPE_*`). Order emails come from Resend (eriusports.com verified).
- **Cloudflare dashboard (checked 12 October 2026)**: domain registered with Cloudflare (renews 18 March 2027), transfer lock on. Always Use HTTPS on, www redirects to eriusports.com. Rate limit rule "Limit order and contact requests" (10 requests per 10 seconds per IP, block 10 seconds) on `/api/paypal/create-order`, `/api/contact`, `/api/stripe/create-payment-intent`, `/api/subscribe` (added by the user on 29 October 2026), all joined with Or; never add the webhook paths to it. Email: Cloudflare Email Routing (MX, SPF, DKIM), Resend sending (`resend._domainkey`, `send` and `rsend`), DMARC `p=none` with reports to Cloudflare DMARC Management (Email → DMARC Management). On 12 October 2026 the user set Minimum TLS to 1.2 (SSL Labs A+, TLS 1.2 and 1.3 only) and enabled DNSSEC (DS record at the registry, fully active). Keep DMARC at `p=none` until reports show every sender passes (Gmail "send as" may not).
- **Payments status (11 October 2026)**: PayPal account verified, bank confirmed, PayPal webhook added and `PAYPAL_WEBHOOK_ID` saved in Cloudflare, full €1 test passed. Nothing pending for PayPal. Cards were off until 5 December 2026; the user then added the new account's restricted key (`rk_live_`, PaymentIntents write only) as `STRIPE_SECRET_KEY`, the webhook (5 events) and `STRIPE_WEBHOOK_SECRET`, and the build variable, and we set `CARD_PAYMENTS_ENABLED` to true in `lib/payments.ts` (the checkout page and the card payment route both read it). Stripe methods on (user, 5 December 2026): cards, Link, Google Pay, Apple Pay and Revolut Pay; Klarna, iDEAL and Bancontact switched off. Card, Google Pay and Revolut Pay tests passed and the webhook deliveries are green (after the user corrected `STRIPE_WEBHOOK_SECRET`, which the site first could not see). Redirect methods (Revolut Pay, 3D Secure) return to `/checkout?payment_intent=…`, and the checkout page confirms the order there (commit 471d1ab; before that fix a Revolut test payment was taken but never recorded or emailed). From 11 December 2026 card payments through Stripe stalled in many customers' browsers (PaymentIntent created, Stripe never received the card; the user's own tests sometimes worked). On 12 December 2026: the Pay spinner stops after 45 seconds with a retry-or-PayPal message, Stripe.js errors no longer leave it spinning, a stalled payment emails its step log to the shop (`/api/stripe/client-log`, subject "Card payment stuck at checkout"), and PayPal is listed first and selected by default (it also takes cards). On 6 December 2026 one order (ER-2OJRW2Y1) was emailed twice because the checkout and the webhook recorded it at the same moment; `recordIntent` now uses a Stripe idempotency key so only the first one sends the emails. On 5 December 2026 the user found the old publishable key was from an old Stripe account; `wrangler.jsonc` now has the new account's key (`pk_live_51UKtOX…`). Its `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` and any Cloudflare build variable `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` must all come from that same new account.
- **Send tracking (user, 6 December 2026)**: every shop order email (PayPal and card) ends with a "Send tracking when it ships" link to `/orders/tracking?t=…`. The token holds the reference, customer name, email and country, signed with HMAC (`PAYPAL_CLIENT_SECRET`, prefix `eriu-tracking-v1`, `lib/tracking.ts`), so it can only email that customer and needs no password. The page takes a tracking number (and an optional courier link; default is Yuntrack, `https://www.yuntrack.com/parcelTracking?id=<number>`, because every order ships with YunExpress, user 6 December 2026) and `/api/tracking/send` emails the customer through Resend (reply-to sales@) with a copy to the shop. Wording in `buildTrackingEmail` matches section 4 (10–16 days to Ireland and the UK, duties paid, 30-day trace or refund). `/orders/` is noindex and disallowed in robots. Orders placed before this have no link: use the copy-and-paste template.
- **Scratchpad** (`/tmp/claude-0/.../scratchpad`) and the user's attached images (`.../images/N.webp`) can be lost when the container resets.

## Compact Instructions

When the conversation is compacted, the summary must always keep:

- **Where the site stands**: which version is live, the latest commit, and anything half-done.
- **The user's decisions, word for word**: prices, shipping, returns, legal and VAT position, product facts and copy approvals. Never paraphrase numbers or policies.
- **Open questions and steps waiting on the user** (e.g. PayPal and Stripe verification, webhooks, "go live" approvals).
- **Actions the safety rules blocked** (writing secrets, bulk deletes), so they are not retried.
- **Errors and their fixes**, so the same dead ends are not repeated.
- **The hard rules**: never commit private files, how secrets go in (Cloudflare settings, never the repo), no invented claims, never push to `main` without "go live", the writing rules in section 2.

The summary should drop long file contents, test logs that passed and step-by-step accounts of finished work. Keep file paths and commit numbers instead.
