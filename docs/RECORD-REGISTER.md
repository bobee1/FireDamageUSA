# SootMend — Record Register

A dated log of every step. Newest entries at the bottom. Status: Done / In progress / Planned.

| # | Date | Build | Step | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | 2026-11-16 | Plan | Nationwide fire damage build plan written | Done | Claude doc "Nationwide Fire Damage Local Services Site — Build Plan"; Semrush: 13 core terms ≈ 251,300 searches/mo |
| 2 | 2026-11-19 | 1 | Read site criteria and blog criteria docs | Done | Rules applied to every page |
| 3 | 2026-11-19 | 1 | Brand names checked with DNS (Cloudflare DoH) | Done | No records: sootmend.us/.com/.net, ashtohome, cindercall, sootlift, emberrestore, sootswift; firemend.com taken |
| 4 | 2026-11-19 | 1 | Brand chosen: SootMend, domain sootmend.us | Done | Short, fire-specific, unused name; .us per owner |
| 5 | 2026-11-19 | 1 | Owner decisions recorded | Done | Own-business routing; 24/7; 10+ years; owner Anjam Javed; toll-free 1-800-555-0199 |
| 6 | 2026-11-19 | 1 | GitHub repo connected | Done | github.com/bobee1/FireDamageUSA (was empty) |
| 7 | 2026-11-19 | 1 | Generator forked from DryFlare engine and adapted | Done | `build.py`; modules for locations/guides optional until later builds |
| 8 | 2026-11-19 | 1 | Design system "Soot + Ember" | Done | Soot #211c1b, ember #c42b20, accent #b3261e, clean #2f6b5a; contrast checked |
| 9 | 2026-11-19 | 1 | Logo, app icons, favicon, social image | Done | `scripts/make_logo.py`, `scripts/make_brand_png.py` |
| 10 | 2026-11-19 | 1 | Pexels photos downloaded, cropped 3:2, converted to WebP | Done | IDs 10252682, 10252687, 12736402, 16931595, 16931859, 19832605, 25490577, 27639887, 4127692; 1200 + 800 px; all < 180 KB |
| 11 | 2026-11-19 | 1 | Sources checked for safety steps | Done | American Red Cross (stay out until fire officials clear the home), USFA "After the Fire" (report number, insurer), EPA (24–48 h drying) |
| 12 | 2026-11-19 | 1 | Trust and legal pages written | Done | About, Contact, Privacy, Terms, Disclaimer, Editorial policy, Accessibility, 404 |
| 13 | 2026-11-19 | 1 | "How a call works" SVG illustration | Done | Horizontal on desktop, vertical on phones |
| 14 | 2026-11-19 | 1 | Contact form endpoint | Done | `functions/api/lead.js` (Resend; needs env vars) |
| 15 | 2026-11-19 | 1 | Audit fixes | Done | Audit now ignores inline SVG `<title>`; 3 meta descriptions shortened |
| 16 | 2026-11-19 | 1 | Audit + readability + site audit | Done | 0 issues; FK 6.0–6.4 (legal exempt); home `/` pending (Build 3) |
| 17 | 2026-11-19 | 1 | Responsive check 360/768/1280/1440 | Done | No overflow, no console errors, menu works |
| 18 | 2026-11-19 | 1 | STATUS.md + record register written; committed and pushed | Done | Branch `main` |
| 19 | 2026-11-19 | 2 | Owner confirmed ANSI/IICRC S700 claim; phone kept until after deployment; owner hosts after Build 2 push | Done | |
| 20 | 2026-11-19 | 2 | Semrush: 60 service keywords (volume, CPC, KD, intent) | Done | `research/01-service-keywords.csv` (600 units) |
| 21 | 2026-11-19 | 2 | Semrush: 100 city terms + 20 state terms | Done | `research/02-city-demand.csv`, `03-state-terms.csv`; 62 cities ≥110/mo; states mostly 0–480 |
| 22 | 2026-11-19 | 2 | Semrush: question keywords (fire damage, smoke damage, house fire, soot) + 30 guide terms | Done | `research/04-guide-keywords.csv` |
| 23 | 2026-11-19 | 2 | Semrush top-10 SERPs: fire damage restoration, smoke damage restoration, smoke odor removal, fire damage restoration denver | Done | `research/05-competitors.csv` |
| 24 | 2026-11-19 | 2 | Competitor pages read: SERVPRO (~4,500–5,000 words), PuroClean (~3,500 unique), BELFOR | Done | Term list for service pages (soot types, S700, HEPA, fogging, hydroxyl, ozone, lead/asbestos, ALE) |
| 25 | 2026-11-19 | 2 | Site plan doc written for owner approval | Done | https://claude.ai/artifact/5DcSVz4eh8dK1rEX8g8TCo |
| 26 | 2026-11-19 | 2 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 27 | 2026-11-19 | 2 | Owner approved the site plan; Nashville included in Wave 1 | Done | Plan doc decision updated |
| 28 | 2026-11-19 | 2b | Logo set extended: stacked, mono and mono-mark versions | Done | `scripts/make_logo.py` |
| 29 | 2026-11-19 | 2b | Design system artifact created: tokens, brand book, logos, 14 components, cover | Done | https://claude.ai/artifact/Y1stA843hy3x3heukjyA8n |
| 30 | 2026-11-19 | 2b | Site CSS reads the new tokens (hero-glow, hero-ink, focus-on-dark, radius-btn) | Done | Audit 0 issues after rebuild |
| 31 | 2026-11-19 | 2b | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 32 | 2026-11-19 | 3 | Home page written (1,498 words, 7 FAQs, house-fire zones illustration) | Done | `src/pages/index.html` |
| 33 | 2026-11-19 | 3 | Services hub written (scenario table, hiring checklist) | Done | `src/pages/services/index.html` |
| 34 | 2026-11-19 | 3 | 8 service pages written per keyword map; 10 Pexels photos as WebP | Done | `src/pages/services/` |
| 35 | 2026-11-19 | 3 | Build: tables wrapped in scroll box for phones; future-module blocks dropped until built | Done | `build.py` |
| 36 | 2026-11-19 | 3 | Checks: audit 0 issues, FK 5.9–8.9, site audit clean, responsive 360/768/1280 | Done | — |
| 37 | 2026-11-19 | 3 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 38 | 2026-11-19 | 4 | Data pulled: ACS heating fuel, OpenFEMA fire declarations, USFA 2023 fire deaths | Done | `research/07`–`09` |
| 39 | 2026-11-19 | 4 | `states.py` state page generator (facts table, heating bar chart, risk text, insurance and licensing) | Done | `states.py` |
| 40 | 2026-11-19 | 4 | Hand-written copy for 50 states + DC (risks, why, problems, tips, insurance note, FAQ) | Done | `scripts/state_content/` → `src/states/content/` |
| 41 | 2026-11-19 | 4 | Locations hub with region grid and national patterns table; Pexels photo 942560 | Done | `src/pages/locations/index.html` |
| 42 | 2026-11-19 | 4 | Checks: audit 0 issues, FK ≤ 9, no duplicate paragraphs, site audit clean, responsive 360/768/1280 | Done | 70 pages |
| 43 | 2026-11-19 | 4 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 44 | 2026-11-19 | 5 | Blog rules re-read; Semrush top-10 SERPs for 12 guide keywords; briefs written | Done | `docs/guide-briefs.md` |
| 45 | 2026-11-19 | 5 | New primary sources opened (NAIC, MIA, United Policyholders, EPA PM/ash/IAQ, NCI soot) | Done | Cited in guides |
| 46 | 2026-11-19 | 5 | `blog.py` module, 55-term glossary, guides hub and glossary page | Done | `src/glossary.json`, `src/pages/blog/index.html`, `src/pages/glossary.html` |
| 47 | 2026-11-19 | 5 | 12 guides written (1,368–1,786 words) with branded featured images | Done | `src/pages/blog/`, `src/static/img/blog/` |
| 48 | 2026-11-19 | 5 | Inbound links: helpful guides on service and state pages, sidebar, home page | Done | — |
| 49 | 2026-11-19 | 5 | Checks: audit 0 issues, FK ≤ 9, site audit clean, responsive 360/768/1280 | Done | 84 pages |
| 50 | 2026-11-19 | 5 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 51 | 2026-11-19 | 6 | Wave 1 list fixed (top 50 by Semrush demand; KC = Missouri, Portland = Oregon); metadata for all 50 | Done | `src/metros/meta.json` |
| 52 | 2026-11-19 | 6 | Data: ACS heating fuel for 50 cities; OpenFEMA fire declarations by county | Done | `research/10`–`12` |
| 53 | 2026-11-19 | 6 | `metros.py` city page generator | Done | `metros.py` |
| 54 | 2026-11-19 | 6 | Hand-written copy for cities 1–25 | Done | `scripts/metro_content/batch1.py` |
| 55 | 2026-11-19 | 6 | City links on state pages, locations hub and home page | Done | — |
| 56 | 2026-11-19 | 6 | Checks: audit 0 issues, FK ≤ 9, site audit clean, responsive 360/768/1280 | Done | 109 pages |
| 57 | 2026-11-19 | 6 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 58 | 2026-11-19 | 6b | Hand-written copy for cities 26–50 (Nashville included) | Done | `scripts/metro_content/batch2.py` |
| 59 | 2026-11-19 | 6b | Home page links nine cities; nearby links span both batches | Done | — |
| 60 | 2026-11-19 | 6b | Checks: audit 0 issues, FK ≤ 9, site audit clean, responsive 360/768/1280 | Done | 134 pages |
| 61 | 2026-11-19 | 6b | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 62 | 2026-12-11 | R1 | Full fire damage service list: 23 service groups with micro- and nano-services | Done | `research/14-service-taxonomy.md` |
| 63 | 2026-12-11 | R1 | US places with 5,000+ people: 8,527 places; 2020 Census vs ACS 2020–24 vs PEP Vintage 2025 | Done | `research/13-us-places-5000-plus.xlsx` |
| 64 | 2026-12-11 | R1 | Semrush bulk volumes (US) for 269 service keywords, 3 runs in the built-in browser | Done | `research/16-service-keywords-semrush-2026-12-11.csv` |
| 65 | 2026-12-11 | R1 | Service-page plan: 23 hubs scored; 10 dedicated sub-pages, 43 guides, adjacent trades flagged | Done | `research/15-service-page-plan.xlsx` |
| 66 | 2026-12-11 | R1 | Gap review: 0 sub-service pages; city pages show 6 sample ZIPs and 8–9 neighborhoods; no county pages | Done | STATUS.md "Coming" table |
| 67 | 2026-12-11 | R1 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 68 | 2026-12-11 | A1 | Semrush SERP top 10 for 22 target keywords (browser); SWA run on home (8.2/10, target 1,762 words) | Done | `research/18-semrush-serp-top10-2026-12-11.json` |
| 69 | 2026-12-11 | A1 | Competitor word counts: 31 ranking pages, main content only | Done | `research/17-competitor-word-counts.csv` |
| 70 | 2026-12-11 | A1 | Content by SERP: home, soot removal, smoke odor (+ smoke smell), board-up, commercial, contents title/H1, 2 guides | Done | `src/pages/` |
| 71 | 2026-12-11 | A1 | Bug: duplicated inline SVG figure text on home and About moved to /img/illus/ picture files | Done | Home mobile Lighthouse 96 → 100 |
| 72 | 2026-12-11 | A1 | Checks: on-page SEO crawl, live headers/404/redirects, Lighthouse, 133 pages x 4 widths, audit PASS, FK ≤ 9 | Done | `docs/SITE-AUDIT-2026-12-11.md` |
| 73 | 2026-12-11 | A1 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 74 | 2026-12-12 | 7A-1 | Owner chose Build 7A, split into two parts of 6 pages each | Done | — |
| 75 | 2026-12-12 | 7A-1 | Semrush SERP top 10 for 6 target keywords; competitor pages measured (word count, terms) | Done | `research/17`, `research/18` (`_build7a1`) |
| 76 | 2026-12-12 | 7A-1 | 6 Pexels photos cropped 3:2, WebP 1200 + 800 px (all < 110 KB) | Done | IDs 6811501, 3013676, 7731332, 13630440, 8293667, 12562603 |
| 77 | 2026-12-12 | 7A-1 | 5 new service hubs: emergency response, water removal, insurance claim support, kitchen/electrical/puff-back fires, inspection | Done | `src/pages/services/` |
| 78 | 2026-12-12 | 7A-1 | First sub-service page: emergency board-up under board-up and roof tarping; build supports sub-services | Done | `src/services.json`, `build.py` |
| 79 | 2026-12-12 | 7A-1 | Internal links from home, 5 service pages and 6 guides to the new pages | Done | — |
| 80 | 2026-12-12 | 7A-1 | Audit rule: service length now set per page from competitors (cap 3,300) | Done | `scripts/audit.py` |
| 81 | 2026-12-12 | 7A-1 | Checks: audit PASS, FK 6.2–7.6, site audit clean, 139 pages x 4 widths, Lighthouse 100 | Done | 140 pages |
| 82 | 2026-12-12 | 7A-1 | STATUS.md and register updated; committed and pushed | Done | Branch `main` |
| 83 | — | 7A-2 | Next 6 pages: roof tarping service, structural drying, fire damage reconstruction, house fire cleanup, pack-out services, + 1 | Planned | Next build |
| 84 | 2026-12-14 | Google Analytics 4 (G-0VPH9EL4SF) added to all pages via /js/ga.js; loads only on sootmend.us; events: phone_call_click, generate_lead; CSP updated for Google tag hosts | Analytics |
| 85 | 2026-12-31 | Build 7A-2 page 1/6: /services/water-removal-after-a-fire/structural-drying/ — target "structural drying" (880/mo, Semrush Dec 11). ~3,000 words vs competitors 2,218 (Prime Restoration) and ~850 (United Water Restoration); PuroClean and Anchor blocked. Pexels 4756489 as WebP. In-text links to EPA, IICRC S500, Nashville.gov, NC HPO, USFA. Linked from parent, emergency response, cleanup, repair, commercial and restoration-process guide. | Content |
| 86 | 2026-12-31 | Build 7A-2 page 2/6: /services/fire-damage-cleanup/house-fire-cleanup/ — target "house fire cleanup" (590/mo). Google results overlap with "fire damage cleanup" and lean to homeowner guides, so the page is a room-by-room cleanup guide; parent H2 renamed so only the new page targets the term. ~2,700 words vs Redfin ~1,860 and USU Extension ~1,850 (both incl. sidebars); Angi blocked. Pexels 28576631 as WebP. In-text links to USU Extension, EPA, USDA FSIS, Colorado CDPHE, Washington DOH, AirNow, USFA. Linked from parent, after-a-fire checklist, soot-on-walls and smoke-smell guides. | Content |
| 87 | 2026-12-31 | Build 7A-2 page 3/6: /services/fire-damage-repair/fire-damage-reconstruction/ — target "fire damage reconstruction" (720/mo). Google results differ from "fire damage repair" (dedicated rebuild pages vs repair guides), so a separate page; parent retitled "Fire Damage Repair: Framing, Roofing & Drywall" and H1 "Fire Damage Repair" so only the new page targets reconstruction. ~2,300 words vs Restoration 1 national 568 and Waukegan 851; SERVPRO guide redirects to hub, JLC behind a bot check (not bypassed). Pexels 8829878 as WebP. In-text links to USDA Forest Service, STRUCTURE magazine, Big I, Progressive, IBHS, City of Round Rock, USFA. Linked from parent, home, inspection, insurance support, restoration-process and homeowners-insurance guides. | Content |
| 88 | 2026-12-31 | Build 7A-2 page 4/6: /services/contents-cleaning/pack-out-services/ — target "pack out services" (260/mo). Google results for the bare term are mostly shipping/moving (FedEx, UPS); restoration intent measured on "contents pack out" results. Parent retitled "Contents Cleaning & Restoration After a Fire" so only the new page targets pack-out. ~2,200 words vs SERVPRO 754 and Restoration 1 590. Pexels 4971253 as WebP. In-text links to R&R magazine (2), NAIC (2), Wisconsin OCI, USFA. Linked from parent, emergency response, insurance support, house fire cleanup, reconstruction. | Content |
| 89 | 2026-12-31 | Build 7A-2 page 5/6: /services/smoke-odor-removal/smoke-deodorization/ — target "smoke deodorization" (480/mo). Google results differ from "smoke odor removal" (pro/technical trade sources vs DIY tips), so a process-focused page; URL uses smoke-deodorization instead of the plan's deodorization-methods. ~2,300 words vs SERVPRO smoke-smell guide 1,581; R&R behind bot check (not bypassed, read via fetch for facts), Jon-Don cert error. Pexels 4176610 as WebP. In-text links to R&R (2), EPA, NIST, Texas A&M AgriLife, JLC. Linked from parent, smoke damage, specialty fires, ozone guide, smoke-smell guide. | Content |
| 90 | 2026-12-31 | Build 7A-2 page 6/6: /services/smoke-damage-restoration/smoke-damage-cleanup/ — target "smoke damage cleanup" (2,400/mo). Partial overlap with "smoke damage restoration" results (Angi, Rainbow, PuroClean); cleanup results lean to hands-on guidance, so page is organized by severity (FEMA Marshall Fire MAT wipe test: light/moderate/heavy). Parent retitled "Smoke Damage Restoration After a Fire". ~2,270 words vs Restoration 1 1,239 and 1-800 Water Damage 959; BELFOR page 404. Pexels 4098936 as WebP (chosen over a surgical-mask photo that contradicted respirator advice). In-text links to FEMA MAT guide, United Policyholders, EPA, Colorado CDPHE, UC ANR. Linked from parent, what-is-smoke-damage guide, house fire cleanup. | Content |
| 91 | 2026-12-31 | Build 7A-2 complete: 6 sub-pages (structural drying, house fire cleanup, fire damage reconstruction, pack-out services, smoke deodorization, smoke damage cleanup). Parents retitled to avoid keyword overlap: fire damage repair, contents cleaning, smoke damage restoration. Site total 146 pages. | Build |
