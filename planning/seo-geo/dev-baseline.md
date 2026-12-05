# Dev baseline and technical foundation (phase 1)

Author: developer agent · 2026-11-28 · Scope: `gloriafitness/public/`, `gloriafitness/firebase.json`, `gloriafitness/scripts/`. No page copy changed.

## 1. Performance baseline

Method: Lighthouse 13.6 (`npx lighthouse`, mobile preset, simulated 4G throttling, headless Chrome for Testing 1254) against a local static server (`npx serve`). Third-party scripts (Calendly, PostHog) loaded live. Note that `serve` sends no cache headers, so the cache audit is not meaningful locally.

| Page | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | TTI | Transfer |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` **before** | 94 | 96 | 77 | 100 | 0.8 s | **3.2 s** | 10 ms | 0 | 4.2 s | **4,342 KiB** (32 req) |
| `/` **after** | **100** | 96 | **100** | 100 | 0.8 s | **1.4 s** | 30 ms | 0 | 2.8 s | **282 KiB** (16 req) |
| `/rueckenschmerzen-training-wien` before | 100 | 96 | 77 | 100 | 0.8 s | 0.8 s | 20 ms | 0 | 3.2 s | 3,824 KiB |
| `/rueckenschmerzen-training-wien` after | 100 | 96 | **100** | 100 | 0.8 s | 0.8 s | 40 ms | 0 | 2.7 s | 222 KiB |

Breakdown for `/` before → after: Calendly + Stripe 3,602 KiB → 0 (loaded only when needed), first-party images 524 KiB → 65 KiB, PostHog 201 KiB → 201 KiB (unchanged), HTML/CSS/JS ~16 KiB.

### Findings (before)
- **LCP element** `/`: hero `<img src="/img/gloria-portrait.jpg">` (1050×1400, 257 KB JPEG, shown at 372 px wide). Lighthouse: ~170 KB wasted per photo. On the landing pages the LCP element is the text `h1`/lead (no hero image).
- **Calendly loaded eagerly on every page** (`main.js` injected `widget.js` on load): ~3.6 MB (booking JS 1.8 MB, CSS 1.3 MB, Stripe 294 KB). It set third-party cookies (`_cfuvid`, Stripe `m`), which caused BP 77 (third-party-cookies + inspector issues) and TTI 4.2 s.
- **PostHog**: `array.js` 127 KB + lazy chunks surveys.js (50 KB), dead-clicks (9 KB), web-vitals (7 KB), exception-autocapture (7 KB). Loaded via `defer`, so it doesn't block render. Most of the "unused JS 114 KiB" comes from here.
- Render-blocking: only `style.css` (3.7 KB gz, ~110–150 ms est.). No web fonts. Inlining isn't worth it at the current LCP. Reconsider only if LCP on real 4G exceeds 2.0 s.
- A11y 96 (unchanged, **design decision needed, see §7**): `.eyebrow` `#2579b4` on `--cream`/`--tint` has a contrast of 4.30/4.26:1 (AA needs 4.5:1). The breadcrumb link is not distinguishable from the surrounding text (no underline, contrast 1.03:1 against the text).
- Live hosting: HSTS is already sent by Firebase (`max-age=31556926`). HTML had `max-age=3600`, CSS/JS/images had 30 days and no versioning, so a CSS change could stay stale for up to 30 days.

## 2. Image pipeline
- `gloriafitness/scripts/images.mjs` (sharp, devDependency in `gloriafitness/package.json`) creates `<name>-480|800|<orig≤1200>.avif|webp`. It never upscales, auto-orients from EXIF (the studio photos are stored rotated, orientation 6) and keeps the Display-P3 ICC profile, so colours match the JPEGs. Originals are kept as the `<img src>` fallback. Manifest: `scripts/images.json`. Docs: `gloriafitness/scripts/README.md`.
- Sizes: portrait 257 KB JPEG → AVIF 15/29/42 KB (480/800/1050). Studio 373 KB → AVIF 21/46/77 KB.
- `index.html`: four `<picture>` elements with AVIF + WebP `srcset` and `sizes` derived from the CSS grid. Only the hero has `fetchpriority="high"` (no lazy). The others have `loading="lazy" decoding="async"`. The old JPEG `<link rel=preload>` was removed: it would have caused a double download with `<picture>`, and the hero `<img>` is found early by the preload scanner anyway.
- CSS: `picture{display:block}` (layout identical to the bare `<img>` before; verified).

## 3. NAP / schema
- The shared site entity now comes from one partial (`scripts/partials/schema-site.json`) on **all 7 pages** (before: only 4, impressum/datenschutz/404 had none). It holds `#business`, `#gloria` and `#website` with identical `@id`s. Page JSON-LD only references them. `check.mjs` fails if the entity differs between pages.
- `#business`: `address` = Margaretenstraße 87, 1050 Wien, AT. `geo` 48.19035, 16.35729. `hasMap` = Google Maps search link. **Opening hours are not on the business** (legal veto, guidelines-legal §5.4 / audit row 34). They sit on `location: {"@type":"Place","name":"Trainer's Gym", address, geo, hasMap, openingHoursSpecification Mo–Su 06:00–22:00}`. SCS is modelled as a `Place` "FITINN, Westfield Shopping City Süd (Level 1)", 2334 Vösendorf, inside `areaServed` (no second LocalBusiness, no logo/brand/sameAs).
- **Geo verified** from two independent sources: Stadt Wien OGD address service (`Margaretenstraße 87`, AdressID 10066754): 48.190345, 16.357294. OpenStreetMap node "Trainer's Gym" (fitness_centre, Margaretenstraße 87): 48.19037, 16.35729. They are within ~3 m of each other.
- `#gloria` (legal, blocking): `knowsAbout` no longer contains "Rehabilitation" or "Trainingstherapie". New list: Personal Training, Krafttraining, Krafttraining für Frauen, Krafttraining bei Rückenbeschwerden, Krafttraining in den Wechseljahren, Krafttraining ab 50, Gesundheitsorientiertes Krafttraining, Gesundheitsförderung, Prävention, Sportwissenschaft. The credential is now "Masterstudium Sportwissenschaft" (coordinator wording; legal audit row 2 suggests "Master of Science (MSc) Sportwissenschaft", which depends on the BSc/MSc question in §7). The visible copy still mentions Rehabilitation (about block and Rücken page). That is for the copywriter.
- Impressum/Datenschutz/404 `WebPage` nodes now have an `@id` and `inLanguage`. Price markup is untouched (Kleinunternehmerin: no `valueAddedTaxIncluded`).
- Footer (all pages): new first Kontakt item `<address>` with a Maps link: "Trainer's Gym / Margaretenstraße 87, 1050 Wien" (+51 px footer height; the only visible change). The home "Route anzeigen" link now searches for the full address (visible text unchanged). `llms.txt` Standort now includes the street.

## 4. Shared partials (chosen approach)
Build-time injection in place, with zero dependencies (`scripts/build.mjs`). Pages in `public/` stay the source *and* the deploy output. Marker comments `<!--partial:NAME-->…<!--/partial:NAME-->` get their content from `scripts/partials/` (head, schema-site, header, footer, consent+scripts). `{{asset:…}}` adds a content-hash `?v=`, which lets CSS/JS be cached for a year as immutable. The build is idempotent, and `build.mjs --check` fails if any page is stale. I chose this over a src→dist build because it needs no change to the Firebase `public` dir and no second copy of the pages, and the files stay plain, hand-editable HTML. Recursive over subfolders, so `/ratgeber/<slug>` is supported. Verified: rendered output is pixel-identical to before on all 7 pages at 390/820/1280 px (Playwright + pixelmatch, footer excluded: 0 px diff on 6 pages; `/` differs only inside the re-encoded photos), and element positions are identical.

## 5. Hosting / headers (`firebase.json`)
- **Bug fixed:** `"trailingSlashBehavior": "REMOVE"` is not a Firebase key and was silently ignored. Live, `https://gloriafitness.at/impressum/` returns **404**. Replaced with `"trailingSlash": false`. Verified in the hosting emulator: `/impressum/` → 301 `/impressum`, `/ratgeber/` → 301 `/ratgeber`.
- **cleanUrls with nested pages verified** (emulator): `ratgeber/foo.html` → `/ratgeber/foo` 200; `/ratgeber/foo.html` and `/ratgeber/foo/` → 301 `/ratgeber/foo`. The hub works as `ratgeber.html` **or** `ratgeber/index.html` (both serve `/ratgeber`; don't create both).
- Caching: HTML (regex for paths without an extension or ending in `.html`) `public, max-age=300, s-maxage=86400` (the CDN is purged on every deploy). CSS/JS `max-age=31536000, immutable` (versioned via `?v=`). AVIF/WebP/JPEG 1 year (rule: new photo = new filename). PNG/ICO/SVG/manifest 7 days. robots/sitemap/llms.txt keep the Firebase default (1 h).
- Security headers added: `Permissions-Policy: camera=(), microphone=(), geolocation=(), usb=()` and `Cross-Origin-Opener-Policy: same-origin-allow-popups`. nosniff, Referrer-Policy and X-Frame-Options are kept. HSTS comes from Firebase.
- `predeploy`: `build --check` + `check.mjs`. A deploy aborts on errors.
- **CSP not enabled (proposal only).** Test it first as `Content-Security-Policy-Report-Only` on a preview channel (`firebase hosting:channel:deploy csp-test`). The inline `.js` class snippet needs a hash, and the hash must be recomputed if the snippet changes:
  ```
  default-src 'self'; script-src 'self' 'sha256-<hash of the inline snippet>' https://assets.calendly.com https://eu-assets.i.posthog.com;
  style-src 'self' 'unsafe-inline' https://assets.calendly.com; img-src 'self' data: https:; font-src 'self' data: https://assets.calendly.com;
  connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com https://calendly.com; frame-src https://calendly.com;
  frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'
  ```
  Risk: Calendly/PostHog change their asset hosts without notice, and a broken booking widget costs leads. Recommendation: enable only after a week of clean report-only logs.

## 6. QA tooling
`npm run check` = `build.mjs --check` + `scripts/check.mjs` (zero dependencies). It covers the checks listed in `scripts/README.md`, including `/ratgeber/…` paths, relative links, cross-page fragment links (`/#angebote`), `@id` reference integrity, sitemap ↔ files ↔ noindex, `llms.txt` links, and `[PLACEHOLDER]`/`[VERIFY]` tokens (warning; `--strict` fails). Current result: **0 errors, 3 warnings** (meta description length: 404 = 33, impressum = 67, krafttraining-fuer-frauen = 171 characters; copy, not fixed). I tested it against a deliberately broken nested `ratgeber/` page and it caught all the injected faults.

## 7. Open items for the coordinator
1. ~~www vs apex~~ **Done (D18):** the apex `https://gloriafitness.at` is canonical. All canonicals, og:url, hreflang, sitemap `<loc>`, the robots.txt Sitemap line, llms.txt, schema `@id`/`url` and the visible Impressum line now use the apex. `check.mjs` fails if `www.gloriafitness` appears anywhere in `public/`. Keep the www → apex 301 (the http://www 2-hop chain is Firebase-managed; acceptable).
2. **Datenschutz §5 wording (D21: left to the copy/legal round):** "Der Kalender wird beim Aufruf der Seite geladen" is no longer accurate. Calendly now loads only when the booking section comes within ~1000 px of the viewport, or when a "#termin" button is tapped or focused (or on a direct `#termin` link). Suggested: "…wird geladen, sobald Sie zum Terminbereich scrollen oder einen Termin-Button antippen". The consent banner text is still correct.
3. ~~Contrast~~ **Done (D19):** `.eyebrow` `#2579b4` → `#1f6ea6` (5.0:1 on cream/tint, 5.3:1 on paper). `.breadcrumb a` now has a subtle underline (1 px, `text-underline-offset:3px`, 40 % blue, full colour on hover). Lighthouse A11y is now 100 on `/` and `/rueckenschmerzen-training-wien`.
4. Impressum says "Inhaberin: Gloria Jeschko, **B.Sc.**" while schema and copy say MSc (legal audit row 5). Impressum/Datenschutz also spell the town "**Leopoldsorf**" (likely "Leopoldsdorf"). Owner should confirm both. I didn't touch them (legal copy).
5. ~~Icon~~ **Done as a PLACEHOLDER (D20):** `img/app-icon-192.png` and `img/app-icon-512.png` are the existing mark (`icon-192.png`, 192×102) trimmed and centred on `--paper` at 78 % of the edge. The 512 version is upscaled from 192 px and slightly soft. Generator: `npm run images -- --icons` (`scripts/images.mjs`, `ICON_SRC`). The manifest and apple-touch-icon point to the new files, and the old `icon-192.png` stays as the source. **Replace with a designed square icon (≥ 512 px source) when available**, by pointing `ICON_SRC` at it and running with `--force`.
6. (D21: owner decision pending, untouched) Optional PostHog savings (~60 KB JS): `disable_surveys: true` if surveys aren't used, and `capture_dead_clicks: false`. This is an analytics decision, so not changed.
7. Studio section text still reads "Trainer's Gym · 1050 Wien" without the street. That's for the copy.

## 8. Sitemap / dates (D18, guidelines-seo-geo §4.2)
- `<priority>` removed. `<lastmod>` = the real date of the last substantive change, from git history, and equal to the WebPage `dateModified`. `/` 2026-11-11 (sections reordered, real photos; `dateModified` moved from 11-07 to 11-11). `/datenschutz` 2026-11-11 (rewritten). Landing pages and `/impressum` 2026-11-07 (their 11-11 commits only touched shared footer/consent). `dateModified` was added to the Impressum/Datenschutz WebPage nodes. Today's technical changes (NAP footer, schema, images) are not counted as substantive.
- `check.mjs` now also fails if: `<priority>`/`<changefreq>` is present, `<lastmod>` is missing or not YYYY-MM-DD, an indexable page has no `<url>#webpage` node, or `dateModified` (date part) ≠ sitemap `<lastmod>`. When copy ships, bump both together.
- Lighthouse mobile after D18–D20: `/` 100/100/100/100 (LCP 1.4 s), `/rueckenschmerzen-training-wien` 100/100/100/100 (LCP 0.8 s).
