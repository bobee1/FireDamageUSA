# SootMend — Build Status

Nationwide fire, smoke and soot damage restoration site. Brand **SootMend**, domain **sootmend.us** (live on Cloudflare as of 2026-12-11).
Plan: "Nationwide Fire Damage Local Services Site — Build Plan" (Claude doc). Rules: "Local Service Site SEO Criteria & AI Prompt" and "Blog Post Criteria & SEO Writing Prompt".
Full step log: [docs/RECORD-REGISTER.md](docs/RECORD-REGISTER.md).

Last updated: 2026-12-11

## Previous
- Plan written and approved (2026-11-16): one national brand, Home → State → City structure, wave rollout, Cloudflare hosting.
- Owner decisions (2026-11-19): brand SootMend; domain sootmend.us; own-business call routing; 24/7; 10+ years in business; legal owner Anjam Javed; toll-free 1-800-555-0199 (kept until after deployment); ANSI/IICRC S700 confirmed; repo github.com/bobee1/FireDamageUSA.
- Build 1 — Foundation, trust and legal pages (done): generator `build.py` (forked from the DryFlare engine), "Soot + Ember" design system, logo set and icons, 9 Pexels photos as WebP (2 used, 7 held), About (with "how a call works" illustration), Contact (form → Pages Function → Resend), Privacy, Terms, Disclaimer, Editorial Policy, Accessibility, 404; `_headers`, `_redirects`, manifest; audit 0 issues; FK 6.0–6.4; responsive clean at 360/768/1280/1440.
- Build 2 — Keyword research and site plan (done, approved 2026-11-19): plan doc https://claude.ai/artifact/5DcSVz4eh8dK1rEX8g8TCo; Semrush data in `research/01`–`05`; keyword map for home + 8 services, Wave 1 = top 50 cities (Nashville included), 12-guide blog map.
- Build 2b — Logo set and design system (done): design system artifact https://claude.ai/artifact/Y1stA843hy3x3heukjyA8n with tokens, brand book, 9 logo versions and 14 components; site CSS reads the new tokens.
- Build 3 — Home, services hub and 8 service pages (done): home (1,498 words), services hub, 8 service pages (1,103–1,304 words) per the keyword map; 10 Pexels photos; tables scroll on phones; audit 0 issues, FK 5.9–8.9.
- Build 4 — Locations hub, 50 state pages and DC (done): `states.py` + hand-written copy per state; ACS heating fuel, OpenFEMA fire declarations and USFA 2023 fire deaths in `research/07`–`09`; heating bar chart; 1,053–1,182 words per state.
- Build 5 — Guides hub, 12 guides and glossary (done): 12 guides (1,368–1,786 words) with branded images, 55-term glossary with auto-links, briefs in `docs/guide-briefs.md`.
- Build 6 — Wave 1 city pages, batch 1 (done): 25 cities (Denver to Salt Lake City) built by `metros.py`; city heating fuel and county FEMA fire data in `research/10`–`12`; city links on state pages, hub and home.

- Build 6b — Wave 1 city pages, batch 2 (done): cities 26–50; all 50 Wave 1 cities live; 134 pages, audit 0 issues.

## Archived — Build 6b detail
- **25 more city pages** (Wave 1 ranks 26–50): Baton Rouge, New York, Fort Worth, Nashville, Durham, Orlando, Philadelphia, Las Vegas, Indianapolis, Portland (OR), Omaha, Louisville, Cleveland, Aurora, Tucson, Boise, Madison, Reno, Miami, Wichita, Baltimore, Memphis, Pittsburgh, Long Beach and Gilbert. All 50 Wave 1 cities are now live.
- Copy in `scripts/metro_content/batch2.py`, with local fire history where it applies: the 2022 Fairmount rowhouse fire (Philadelphia), the 2022 Stricker Street vacant rowhouse fire (Baltimore), the Caughlin and Washoe Drive fires (Reno), the Aspen and Bighorn fires (Tucson), the 2016 Table Rock Fire (Boise), the 2020 Labor Day fires (Portland), e-bike battery fires and oil heat (New York).
- Home page now links nine major cities, Nashville included; nearby-city links now connect both batches.
- **Checks:** audit PASS 0 issues (134 pages); reading grade ≤ 9 and no repeated paragraphs; site audit clean (every city has 6+ inbound links); no overflow or console errors at 360/768/1280.

## Analytics
- Google Analytics 4: G-0VPH9EL4SF, on all pages (live domain only). Events: phone_call_click, generate_lead.
- Google Search Console and Bing Webmaster Tools: site and sitemap submitted (owner, 2026-12-14).

## Current — Build 7A-2 (complete, 2026-12-31)
- **Page 1/6 done:** Structural drying (`/services/water-removal-after-a-fire/structural-drying/`), target "structural drying" (880/mo). ~3,000 words vs 2,218 for the top measured competitor. Site total: 141 pages.
- **Page 2/6 done:** House fire cleanup (`/services/fire-damage-cleanup/house-fire-cleanup/`), target "house fire cleanup" (590/mo), room-by-room guide. ~2,700 words vs ~1,860. Site total: 142 pages.
- **Page 3/6 done:** Fire damage reconstruction (`/services/fire-damage-repair/fire-damage-reconstruction/`), target "fire damage reconstruction" (720/mo). ~2,300 words vs 851. Parent repair page retitled to avoid overlap. Site total: 143 pages.
- **Page 4/6 done:** Pack-out services (`/services/contents-cleaning/pack-out-services/`), target "pack out services" (260/mo). ~2,200 words vs 754. Parent contents page retitled to avoid overlap. Site total: 144 pages.
- **Page 5/6 done:** Smoke deodorization (`/services/smoke-odor-removal/smoke-deodorization/`), target "smoke deodorization" (480/mo), process and methods. ~2,300 words vs 1,581. Site total: 145 pages.
- **Page 6/6 done:** Smoke damage cleanup (`/services/smoke-damage-restoration/smoke-damage-cleanup/`), target "smoke damage cleanup" (2,400/mo), organized by light/moderate/heavy. ~2,270 words vs 1,239. Parent retitled. Site total: 146 pages.
- **Build 7A-2 complete (6/6).** Next: Build 7B (locations) or the remaining service plan pages, per owner.
- Semrush paused by owner; competitors found via Google results and measured in the browser.

## Previous — Build 7A-1 (2026-12-12): 6 new service pages
- **Pages:** Emergency Fire Damage Response, Water Removal After a Fire (target "fire and water damage restoration", 2.9K/mo), Insurance Claim Support ("fire damage insurance claim"), Kitchen/Electrical/Puff-Back Fire Restoration, Fire Damage Inspection and Assessment, and the first sub-service page, Emergency Board-Up (`/services/board-up-and-roof-tarping/emergency-board-up/`, 1.3K/mo).
- **Length set by competitors** (main-content words, ours vs ranking pages): emergency 1,852 vs 625–1,408; water 1,913 vs 1,888; insurance 1,900 vs 1,868; kitchen/electrical 1,796 vs 1,292; inspection 3,176 vs 3,164; emergency board-up 1,685 vs 206–1,651.
- **Images:** 6 new Pexels photos as WebP. **Links:** home, 5 service pages and 6 guides now point to the new pages. Services hub, footer and sidebar list all 13 services.
- **Checks:** audit PASS, FK 6.2–7.6, site audit clean, Lighthouse 100 on new pages, no overflow at 360–1280. Site total: 140 pages.

## Previous — Audit A1 (2026-12-11): review of all live pages
- Site is **live at https://sootmend.us** (Cloudflare). HTTPS, HSTS, security headers, real 404s, indexable, sitemap with 133 URLs.
- **Word count by SERP:** competitor pages were measured for 22 keywords (`research/17`, `research/18`), and the Semrush Writing Assistant was run on the home page (target 1,762 words). Content was added where rivals cover more: home (water, mold and belongings), soot removal (5-step DIY method), smoke odor removal (now also "smoke smell removal", plus a sprays and home remedies section), commercial (site containment), board-up, and the smoke damage and soot guides. The contents page title and H1 now include "Restoration".
- **Bug fixed:** illustration text was duplicated in inline SVGs. Figures are now picture files. Home mobile Lighthouse 96 → 100, TBT 230 → 30 ms.
- **Checks:** audit PASS, FK ≤ 9, site audit clean, Lighthouse 99–100 on every page type, 133 pages × 4 widths with no overflow or errors. Full report: `docs/SITE-AUDIT-2026-12-11.md`.
- **Open:** the placeholder phone 1-800-555-0199 is live, there is no analytics yet, and Search Console is not set up.

## Previous — Research session R1 (2026-12-11, no page changes)
- **Service list:** 23 fire damage service groups with micro- and nano-services (`research/14-service-taxonomy.md`).
- **Places with 5,000+ people:** 8,527 US places compared across the 2020 Census, ACS 2020–24 and PEP Vintage 2025 (`research/13-us-places-5000-plus.xlsx`).
- **Semrush service volumes:** 269 keywords, US database (`research/16-...csv`). Live pages already target most demand; strongest unbuilt sub-pages: smoke smell removal (3,600), smoke damage cleanup (2,400), emergency board up (1,300), structural drying (880), fire damage reconstruction (720). Adjacent trades (mold, duct cleaning, dryer vent, chimney) are mostly non-fire demand.
- **Service-page plan:** `research/15-service-page-plan.xlsx`, with 10 dedicated sub-pages, 5–6 new hubs and 43 guide topics.
- **Gaps found:** no sub-service pages; city pages list 6 sample ZIPs (not full lists) and 8–9 neighborhoods; state pages have no neighborhoods; no county pages; 50 of 8,527 places have pages.
- Site unchanged: 133 pages + 404.

## Coming
| Build | Scope | Needs from owner |
| --- | --- | --- |
| 7 (option B) | Locations: full ZIP lists and more neighborhoods on city pages, city lists on state pages, Wave 2 cities from the places workbook. | Choose A or B |
| 8+ | Cities 51–62, then suburbs scored from a second Semrush pull, 25 at a time, once 70%+ of Wave 1 is indexed. | Search Console access |
| Launch | Buy sootmend.us, Cloudflare Pages project, real toll-free number, email, Resend keys, Search Console + analytics. | Domain, number, email, Resend key |

## Open items
- **Phone number:** 1-800-555-0199 is in the 555-01xx range reserved for fiction and cannot receive calls. Owner will swap it after deployment: change `phone_display` / `phone_e164` in `src/site.json`, rebuild and push.
- **Domain:** buy sootmend.us soon (sootmend.com and sootmend.net also had no DNS records on 2026-11-19).
- **Email:** add to `src/site.json` once the domain is bought.
- **Resend env vars** for the contact form: `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL`.

## Deployment
- Cloudflare Pages (owner sets this up after the Build 2 push): connect `bobee1/FireDamageUSA`, branch `main`, framework preset None, no build command, build output directory `public`. `functions/` is picked up automatically for the contact form.
- Staging address `*.pages.dev` sends `X-Robots-Tag: noindex` (set in `_headers`) until sootmend.us is connected.

## How to build
```
python3 scripts/state_content/gen.py   # after editing state copy
python3 scripts/metro_content/gen.py   # after editing city copy
python3 scripts/make_post_images.py      # after adding or retitling a guide
python3 build.py                 # writes public/
python3 scripts/audit.py         # must print "PASS: 0 issues"
python3 scripts/readability.py   # reading grade <= 9, no repeated paragraphs
python3 scripts/siteaudit.py     # whole-site link, title, canonical, sitemap check
python3 scripts/make_logo.py src/static/img/brand && python3 scripts/make_brand_png.py   # after a logo change
```
