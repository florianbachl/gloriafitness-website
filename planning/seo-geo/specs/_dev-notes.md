# Developer notes (UX/PM → dev)

Owner: UX/PM · v1 (2026-11-28). Read with `_ia.md`, `_templates.md` (component CSS specs C1–C5, E1–E8), `guidelines-seo-geo.md` §3–4 (schema, technical SEO) and `guidelines-legal.md` §2.3 (note placement). Constraints (BRIEF §5): no frameworks, no web fonts, no new third parties, Lighthouse mobile ≥ 95, LCP < 2.0 s, CLS < 0.05.

---

## 1. Shared header/footer across 19 HTML files

**Requirement:** header, footer, consent banner and the `<head>` boilerplate are byte-identical on every page, except for these per-page variables:

| Variable | Values |
|---|---|
| `aria-current="page"` | on the matching nav/submenu/footer link |
| `.is-current` on `.nav-sub-btn` | training pages only |
| CTA `href` | `#termin` on pages with the booking section (Home, 5 training pages, KOS, SCS) · `/#termin` everywhere else (hub, articles, utility) |
| Wave flags | W1: no "Ratgeber" nav item, submenu with 3 items, footer column 3 = "Standorte" · W2: full nav and footer (`_ia.md` §3–4) · SCS link only after D17 |
| `<title>`, meta, canonical, OG, JSON-LD | per page (SEO §4.1, §4.8, §3) |

**Recommendation (no runtime JS, no framework):** a small dev-time sync script kept out of `public/` (e.g. `tools/sync-partials.mjs`, Node built-ins only). It replaces everything between markers such as `<!-- @header -->…<!-- /@header -->` with `tools/partials/header.html` and fills the variables above from a page map (`tools/pages.json`: slug, type, wave, hasBooking). Run it before every deploy and commit the generated HTML. The deployed files stay plain static HTML.
- **Do not** inject the header/footer with client-side JS: it hurts SEO (nav links invisible to some crawlers), CLS and the no-JS fallback.
- Firebase Hosting has no SSI. A build step that only copies files is fine; the brief owns that "shared partial strategy" decision, and this is the UX requirement for it.
- Add a CI-style check (part of the script): every page has exactly one `<h1>`, one `#main`, one `.skip`, and at most one `#calendly-embed`.

### 1.1 Header markup (structure, labels fixed by `_ia.md` §3)
```html
<a class="skip" href="#main">Zum Inhalt springen</a>
<header class="site-nav">
  <div class="container nav-inner">
    <a class="logo" href="/" aria-label="Gloria Fitness – Startseite"><img src="/img/logo.png" width="497" height="78" alt="Gloria Fitness Logo"></a>
    <a class="btn nav-cta" href="#termin" data-pos="nav-mobile">Termin</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" aria-label="Menü öffnen"><span class="bars" aria-hidden="true"><i></i><i></i></span></button>
    <nav class="menu-links" id="menu" aria-label="Hauptnavigation">
      <div class="nav-group">
        <button class="nav-sub-btn" type="button" aria-expanded="false" aria-controls="nav-training">Training</button>
        <ul class="nav-sub" id="nav-training">
          <li><a href="/rueckenschmerzen-training-wien">Rückenschmerzen &amp; Haltung</a></li>
          <li><a href="/krafttraining-fuer-frauen-wien">Krafttraining für Frauen</a></li>
          <li><a href="/krafttraining-wechseljahre-osteoporose-wien">Wechseljahre &amp; Osteoporose</a></li>   <!-- W2 -->
          <li><a href="/krafttraining-50plus-wien">Training ab 50</a></li>                                    <!-- W2 -->
          <li><a href="/personal-training-einsteiger-wien">Einstieg ohne Erfahrung</a></li>
        </ul>
      </div>
      <a href="/personal-training-kosten-wien">Preise</a>
      <a href="/ratgeber">Ratgeber</a>                                                                         <!-- W2 -->
      <a href="/#ueber-mich">Über mich</a>
      <a href="/#studio">Standorte</a>
      <a class="btn" href="#termin" data-pos="nav">Kennenlerntermin</a>
    </nav>
  </div>
</header>
```
- `.menu-links` changes from a flex of `<a>` to a flex of mixed children. Existing selectors `.menu-links a:not(.btn)` still match the top-level links and the submenu links, and the C1 rules override them for `.nav-sub a` on desktop.
- The submenu is a `ul` of links, **not** `role="menu"` (disclosure pattern, not an ARIA menu).

### 1.2 Footer markup
4 columns per `_ia.md` §4. Column 1 uses `<address>` with the exact NAP string (SEO §5.1). The footer `h2`s keep the existing style. Add `aria-label="Fußzeile"` only if a `<nav>` is used inside the footer (optional; the lists alone are fine).

## 2. Hosting / config (blocking, verified live 2026-11-28)
> Status check (later on 2026-11-28): the working tree already has `"trailingSlash": false` in `firebase.json` and the apex canonical in `index.html`. Items 1–2 are in progress; verify on the live host after deploy.

1. `firebase.json`: replace `"trailingSlashBehavior": "REMOVE"` with **`"trailingSlash": false`**. Today `/impressum/` returns 404. After deploy, verify that `/ratgeber/` → 301 → `/ratgeber`.
2. **Canonical host = apex `https://gloriafitness.at`** (SEO §4.1). Today www 301s to the apex while every canonical, og:url, sitemap entry and schema `@id` says `www`. Fix it in all files plus `sitemap.xml`, `robots.txt` and `llms.txt`.
3. Remove hreflang tags (SEO §4.1). On the 404: no canonical/og:url, `noindex,follow`.
4. Cache headers: add `avif|svg|webmanifest` to the long-cache rule. Version CSS/JS URLs (`?v=YYYYMMDD`) on each deploy, because 30-day caching plus a changed stylesheet means stale styles otherwise (SEO §4.6).
5. File layout: `ratgeber.html` + `ratgeber/<slug>.html`. Images under `/img/ex/` (exercises), `/img/ratgeber/` (article leads), `/img/seiten/` (heroes). All paths root-absolute.
6. Gated pages (BS before legal sign-off, SCS before D17) are **not deployed** (no noindex drafts on the live host).

## 3. JavaScript changes (`js/main.js`, keep it vanilla, small)
| # | Change | Why |
|---|---|---|
| J1 | Disclosure for `.nav-sub-btn`: toggle `aria-expanded`; Escape closes and returns focus to the button; click outside and `focusout` of `.nav-group` close it. When the mobile panel closes, also collapse the submenu | C1 |
| J2 | Mobile menu: Escape closes the panel and returns focus to `.menu-btn` (missing today) | WCAG 2.1.2 / usability |
| J3 | Tracking: fire `cta_click` for any `href` that **ends with** `#termin` (today only an exact `#termin` match, so `/#termin` and `/<landing>#termin` from the articles are lost), and for links containing `calendly.com/` (waitlist event). Keep `data-pos` (scheme in `_flows.md` §3.2) | funnel (timeline §6.1) |
| J4 | **Lazy-load Calendly** with IntersectionObserver (`rootMargin: '600px'`) on `#calendly-embed`, or on the first click of a `#termin` CTA, whichever comes first. Keep the reserved height (CLS). Datenschutz §5 currently says the calendar loads "beim Aufruf der Seite": tell legal so the sentence still matches (loading later is more privacy-friendly) | biggest perf lever (SEO §4.7) |
| J5 | Nothing else. TOC, exercise blocks, author box and notes are static HTML/CSS with no JS | |

## 4. New CSS (all in `css/style.css`, tokens only; about 2–3 KB unminified)
| ID | Selector(s) | Spec |
|---|---|---|
| C1 | `.nav-group`, `.nav-sub-btn`, `.nav-sub`, current state | `_templates.md` §2 C1 |
| C2 | `.nav-cta` + hide `.js .menu-links .btn` < 1000 px + logo 140 px < 400 px | C2 |
| C3 | `.toc` | C3 |
| C4 | `.exercise`, `.exercise-media`, `.exercise-meta`, figure/figcaption, `.exercise .num` (extend the `.card .num` selector) | C4 |
| C5 | `.author`, `.author-name`, `.author-role` | C5 |
| E1 | `.card-media` | exercise preview cards |
| E2 | `.footer-inner` 2×2 at ≥ 700 px, `2fr 1fr 1fr 1fr` at ≥ 1000 px; `.footer address{font-style:normal}` | |
| E3 | `.eyebrow{color:var(--blue)}` (was `#2579b4`, which is 4.26:1 on tint and **fails AA**) | a11y fix |
| E4 | `.prose-table caption`, optional `tr.own td` | |
| E6 | **`.note{font-size:1rem;color:var(--ink)}`** (legal §2.3 #5), `.note ul` | legal |
| E7 | `.prose figure`, `.prose figcaption` | |
| E8 | `.answer ul`, `.answer li` | "Auf einen Blick" |
| — | Optional cleanup: replace the inline `style=""` in the current pages (`max-width:560px`, `margin-top:2em`, `font-size:1.4rem`) with classes, e.g. `.price.small-price`. Nice to have, not required | |

No other new components. Anything else must reuse the existing classes (`_templates.md` §1). If a copy deck seems to need a new pattern, ask UX first.

## 5. Accessibility requirements (WCAG 2.2 AA)
- **Landmarks:** one `header`, `nav[aria-label=Hauptnavigation]`, `nav[aria-label=Brotkrumen]`, `nav.toc[aria-labelledby]`, `main#main`, `footer`. Notes are `aside role="note"`, the author box is `aside[aria-labelledby]`.
- **Headings:** exactly one H1. No skipped levels (H2 → H3). TOC and eyebrow labels are not headings. Card and exercise names are H3 under their section H2.
- **Disclosure (C1):** `<button>` with `aria-expanded` + `aria-controls`; operable with Enter, Space and Escape; visible focus (the existing `:focus-visible` outline). Not hover-only.
- **Focus not obscured (2.4.11):** the sticky header is 68/84 px and `scroll-padding-top:84px` exists. Check that anchor jumps (`#termin`, TOC targets) and focused elements don't hide under the header on mobile (68 px), and lower the value to `scroll-padding-top:76px` below 1000 px if needed.
- **Target size (2.5.8):** buttons/links ≥ 24 × 24 px (aim for 44). `.nav-cta` min-height 44 px. Breadcrumb links: give them `padding:4px 0` so the line height reaches 24 px.
- **Contrast:** apply E3 (eyebrow). Check `.fine`/`.muted` (#5d6c75 ≥ 4.8:1 on all backgrounds, OK) and `.book` text on navy (OK). Health notes at body size (E6).
- **Images:** every content image has `width`/`height`, meaningful `alt` (≤ 125 chars, SEO §4.6), decorative = `alt=""` (author box photo). Exercise `figcaption` "Start"/"Ende" in text, never conveyed by image alone.
- **Tables:** `<caption>`, `th scope`, and for horizontally scrolling `.prose-table` add `tabindex="0"` + an accessible name (caption) so keyboard users can scroll.
- **FAQ:** `details/summary` (existing). Legal-required notes are **never** only inside `details` (legal §2.3 #4).
- **Motion:** the chevron rotation is disabled under `prefers-reduced-motion`.
- **Language:** `lang="de-AT"` on every page. External links in Quellen get no `target="_blank"` (if used, add a hidden "(öffnet neues Fenster)" hint).
- **Calendly iframe:** set `title="Terminbuchung Kennenlerngespräch"` on the iframe after load (Calendly's default title is generic). The `noscript` fallback and the `tel:`/`mailto:` alternatives stay.
- **Test:** keyboard-only pass on each template (T1–T6) at 360 px and 1280 px; VoiceOver iOS on the mobile menu; axe/Lighthouse a11y = 100 target.

## 6. Images and performance
- `<picture>` AVIF → WebP → JPEG, `srcset` 480/768/1080/1600 w with correct `sizes`. LCP image ≤ 100 KB, `fetchpriority="high"`, preloaded **only** on the page where it is the LCP (heroes on desktop). Articles: H1 text is the LCP, so no preload. All others `loading="lazy" decoding="async"`.
- Existing JPEGs carry EXIF orientation (sips reads 1400×1050 for portrait files). **Strip/apply EXIF rotation when re-encoding**, so AVIF/WebP aren't rotated wrongly.
- Static maps (IMG-SH-03, IMG-SCS-02): self-hosted OSM renders + "© OpenStreetMap-Mitwirkende" (SEO §5.4). No map iframe.
- Missing photos at launch: exercise blocks ship without `.exercise-media` (comment `<!-- IMG EX-xx pending -->`). Preview-card sections are dropped. Heroes use the fallback from `_photo-shotlist.md` §3. No grey boxes, no "Foto folgt".
- Calendly lazy load (J4). The Ratgeber has no Calendly (D11).

## 7. Schema and head
Implement per SEO §3 (one `@graph` per page, apex `@id`s), with these legal overrides:
- D13: `knowsAbout`/`hasCredential` without Rehabilitation/Trainingstherapie.
- D14: studio hours on the `#trainersgym` Place, not on the business.
- No `valueAddedTaxIncluded`.
- SCS = `Place` via `availableAtOrFrom`, no logo/brand/sameAs.

FAQPage text must equal the visible answer word for word (legal §2.3 #6). Schema types per page are listed in each `specs/<slug>.md`.

## 8. Per-wave QA checklist (in addition to timeline §1.3 and SEO §4.10)
- [ ] `grep -rn "\[PLACEHOLDER\|\[VERIFY\|\[SCS-STANDORT" gloriafitness/public` → 0
- [ ] No link from a deployed page to an undeployed URL (W1 → W2 pages, BS gate, SCS/D17). Crawl with a link checker.
- [ ] Header/footer identical (diff the partial regions across all files).
- [ ] Every price block has the USt note; every SCS mention has the FITINN short form; SCS price block has the full FITINN sentence at body size.
- [ ] Health notes are placed per legal §2.3 (above the first content H2 / before the first exercise), at body size.
- [ ] One `#calendly-embed` max per page; none on `/ratgeber*`.
- [ ] Lighthouse mobile ≥ 95 (all 4) on one page per template T1–T6; CLS < 0.05.
- [ ] Keyboard + screen-reader smoke test of nav (C1/C2) on mobile and desktop.
- [ ] `/impressum/` and `/ratgeber/` → 301 to no-slash; www → apex.
