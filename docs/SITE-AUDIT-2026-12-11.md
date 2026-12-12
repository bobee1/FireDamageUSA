# SootMend site audit — 2026-12-11

Scope: the 133 live pages on https://sootmend.us (home, 8 services, 51 state pages, 50 city pages, 12 guides, glossary, company and legal pages). Checked against: keyword targets, competitor word counts and terms, on-page SEO, live hosting, speed and devices.

## How it was measured

- **Keywords and SERPs:** Semrush Keyword Overview (US) in the browser. Top-10 URLs for 22 target keywords are saved in `research/18-semrush-serp-top10-2026-12-11.json`.
- **Semrush SEO Writing Assistant:** this works for one document on the trial plan. It was used for the home page: score 8.2/10, target length **1,762 words** against our 1,452, and the term "restore your property" was missing.
- **Competitor word counts:** 31 ranking pages opened in the browser. Main content only, with navigation, header, footer and forms removed. Saved in `research/17-competitor-word-counts.csv`. Some sites block automated visits (ServiceMaster, Rainbow, GEICO: HTTP 403), so those were skipped.
- **Our pages:** measured with the same method on the built HTML.
- **Speed:** Lighthouse 12 (mobile and desktop) on home, a service, a state, a city and a guide page.
- **Devices:** all 133 pages at 360, 390, 768 and 1280 px, checking overflow, console errors and image attributes.

## Word count vs. competitors

Word count should follow the topic. Use what the ranking pages cover and the terms they share, not one fixed length for every page.

| Page | Keyword (US vol / KD) | Ours before → after | Ranking pages (words) | Verdict |
|---|---|---|---|---|
| Home | fire damage restoration (110K / 35%) | 1,321 → 1,494 | 625 · 1,803 · 6,995 (SWA target 1,762) | Was short. A section on water, mold and belongings was added |
| Soot removal | soot removal (1.0K / 18%) | 1,251 → 1,404 | 2,656 (ATI how-to). The SERP is mostly DIY | A 5-step DIY method was added, plus when to stop |
| Smoke odor removal | smoke odor removal (5.4K / 47%) | 1,319 → 1,465 | SERP is 6/10 products, plus Reddit and Quora | Now also targets "smoke smell removal" (3.6K). A section on sprays and home remedies was added |
| Fire damage cleanup | fire damage cleanup (8.1K / 16%) | 1,395 | 352 · 1,910 | OK |
| Smoke damage restoration | smoke damage restoration (9.9K / 21%) | 1,419 | 730 · 924 · 1,174 | OK (already longer than rivals) |
| Board-up & tarping | fire board up (1.9K / 25%) | 1,253 → 1,301 | 779 · 1,010 | OK. Structural integrity, entry points and fencing were added |
| Contents | contents cleaning (210) / contents restoration (590) | 1,227 | 1,205 · 1,270 | Length OK. Title and H1 now say "Restoration" (the bigger term) |
| Fire damage repair | fire damage repair (8.1K / 17%) | 1,248 | SERP is half Yelp and Angi, the rest local pages | OK |
| Commercial | commercial fire damage restoration (3.6K / 18%) | 1,238 → 1,378 | 720 · 2,542 | A section on site containment and staying open was added |
| City (Houston/Phoenix/Denver) | fire damage restoration + city (260–720) | 1,033–1,086 | 545 · 664 · 748 · 1,265 · 1,277 · 1,355 | Length OK. Rivals add office details and local reviews, which we can't use (no reviews rule) |
| State pages | fire damage restoration + state (~20) | 1,053–1,182 | No stored SERP; almost no demand | Keep as hubs. Do not lengthen |
| What to do after a house fire | 590 / 29% | 1,452 | 1,097 (SERVPRO) | OK |
| Restoration process | 880 / 29% | 1,323 | 363 (SERVPRO) | OK |
| Clean soot off walls | 480 / 20% | 1,269 | 790 (SERVPRO) | OK |
| What is considered smoke damage | 70 / 3% | 1,398 → 1,544 | 1,651 (BELFOR) | A "what to throw away" section was added |
| What is soot | 4.4K / 43% | 1,414 | 1,527 (BELFOR) | "Incomplete combustion" was added |

Finding: before this audit, every service page had 14 H2s and 1,227–1,419 words. That one template length did not match the SERPs, which run from 350 to 7,000 words. Pages now differ by what each SERP needs.

## Keyword targeting findings

- **Smoke odor removal:** Google shows products and DIY for this term. A service page is unlikely to reach the top 10 nationally. The page now also targets "smoke smell removal" and covers the DIY question, and city pages carry the local intent.
- **Soot removal:** the SERP is how-to content. The service page now answers the DIY question directly.
- **Fire damage repair** and **fire damage cleanup** return the same restoration pages as the home keyword. Google treats them as near-synonyms. Keep anchors consistent so the home page stays the main page for "fire damage restoration".
- **State keywords** have about 20 searches a month. State pages work as link hubs, not as ranking targets.

## Technical SEO (all 133 pages)

- Titles, meta descriptions and H1s: unique on every page. One H1 per page.
- Canonicals point to `https://sootmend.us/...` on every page. The sitemap lists all 133 pages and has no extra URLs.
- No broken internal links and no orphan pages. Every city page has 6 or more inbound links.
- JSON-LD parses on every page, and every page has an og:image.
- Short titles on Privacy (25 characters) and Terms (27): acceptable for legal pages.
- The locations hub has 177 links: acceptable for a hub.

## Live hosting (sootmend.us, checked in browser)

- HTTPS with HSTS. CSP, nosniff and frame-deny headers are present.
- A missing page returns a real 404. `/home` and slash-less URLs redirect.
- No `X-Robots-Tag: noindex` on sootmend.us, so the site is indexable. robots.txt and the sitemap (133 URLs) are reachable.
- Images are cached for 1 year (immutable) and JS for 1 day. HTML revalidates.
- **Gap:** no analytics script on the live pages. The CSP already allows Cloudflare Web Analytics. This needs the owner's site token.

## Bugs fixed

- **Duplicate figure text:** the home and About illustrations were two inline SVGs (wide and narrow), so crawlers read every label twice. They are now external SVG files in a `<picture>` element with alt text. As a result, home mobile Lighthouse went from 96 to 100 and Total Blocking Time from 230 ms to 30 ms.
- **Audit script:** now accepts illustration SVGs from `/img/illus/`.

## Speed (Lighthouse, after fixes)

| Page | Mobile perf | Desktop perf | LCP (mobile) | CLS | Page weight |
|---|---|---|---|---|---|
| Home | 100 | 100 | 1.7 s | 0 | ~110 KB |
| Service | 99 | 100 | 1.9 s | 0 | 148 KB |
| State | 99 | 100 | 1.3 s | 0 | 52 KB |
| City | 100 | 100 | 1.1 s | 0 | 51 KB |
| Guide | 100 | 100 | 1.4 s | 0 | 70 KB |

Accessibility, Best Practices and SEO scored 100 on every page tested.

## Devices

All 133 pages were checked at 360, 390, 768 and 1280 px. There was no horizontal overflow, no console errors, and no images missing alt text or width and height.

## Open items (need the owner)

1. Real toll-free number. 1-800-555-0199 is still a placeholder, and the site is now live.
2. Analytics token (Cloudflare Web Analytics) and Google Search Console.
3. Semrush Guru plan (optional). This would allow running the Writing Assistant on every page for exact targets.
