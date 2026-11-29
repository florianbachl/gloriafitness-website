# Dev handover: page implementation (phase 2 → 5)

For the agent implementing pages one by one (D40). Background: `dev-baseline.md`; specs: `specs/_ia.md`, `_templates.md`, `_dev-notes.md`; schema: `guidelines-seo-geo.md` §3; legal: `guidelines-legal.md` §2.3. Work from `gloriafitness/`. Never commit, push or deploy (coordinator does).

## 1. Commands
| Command | What |
|---|---|
| `npm install` | once (only `sharp` for images) |
| `node scripts/new-page.mjs <landing\|pricing\|location\|hub\|article> </url>` | new page from template + sitemap entry (`--date YYYY-MM-DD`, default today) |
| `npm run build` | fill partials, `{{termin}}`, `ifpage`, `aria-current`, CSS/JS `?v=` hash. Run after **every** edit to a page, partial, CSS or JS |
| `npm run check` | `build --check` + `scripts/check.mjs` → must be **0 errors** (warnings: title >60, meta outside 140–155) |
| `npm run images` / `-- --icons` | AVIF/WebP variants for new JPEGs in `public/img/`; placeholder square icons + `logo-square.png` |
| `npx serve public` | local preview (cleanUrls work) |
| Lighthouse | `CHROME_PATH=~/Library/Caches/ms-playwright/chromium-1254/chrome-mac-arm64/Google\ Chrome\ for\ Testing.app/Contents/MacOS/Google\ Chrome\ for\ Testing npx lighthouse http://localhost:3000/<path> --form-factor=mobile --chrome-flags="--headless=new" --view` (≥ 95 all four; current: 100/100/100/100 on `/` and Rücken) |
| Firebase emulator | `firebase emulators:start --only hosting --project demo-gf` (tests headers, cleanUrls, trailing slash) |

`firebase deploy` runs `build --check` + `check.mjs` as predeploy and aborts on errors.

## 2. New page workflow
1. Copy approved? Then `node scripts/new-page.mjs landing /krafttraining-50plus-wien` (article: `/ratgeber/<slug>`; hub: `/ratgeber` → `public/ratgeber.html`, IA §2: never `ratgeber/index.html`).
2. Fill every `[PLACEHOLDER: …]` slot from `copy/<slug>.md`. **Delete** sections/slots that have no approved copy or no photo; never leave a placeholder (check fails = deploy gate). Same for `{{…}}`.
3. Update head: `<title>`, description, og/twitter title+description (= title/meta). Canonical/og:url are prefilled (apex, no trailing slash).
4. Page JSON-LD (second `<script type="application/ld+json">`): fill names; FAQPage text **word for word** = visible answer; `dateModified` date = sitemap `<lastmod>` (check enforces). Global entities (`#business`, `#trainersgym`, `#gloria`, `#website`) come from the partial; only reference them by `{"@id": …}`.
5. `npm run build` → nav/footer links to the new page appear on **all** pages automatically (see §3). Then `npm run check`, preview mobile 390 px + desktop 1280 px, Lighthouse once per template.
6. Existing pages (index, Rücken, Frauen, Einsteiger) are still in the old single-`.prose` layout: rebuild their `<main>` from `scripts/templates/landing.html` sections, keep the partial markers and head, bump `dateModified` + lastmod.
7. Also update `llms.txt` (SEO §4.4) and, for W2, the home `#themen` tiles / `.topics` per `_ia.md` §6.

## 3. Partials (`scripts/partials/`, never edit between markers in pages)
`head.html` (icons, CSS, `.js` class) · `schema-site.json` (global graph, pretty JSON) · `header.html` · `footer.html` · `consent.html` (+ main.js/analytics.js). Markers: `<!--partial:NAME-->…<!--/partial:NAME-->`.
- `{{termin}}` → `#termin` if the page itself has `#calendly-embed`, else `/#termin` (hub, articles, utility).
- `<!--ifpage:/url-->A<!--else-->B<!--/ifpage-->` → A only if that page file exists. Waves/gates are therefore automatic: Preise, Ratgeber, WOS, 50P, SCS links and footer column 3 (Standorte → Ratgeber) switch on when the file exists. **Don't create a gated page (BS before legal sign-off) in `public/` early**, or it gets linked everywhere.
- `aria-current="page"` on nav/footer links to the current URL and `.is-current` on "Training" are added by the build.
- Footer "Stand: November 2026" lives in `footer.html` (sitewide), update when relevant.

## 4. Components (CSS in `public/css/style.css`, tokens only; live demo: open `gloriafitness/scripts/styleguide.html`)
- **C1/C2 nav**: in the header partial, nothing to do per page. JS: Enter/Space toggles, Esc closes + refocuses, outside click/focusout close; mobile panel Esc closes.
- **Breadcrumb (E5)**: `<nav class="breadcrumb" aria-label="Brotkrumen"><a href="/">Gloria Fitness</a> <span aria-hidden="true">›</span> <span aria-current="page">Preise</span></nav>`
- **Answer (E8)**: `<div class="answer"><p><strong>Auf einen Blick</strong></p><ul><li><b>Wo:</b> …</li></ul></div>`
- **Note (E6)**: `<aside class="note" role="note"><strong>Titel</strong> Text <ul><li>…</li></ul></aside>` (body size; never only inside `<details>`)
- **TOC (C3)**: `<nav class="toc" aria-labelledby="toc-h"><p class="eyebrow" id="toc-h">Inhalt</p><ol><li><a href="#h2-id">…</a></li></ol></nav>` (H2 ids, 4–8 entries)
- **Exercise (C4)**: `<article class="exercise" id="uebung-1" aria-labelledby="uebung-1-h"><div class="exercise-media"><figure><img …><figcaption>Start</figcaption></figure><figure>…Ende…</figure></div><span class="num">ÜBUNG 01</span><h3 id="uebung-1-h">…</h3><p class="exercise-meta">3 × 12 · Level</p><ol>…</ol>…</article>`; one image: `.exercise-media.single`.
- **Author (C5)**: `<aside class="author" aria-labelledby="author-h"><img … alt=""><div><p class="eyebrow">Über die Autorin</p><p class="author-name" id="author-h">Gloria Jeschko</p><p class="author-role">…</p><p>Bio</p><a class="textlink" href="/#ueber-mich">…</a></div></aside>`
- **Card media (E1)**: `<img class="card-media" …>` first child of `.card`.
- **Table (E4)**: `<table class="prose-table" tabindex="0"><caption>…</caption><thead><tr><th scope="col">…` ; own row `<tr class="own">`.
- **Figure (E7)**: `<figure><img …><figcaption>…</figcaption></figure>` inside `.prose`.
- **USt note (D9)**, after every price block: `<p class="fine">Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.</p>`
- Existing components unchanged (`.hero`, `.topics`, `.steps`, `.benefits`, `.faq-wrap`, `.book`, …): copy from templates.

## 5. Images and fallback convention
- New photo: JPEG ≤ 1600 px, new descriptive filename (images are cached 1 year: never overwrite), into `public/img/` (folders `ex/`, `ratgeber/`, `seiten/` are fine too, the script only scans `public/img/` top level: put them there or extend `IMG_DIR`), `npm run images`, paste the printed `<picture>` snippet, fill `sizes` (table in `scripts/README.md`) and `alt` (≤ 125 chars).
- Only the LCP image (landing/location hero) gets `fetchpriority="high"` and no `loading`; everything else `loading="lazy" decoding="async"`. Articles/pricing/hub: H1 is LCP, no preload/fetchpriority. Always `width`/`height` = original size.
- **No photo yet**: hero → keep the fallback `<picture>` from the template (existing real photos, `_photo-shotlist.md` §3); exercise → delete `.exercise-media`, keep `<!-- IMG EX-xx-A/B pending -->`; preview cards, lead figures, SCS map → delete the element. No grey boxes, no "Foto folgt".
- `picture{display:block}` is global; wrapping an `<img>` in `<picture>` doesn't change layout.

## 6. Schema locations
- Global graph: `scripts/partials/schema-site.json` (SEO §3.2 + D13/D14: hours on `#trainersgym`, no Rehabilitation; inline `hasOfferCatalog` `#angebote` without Semi-Private offer). Geo is verified (Stadt Wien OGD + OSM), `sameAs`/GBP URL omitted until the owner provides it. Edit there only, then build.
- Per-template page graphs: in `scripts/templates/*.html` (SEO §3.4 landing, §3.5 pricing OfferCatalog with UnitPriceSpecification, §3.6 article, §3.7 SCS Place/Service, §3.8 hub CollectionPage). Home: SEO §3.3 (WebPage `about` business; offers already global).
- Article `isPartOf` → `/ratgeber#webpage` (cross-page refs are allowed by check). Health pages add `citation` = visible Quellen.

## 7. Check rules worth knowing (`scripts/check.mjs`)
Errors: placeholders `[PLACEHOLDER|VERIFY|QUELLE|SCS-STANDORT]` or `{{…}}`; title/meta missing or duplicate; ≠ 1 `<h1>`, `#main`, `.skip`; > 1 `#calendly-embed`, any on `/ratgeber*` (D11); canonical/og:url ≠ apex clean URL (noindex pages: none); hreflang present; JSON-LD invalid or `@id` refs to this page/global unresolved; business entity differs between pages; broken internal links/anchors (incl. `/#id` on other pages); `<img>` without width/height/alt, missing srcset files, > 1 `fetchpriority=high`; missing partials, unversioned CSS/JS; sitemap: page missing, URL without file, noindex listed, `<priority>`, lastmod ≠ `dateModified`; `www.gloriafitness` anywhere; dead `llms.txt` links.

## 8. Gotchas
- Root-absolute paths only (`/img/…`, `/css/…`); relative paths break under `/ratgeber/`.
- Calendly lazy-loads (IntersectionObserver ~1000 px or tap on a `#termin` link). Keep `.calendly-inline-widget` height (CLS). CTA tracking: any href ending `#termin` → `cta_click` (with `data-pos`, `target`), `calendly.com/` links → `calendly_link_click`. Give every CTA a `data-pos` (`_flows.md` §3.2).
- Booking section `#termin` is page content (H2 varies), not a partial. Articles/hub: no booking embed, CTA to `/<landing>#termin`.
- `trailingSlash:false` (fixed key) and cleanUrls verified in the emulator; `/x/` → 301 `/x`.
- Caching: HTML 5 min browser / 1 day CDN (purged on deploy); CSS/JS 1 year immutable (hash via build); images 1 year. Forgetting `npm run build` after CSS/JS edits = check error.
- Datenschutz §5 still says Calendly loads "beim Aufruf der Seite" (D21: wording comes with the legal copy round). PostHog config unchanged (D27).
- Icons/`logo-square.png` are placeholders (soft upscale of the 192 px mark) until a designed square icon exists (`ICON_SRC` in `images.mjs`, run with `--icons --force`).
- Copy-only check warnings now: meta lengths on existing pages, Einsteiger title 62 chars. They disappear with the new copy.
- Styleguide (`scripts/styleguide.html`) is a static snapshot of header/footer; regenerate is not automatic (cosmetic).
