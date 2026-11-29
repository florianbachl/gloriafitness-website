# Page templates (section blueprints)

Owner: UX/PM · v3 (2026-11-28; D7–D17, `guidelines-legal.md` §2.3 placement rules and `guidelines-seo-geo.md` §2 applied. Where SEO and legal differ, legal wins, per D5). Every template is built from the **existing** components in `css/style.css`. Genuinely new components are marked **NEW** (C1–C5) and specced in §2. Small extensions of existing components are marked **EXT** (E1–E7). Breakpoints are the existing ones: base = mobile, `≥700px` tablet, `≥1000px` desktop.

Section notation: `S# · component (classes) · background · purpose`. Backgrounds alternate paper → cream/tint → paper… Two adjacent sections never share a tinted background. `.book` (navy) is always the last section before the footer, except on Home.

---

## 1. Component inventory (existing, reuse as is)

| Component | Classes | Used for |
|---|---|---|
| Header/nav | `.site-nav .nav-inner .logo .menu-btn .bars .menu-links` | all pages (extended by C1, C2) |
| Hero | `.hero .hero-grid .eyebrow h1 .intro .hero-actions .btn .textlink .trust .hero-photo` | Home, landing, location |
| Page head | `.page-head .breadcrumb .prose .eyebrow h1 .lead` | pricing, hub, articles, utility |
| Answer box | `.answer` | GEO short answer on every content page |
| Cards / pricing | `.grid.three .card(.featured) .num .price small .tag .fine` | prices, exercise previews (E1) |
| Intro call | `.intro-call` (sage strip, text + link/button) | in-body CTA strip, article CTAs |
| Topic tiles | `.topics` (ul > li > a > strong + span) | topic grid, related links, hub article lists |
| Benefits | `.benefits .benefit` | 3 reasons / "Das bringt dir" |
| Steps | `.steps .step` (ol, auto-numbered 01 02 03) | process "So läuft's ab" |
| About | `.about-grid .about-photo .quals .quote` | trainer section |
| Studio | `.studio-grid .studio-photos .address` | location/Anfahrt |
| FAQ | `.faq-wrap` + `details.q` (or `details.q` inside `.prose`) | FAQ |
| Note | `.note` | medical/legal notes, red flags |
| Prose | `.prose` (max 720px) `.prose-table` | long text, tables, comparison tables |
| Booking | `.book#termin .calendly-box #calendly-embed .contact-alt` | booking (commercial pages only) |
| Footer | `.footer .footer-inner` | all pages (extended by E2) |
| Consent | `.consent` | all pages, unchanged |

Notes:
- A comparison table is **not** a new component. `.prose-table` covers it, with E4 adding caption and keyboard scroll.
- The byline is **not** new. It is `<p class="fine">` under the H1.

---

## 2. New components (minimal)

### C1 NEW Nav submenu (disclosure) "Training ▾"
**Why new:** the current nav is a flat list. Five topic pages as flat items would overflow the desktop row and double the mobile panel. No existing component expands or collapses.
```html
<div class="nav-group">
  <button class="nav-sub-btn" type="button" aria-expanded="false" aria-controls="nav-training">Training</button>
  <ul class="nav-sub" id="nav-training">
    <li><a href="/rueckenschmerzen-training-wien">Rückenschmerzen &amp; Haltung</a></li> …
  </ul>
</div>
```
CSS (tokens only):
- `.nav-group{position:relative}`
- `.nav-sub-btn`: reset button (`background:none;border:0;font:inherit;color:inherit;cursor:pointer`), `font-weight:600`. Mobile: `display:flex;justify-content:space-between;align-items:center;width:100%;min-height:44px;padding:12px 0;border-bottom:1px solid var(--line);font-size:1rem`, to match `.menu-links a`. Chevron via `::after` (7×7 px, `border-right/bottom:1.5px solid currentColor`, `rotate(45deg)`, open state `rotate(-135deg)`; no transition under `prefers-reduced-motion`).
- `.nav-sub{list-style:none;margin:0;padding:0 0 0 16px}`; `.js .nav-sub{display:none}`; `.js .nav-sub-btn[aria-expanded=true]+.nav-sub{display:block}`.
- ≥1000: `.nav-sub-btn{width:auto;padding:0;border:0;font-size:.85rem}`. `.nav-sub{position:absolute;top:calc(100% + 14px);left:-20px;min-width:270px;background:var(--paper);border:1px solid var(--line);padding:6px 20px;box-shadow:0 8px 30px rgba(20,40,60,.10)}` (same shadow family as `.consent`). `.menu-links .nav-sub a{display:block;padding:11px 0;border-bottom:1px solid var(--line);font-size:.9rem}`, last item without border.
- Current state: `.menu-links a[aria-current=page], .nav-sub-btn.is-current{color:var(--blue)}`.

JS (in `main.js`, about 20 lines): toggle `aria-expanded`; close on Escape (return focus to the button), outside click, and `focusout` leaving `.nav-group`. Closing the mobile panel also collapses the group. No hover behaviour.

### C2 NEW Compact header CTA `.nav-cta` (mobile only)
**Why new:** the existing nav `.btn` sits inside the collapsible panel. The mobile header row needs an always-visible small button (see `_flows.md` §3.1).
```html
<a class="btn nav-cta" href="#termin" data-pos="nav-mobile">Termin</a>   <!-- placed between .logo and .menu-btn -->
```
CSS: `.nav-cta{display:none}`; below 1000: `.js .nav-cta{display:inline-flex;margin-left:auto;margin-right:10px;min-height:44px;padding:10px 14px;font-size:.85rem}`; `.js .menu-links .btn{display:none}`. ≥1000: `.nav-cta{display:none!important}`, `.menu-links .btn` visible again. Below 400px: `.logo img{width:140px}`.

### C3 NEW Table of contents `.toc` (articles; optional on long landing pages)
**Why new:** `.note` looks like a warning and carries "Hinweis" semantics. `.topics` is a tile grid for page links. A TOC is an in-page `nav` landmark with a compact numbered list.
```html
<nav class="toc" aria-labelledby="toc-h">
  <p class="eyebrow" id="toc-h">Inhalt</p>
  <ol><li><a href="#uebungen">…</a></li> … </ol>
</nav>
```
CSS: `.toc{background:var(--white);border:1px solid var(--line);padding:18px 20px;margin:24px 0}` · `.toc .eyebrow{margin-bottom:.4rem}` · `.toc ol{margin:0;padding-left:20px;font-size:.95rem}` · `.toc li{margin:6px 0}` · `.toc a{color:var(--blue);text-decoration:none}` · `.toc a:hover{text-decoration:underline}`. Same on desktop (inside `.prose`, not sticky). Rules: H2-level entries only, 4–8 entries, each anchor = H2 `id` (lowercase ascii slug).

### C4 NEW Exercise block `.exercise`
**Why new:** no existing component pairs two images (start/end position) with numbered instructions. `.card` is a flex pricing card whose `ul` is styled for features, and `.step` has no media.
```html
<article class="exercise" id="uebung-1" aria-labelledby="uebung-1-h">
  <div class="exercise-media">
    <figure><img src="/img/ex/ex-01-a.jpg" width="800" height="800" loading="lazy" alt="…"><figcaption>Start</figcaption></figure>
    <figure><img src="/img/ex/ex-01-b.jpg" width="800" height="800" loading="lazy" alt="…"><figcaption>Ende</figcaption></figure>
  </div>
  <span class="num">ÜBUNG 01</span>
  <h3 id="uebung-1-h">[Name]</h3>
  <p class="exercise-meta">[Sätze × Wiederholungen] · [Level]</p>
  <ol>[3–5 Schritte]</ol>
  <p><b>Ziel:</b> [Muskelgruppe]</p>
  <p><b>Häufige Fehler:</b> …</p>
  <p><b>Leichter / schwerer:</b> …</p>
</article>
```
CSS: `.exercise{border-top:1px solid var(--line);padding:24px 0 8px}` · `.exercise-media{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px}` · `.exercise figure{margin:0}` · `.exercise img{width:100%;aspect-ratio:1;object-fit:cover;background:var(--tint)}` · `.exercise figcaption{font-size:.72rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-top:6px}` · `.exercise .num` gets the same rule as `.card .num` (extend that selector) · `.exercise h3{margin:6px 0 4px}` · `.exercise-meta{font-size:.85rem;color:var(--muted)}` · `.exercise ol{padding-left:20px}`.
Layout: stacked (media row, then text) on **all** breakpoints. Inside the 720px `.prose` column the two squares are about 356px each on desktop and about 156px each on a 360px phone.
Single-image variant (static holds such as Einbeinstand): one `figure` with `.exercise-media` set to `grid-template-columns:1fr` and max-width 50% on ≥700.
**Missing photo rule (launch, matches the timeline QA gate "image placeholders must be real neutral images"):** if an exercise photo is not shot yet, drop the whole `.exercise-media` div and leave `<!-- IMG EX-xx-A/B pending -->`. The block works as text only, and no grey boxes or "Foto folgt" go live. Heroes and other non-exercise slots fall back to the existing real photos listed in `_photo-shotlist.md`.

### C5 NEW Author / expert box `.author` (E-E-A-T)
**Why new:** `.about-grid` is a full-width section with a 420px photo, too heavy to repeat inside a 720px article column. `.note` and `.answer` carry other semantics.
```html
<aside class="author" aria-labelledby="author-h">
  <img src="/img/gloria-autorin.jpg" width="192" height="192" loading="lazy" alt="">
  <div>
    <p class="eyebrow">Über die Autorin</p>
    <p class="author-name" id="author-h">Gloria Jeschko</p>
    <p class="author-role">[Qualifikationszeile]</p>
    <p>[Bio 2 Sätze]</p>
    <a class="textlink" href="/#ueber-mich">[Linktext]</a>
  </div>
</aside>
```
CSS: `.author{display:grid;grid-template-columns:72px 1fr;gap:16px;align-items:start;background:var(--tint);border-top:2px solid var(--blue);padding:20px;margin:2em 0}` · `.author img{width:72px;height:72px;object-fit:cover}` · `.author-name{font-family:Georgia,"Times New Roman",serif;font-size:1.25rem;margin:0 0 2px}` · `.author-role{font-size:.85rem;color:var(--muted);margin-bottom:.6em}` · `.author p:last-of-type{margin-bottom:12px}` · ≥700: `grid-template-columns:96px 1fr`, img 96px. The image is decorative (`alt=""`) because the name follows directly. Do not claim "medizinisch geprüft": there is no medical reviewer.

### Extensions (EXT, not new components)
- **E1 `.card` with media**: `.card-media{width:100%;aspect-ratio:1;object-fit:cover;margin:0 0 16px}` for exercise preview cards on landing pages (`.grid.three`).
- **E2 Footer 4 columns**: `.footer-inner` at ≥700 `grid-template-columns:1fr 1fr`, at ≥1000 `2fr 1fr 1fr 1fr`. `.footer address{font-style:normal}`.
- **E3 Eyebrow contrast fix**: `.eyebrow{color:var(--blue)}` replaces `#2579b4`. The old value measures 4.26:1 on `--tint` and 4.31:1 on `--cream`, which fails AA for 11.8px text. `--blue` reaches 4.74 / 4.79 / 5.22 (white). The visual change is barely visible.
- **E4 `.prose-table` a11y**: tables get `<caption>` + `th scope`. Scrollable tables get `tabindex="0"`. CSS: `.prose-table caption{text-align:left;font-weight:700;color:var(--ink);padding:0 0 8px}`. Optional own-offer highlight: `.prose-table tr.own td{background:var(--sage)}` (pricing comparison only).
- **E5 Breadcrumb current item**: `<span aria-current="page">` with no visual change, plus an `aria-hidden` separator.
- **E6 `.note` as `<aside role="note">`** with a leading `<strong>` title, and optionally `ul` inside (`.note ul{margin:.5em 0 0;padding-left:20px}`). **Legal §2.3 #5 overrides the current small grey text:** `.note{font-size:1rem;color:var(--ink)}` (was `.9rem` / `#4b5c66`). Background and border stay. This applies sitewide, existing pages included.
- **E8 `.answer` with list** ("Auf einen Blick"): `.answer ul{margin:.4em 0 0;padding-left:20px}` · `.answer li{margin-bottom:4px}` · optional leading `<p><strong>Auf einen Blick</strong></p>`. No new component; SEO §2.2 requires the block on every landing page.
- **E7 Figures in prose**: `.prose figure{margin:1.6em 0}` · `.prose figcaption{font-size:.82rem;color:var(--muted);margin-top:6px}`.

---

## 3. Templates

### T1 Home
**Mobile**
| S | Component | Bg | Purpose / change vs. today |
|---|---|---|---|
| 0 | header (C1, C2) | paper | new nav |
| 1 | `.hero` | paper | keep. Intro rewritten answer-first (who, what, where, from what price). Trust list 3 items |
| 2 | `#angebote` `.intro-call` + `.grid.three` cards + `.fine` (USt note, D9) + **new text link → pricing page** | cream | keep cards. Add the USt note and the link "alle Preise & Rechenbeispiele". The section H2 must not contain "Kosten" |
| 3 | `#themen` `.topics` (6 tiles) | paper | expand 3 → 5 training pages + 6th tile "Preise & Pakete" → KOS. W1: RUE, FRA, EIN, KOS (4 tiles, 2×2 on tablet). W2 adds WOS, 50P. Tile titles are `strong`, never H2 (timeline §2.1 #3) |
| 4 | `#ueber-mich` `.about-grid` | tint | keep |
| 5 | `#ablauf` `.steps` | cream | keep |
| 6 | `#studio` → Anfahrt section (SEO §5.3 order), `.studio-grid` | paper | Trainer's Gym: full address, owner-approved hours sentence, Anfahrt `[VERIFY]`, Route link. Below it, a SCS sub-block (H3 + 1–2 sentences incl. "FITINN-Mitgliedschaft oder Tageseintritt nötig" + `.textlink` → `/personal-training-scs`, W2) |
| 7 | `.benefits` | cream | keep |
| 8 | **Ratgeber teaser** `.topics` (3 tiles) + `.textlink` "Alle Artikel" | paper | NEW section using existing components |
| 9 | `.book#termin` | navy | keep |
| 10 | `#faq` `.faq-wrap` | tint | 6 questions per the SEO §1.1/§1.2 registry; duplicates owned by other pages are removed |
| 11 | footer (E2) | paper | new footer |

**Desktop:** as today (hero 2 columns, about 2 columns, studio 2 columns, `.topics` 3 columns → 6 tiles in 2 even rows, FAQ 2 columns).

### T2 Landing page (training topic)
Used by RUE, FRA, WOS, 50P, EIN. This replaces today's single-`.prose` layout with sections. Existing copy is reused where the spec says so.

**Mobile**
| S | Component | Bg | Purpose |
|---|---|---|---|
| 0 | header | paper | |
| 1 | `.hero` with `.breadcrumb` at top of the text column → `.eyebrow` → H1 → `.intro` → `.hero-actions` (`.btn` → `#termin`, `.textlink` → `#preise`) → `.trust` → `.hero-photo` (after the text on mobile) | paper | who/what/where in the first screen |
| 2 | `.container .prose`: **`.answer` "Auf einen Blick"** (EXT E8: 4–6 bullets in the order Für wen · Wo · Preis (+ short USt form) · Format · Trainerin · Erster Schritt; SEO §2.2) → **`.note` A (+B where a diagnosis is named, +G on WOS)**, mandatory on health pages and placed **before the first content H2** (legal §2.3 #1) → 1–2 answer-first H2 sections | paper (continues hero) | GEO block + legal notes high up + core argument |
| 3 | `.benefits` (3) **or** `.topics` "Für wen" (3–4 tiles without links: use `div` tiles, not `a`) | cream | relevance check: is this for me? |
| 4 | `.prose` H2 + optional `.prose-table` | paper | depth section (topic-specific: e.g. what we train, myths) |
| 5 | optional exercise preview: `.grid.three` `.card` + E1 image + H3 + 1 sentence; below it `.textlink` → Ratgeber article | tint | shows competence, feeds the info cluster (no full instructions, to avoid cannibalising the article) |
| 6 | `.steps` "So läuft's ab" (3) | paper/cream | lowers the barrier |
| 7 | `#preise` `.intro-call` + `.grid.three` (2–3 cards, same data as Home) + `.fine` **USt note (D9)** + `.textlink` → pricing page | cream | price transparency + mid CTA |
| 8 | compact about: `.about-grid` (photo + H2 + 2 sentences + `.quals` 3 items + `.textlink` → `/#ueber-mich`) | tint | E-E-A-T |
| 9 | `.faq-wrap` (4–6 `details.q`) | paper | PAA coverage + FAQPage |
| 10 | optional short repeat of note A next to the booking section (legal §2.3 #1: "welcome", never the only placement). RUE: the **red-flag box C** is its own H2 section in the **upper half** (after S2, before S5 and before any Ratgeber link). 50P/WOS/EIN: **box E** + pre-start sentence (legal §3.6) in the upper half or directly above the FAQ, never inside `<details>` only | paper | legal |
| 11 | "Mehr zum Thema" `.topics` (3 tiles: 1–2 Ratgeber + 1–2 landing) | cream | internal links |
| 12 | `.book#termin` | navy | conversion |
| 13 | footer | | |

**Desktop:** hero 2 columns (photo right, 4:5); `.benefits` and `.steps` 3 columns; cards 3 columns (with 2 cards, use `.grid.three` and leave the 3rd cell empty, or use a 2-up grid via the existing `.grid` without `.three` → single column; preferred: keep 3 with the Semi-Private card on FRA/WOS and the Kennenlerngespräch as the 3rd "card" elsewhere); about 2 columns; FAQ 2 columns (`.faq-wrap`).

### T3 Pricing page (`/personal-training-kosten-wien`)
**Mobile**
| S | Component | Bg | Purpose |
|---|---|---|---|
| 0 | header | | |
| 1 | `.page-head`: breadcrumb → eyebrow → H1 → `.lead` → `.answer` (the numbers) | paper | price searchers get the answer in screen 1. No photo above the fold |
| 2 | `.intro-call` + `.grid.three` price cards (identical to Home) + `.fine` **USt note (D9)** | cream | the offer, with CTA buttons → `#termin` |
| 3 | `.prose`: H2 "Was ist inklusive" (ul) | paper | value |
| 4 | `.prose` H2 + `.prose-table` (E4) "Rechenbeispiele pro Monat" (rows: 1×/Woche, 2×/Woche, Einzeltermin vs 10er-Block) | paper | PAA "kostet monatlich" |
| 5 | `.prose` H2 + `.prose-table` (E4, `tr.own`) "Preise in Wien im Vergleich" (market ranges with source + date) | tint | context: comparison without naming competitors (legal decides) |
| 6 | `.benefits` (3) "Wofür du bezahlst" (qualification, plan + app, 1:1 attention) | cream | justify the price |
| 7 | `.prose` H2 "So erkennst du gute Personal Trainer:innen" (checklist ul) | paper | PAA "wie finde ich…" |
| 8 | `.intro-call` (mid CTA → `#termin`) | paper | |
| 9 | `.faq-wrap` (6–8) | tint | |
| 10 | "Welches Training passt zu dir?" `.topics` (5 tiles → training pages) | paper | onward paths |
| 11 | `.book#termin` | navy | |

**Desktop:** cards 3 columns; tables full `.prose` width (720px); FAQ 2 columns.

### T4 Location page (`/personal-training-scs`, D8: service location at FITINN Westfield SCS, Level 1, 2334 Vösendorf)
**Mobile**
| S | Component | Bg | Purpose |
|---|---|---|---|
| 1 | `.hero` (breadcrumb, eyebrow, H1, intro **that must name the FITINN membership/day-pass requirement**, CTA, `.trust` with location facts, `.hero-photo`) | paper | |
| 2 | `.prose` `.answer` (where, by appointment, FITINN entry needed and not included, Gloria's price) | paper | GEO |
| 3 | `.studio-grid`: `.address` "FITINN · Westfield Shopping City Süd, Level 1 · 2334 Vösendorf", Badner Bahn "Vösendorf SCS", "Route anzeigen" link, a static map figure (E7, OSM attribution) **instead of** `.studio-photos`. No FITINN/Westfield logos and no photos inside FITINN without written permission (legal §5a.1) | cream | Anfahrt |
| 4 | `.steps` "So kommst du zu deinem Termin bei der SCS" (Kennenlerngespräch → Termin individuell vereinbaren → FITINN-Zugang klären/Tageseintritt → Training) | paper | process. **No schedule, no weekdays** |
| 5 | `.prose-table` "Margareten oder SCS?" (columns: Standort · Terminvereinbarung · Eintritt · Anreise) | tint | choice help |
| 6 | **`.note` "Gut zu wissen: FITINN-Eintritt"** (mandatory, directly above prices) + prices: `.intro-call` + 2 cards (1:1 only; no Semi-Private at SCS) + `.fine` USt note | cream | no surprise before booking |
| 7 | `.faq-wrap` (4–5) | paper | |
| 8 | related `.topics` (3) | cream | |
| 9 | `.book#termin` (the booking H2/intro repeats the FITINN hint in one clause) | navy | |

No `LocalBusiness` for SCS (D8). Schema = `Service` with `availableAtOrFrom` → `Place` (FITINN SCS), `provider` → `#business`.

**Desktop:** hero 2 columns, studio 2 columns, cards 3 columns (3rd = Kennenlerngespräch card or omit).

### T5 Ratgeber hub (`/ratgeber`)
**Mobile**
| S | Component | Bg | Purpose |
|---|---|---|---|
| 1 | `.page-head`: breadcrumb → eyebrow → H1 → `.lead` → `.fine` byline line ("Alle Artikel von Gloria Jeschko, Sportwissenschafterin") | paper | |
| 2 | cluster "Rücken, Nacken & Haltung": H2 + 1-sentence intro + `.topics` (4 tiles: UR, NA, HB, BS) + `.textlink` → RUE | paper | |
| 3 | cluster "Krafttraining": H2 + `.topics` (KF, KA) + `.textlink` → FRA / EIN | cream | |
| 4 | cluster "Frauen 40+, Wechseljahre & Knochen": H2 + `.topics` (OS; later more) + `.textlink` → WOS | paper | |
| 5 | `.author` (C5) inside `.container .prose` | paper | E-E-A-T for the whole hub |
| 6 | `.intro-call` → `/#termin` | tint | CTA |
| 7 | footer | | |

No booking embed. **Desktop:** `.topics` 3 columns. Each tile = title (strong, Georgia) + teaser span (≤ 90 chars). No images (performance; the hub is a link list).

### T6 Ratgeber article
**Mobile**
| S | Component | Purpose |
|---|---|---|
| 1 | `.container.page-head` > `article.prose`: `.breadcrumb` (3 levels) → `.eyebrow` (cluster name) → H1 → `.fine` byline: "Von [Gloria Jeschko](/#ueber-mich), Sportwissenschafterin (MSc) · Veröffentlicht: `<time>` · Zuletzt aktualisiert: `<time>`" (dates = schema, SEO §2.5) → `.lead` containing the entity anchor sentence (SEO §0.3) | who/when, E-E-A-T |
| 2 | `.answer` "Kurz gesagt" (40–60 words) | featured snippet / AI answer |
| 3 | `.note` **A** (all health articles), **+B** (BS, OS), **+H** where meds/supplements could come up (OS, UR, BS), **+G** if hormones are touched. Visible, never collapsed | safety first (legal §2.1/2.3) |
| 4 | `.toc` (C3) | scanability |
| 5 | lead image `figure` (E7), 3:2, `loading="eager"` **not** preloaded (H1 text is the LCP on mobile) | visual context, OG image source |
| 6 | **H2 "Wann solltest du zuerst zum Arzt?" + `.note` box C (back: UR, HB, BS) or D (neck: NA)**, in the **upper half, before the first exercise** (legal §2.3 #2). OS: box C sentence on sudden back pain + B | YMYL |
| 7 | 1–3 H2 answer-first prose sections (why/cause/principle) | understanding |
| 8 | H2 "Die Übungen" → **`.note` box F directly before the first exercise** (legal §2.3 #3) → `.exercise` × N (C4). **BS: no exercise blocks at all (D16)**; principles in prose/`.prose-table` only | core value |
| 9 | inline `.intro-call` (text + `.textlink` → primary landing page) | soft CTA #1 (after the red-flag section, `_ia.md` §6.4) |
| 10 | further H2 sections (plan, frequency, mistakes, myths) incl. optional `.prose-table` | depth |
| 11 | H2 "Häufige Fragen" + `details.q` × 3–6 | PAA |
| 12 | end `.intro-call` with `.btn` → `/<primary-landing>#termin` | CTA #2 |
| 13 | `.author` (C5) | E-E-A-T |
| 14 | H2 "Quellen" + `ol` (body size; legal §2.3 #5 forbids grey fine print for anything with health relevance) | trust/GEO (≥ 2–3 sources on health pages, SEO §2.6) |
| 15 | `section.section.cream` "Mehr zum Thema" `.topics` (3 tiles) | internal links |
| 16 | footer | |

No `.book` embed. **Desktop:** identical single column (720px `.prose`) centred in the left of the container, as today. Optional: tiles in S15 run 3 columns. No sidebar, no sticky TOC (no new layout primitives).

### T7 Utility (Impressum, Datenschutz, 404)
Unchanged `.page-head .prose`. Only the header, footer and NAP change (see `utility-pages.md`).

---

## 4. Global content-slot conventions (for all `<slug>.md` specs)

| Slot | Limit |
|---|---|
| `<title>` | ≤ 60 chars incl. " \| Gloria Fitness" |
| meta description | 140–155 chars |
| Eyebrow | ≤ 40 chars, uppercase via CSS |
| H1 | ≤ 60 chars, one per page, contains the primary keyword |
| Hero intro / lead | 25–45 words (≤ 3 lines on desktop, ≤ 6 on mobile) |
| Answer box | 40–60 words, self-contained, facts from BRIEF §2 only |
| H2 | ≤ 55 chars, question format where it maps to a PAA question |
| Section body | 60–180 words unless stated |
| `.trust` item | ≤ 28 chars, 3 items |
| `.topics` tile | title ≤ 35 chars, teaser ≤ 90 chars |
| `.benefit` / `.step` | H3 ≤ 32 chars, text 15–30 words |
| Card list item | ≤ 50 chars, 3 per card |
| FAQ question | ≤ 70 chars, answer 30–60 words, self-contained |
| `.note` | 20–60 words (red-flag lists: 4–7 bullets ≤ 12 words) |
| Exercise | name ≤ 30 chars, meta line ≤ 60 chars, 3–5 steps ≤ 20 words each, "Darauf achten" ≤ 25 words, variation ≤ 25 words |
| Author box | role line ≤ 90 chars, bio 25–40 words |
| CTA button | ≤ 32 chars. Header CTA fixed "Termin" (mobile) / "Kennenlerntermin" (desktop) |
| Alt text | ≤ 125 chars, describes action + person + place, no keyword stuffing |
| Booking H2 (`#termin-h`) | ≤ 50 chars |
| USt note (D9) | fixed sentence from BRIEF §2, `.fine`, after every price block |

Placeholders allowed in copy drafts: `[VERIFY: …]`, `[PLACEHOLDER: …]`. Never invent reviews, numbers or certifications. **Deploy gate (timeline §1.3): no placeholder token may reach `gloriafitness/public/`.** Every slot needs final text or must be removed before dev implements it.
