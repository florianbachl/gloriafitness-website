# Information Architecture: gloriafitness.at SEO/GEO rollout

Owner: UX/PM · Status: v2 (2026-11-28) · Sources: BRIEF §2/§4, `decisions.md` D1–D12 (binding), `timeline.md` (keyword mapping §2, CTAs §4.3, waves §1), the report's "Content-Plan" sheet, existing `gloriafitness/public/`.

Binding decisions reflected here:
- **D7:** there is no `/personal-training-wien`. The homepage owns "personal trainer(in) wien".
- **D8:** `/personal-training-scs` is a real location page (FITINN, Westfield Shopping City Süd, Level 1, 2334 Vösendorf). It is a service location, not a LocalBusiness.
- **D9:** a USt note sits at every price block.
- **D10:** two waves.
- **D11:** no Calendly on the Ratgeber.

---

## 1. Site map

```
/                                         Home: brand + head term "personal trainer(in) wien" (D7)            W1
├── Training (service landing pages, commercial intent)
│   ├── /rueckenschmerzen-training-wien                  existing · revise                               W1 (Ratgeber links on in W2)
│   ├── /krafttraining-fuer-frauen-wien                  existing · revise + Semi-Private waitlist       W1
│   ├── /krafttraining-wechseljahre-osteoporose-wien     NEW (YMYL)                                      W2
│   ├── /krafttraining-50plus-wien                       NEW                                             W2
│   └── /personal-training-einsteiger-wien               existing · revise                               W1
├── /personal-training-kosten-wien                       NEW pricing page                                W1
├── /personal-training-scs                               NEW location page (FITINN SCS, D8)              W2
├── /ratgeber                                            NEW hub                                         W2
│   ├── /ratgeber/uebungen-unterer-ruecken               cluster Rücken (LWS)                            W2
│   ├── /ratgeber/nackenverspannung-uebungen             cluster Rücken (HWS/Nacken)                     W2
│   ├── /ratgeber/haltung-verbessern-buerojob            cluster Rücken (oberer Rücken/Haltung)          W2
│   ├── /ratgeber/training-nach-bandscheibenvorfall      cluster Rücken (YMYL, legal gate 18.12)        W2 / gate → 11.01
│   ├── /ratgeber/krafttraining-frauen                   cluster Krafttraining                           W2
│   ├── /ratgeber/krafttraining-anfaenger                cluster Krafttraining                           W2
│   └── /ratgeber/osteoporose-uebungen                   cluster Frauen 40+ / Knochen (YMYL)             W2
├── /impressum                                           header/footer/NAP only                          W1
├── /datenschutz                                         header/footer only (legal owns text)            W1
└── /404                                                 new link set                                    W1 (+W2 links)
```
Page count: 1 home + 5 training + 1 pricing + 1 location + 1 hub + 7 articles + 3 utility = **19 HTML files**.

## 2. URL and file structure (Firebase Hosting, `cleanUrls: true`)

**Rule: one `.html` file per URL, no `index.html` in subfolders.** Hub = `ratgeber.html`, articles = `ratgeber/<slug>.html`. A file and a folder with the same name can sit side by side. `cleanUrls` serves `/ratgeber` from `ratgeber.html` and `/ratgeber/uebungen-unterer-ruecken` from `ratgeber/uebungen-unterer-ruecken.html`.
Why not `ratgeber/index.html`: Firebase serves directory indexes only at `/ratgeber/` (trailing slash). Our canonical style has no trailing slash, and trailing-slash handling is broken today (⚠ below).

| URL (canonical, no trailing slash) | File in `gloriafitness/public/` | Spec | Copy |
|---|---|---|---|
| `/` | `index.html` | `specs/home.md` | `copy/home.md` |
| `/rueckenschmerzen-training-wien` | `rueckenschmerzen-training-wien.html` | `specs/rueckenschmerzen-training-wien.md` | same slug |
| `/krafttraining-fuer-frauen-wien` | `krafttraining-fuer-frauen-wien.html` | `specs/krafttraining-fuer-frauen-wien.md` | same slug |
| `/personal-training-einsteiger-wien` | `personal-training-einsteiger-wien.html` | `specs/personal-training-einsteiger-wien.md` | same slug |
| `/personal-training-kosten-wien` | `personal-training-kosten-wien.html` | `specs/personal-training-kosten-wien.md` | same slug |
| `/krafttraining-wechseljahre-osteoporose-wien` | `krafttraining-wechseljahre-osteoporose-wien.html` | `specs/krafttraining-wechseljahre-osteoporose-wien.md` | same slug |
| `/krafttraining-50plus-wien` | `krafttraining-50plus-wien.html` | `specs/krafttraining-50plus-wien.md` | same slug |
| `/personal-training-scs` | `personal-training-scs.html` | `specs/personal-training-scs.md` | same slug |
| `/ratgeber` | `ratgeber.html` | `specs/ratgeber.md` | `copy/ratgeber.md` |
| `/ratgeber/<slug>` | `ratgeber/<slug>.html` | `specs/ratgeber-<slug>.md` | `copy/ratgeber-<slug>.md` |
| `/impressum`, `/datenschutz`, `/404` | existing | `specs/utility-pages.md` | n/a |

**Planning-file naming:** nested slugs are flattened with a `-` prefix. For example `/ratgeber/osteoporose-uebungen` becomes `specs/ratgeber-osteoporose-uebungen.md`, `copy/ratgeber-osteoporose-uebungen.md` and `reviews/ratgeber-osteoporose-uebungen.seo.md`.
All asset and link paths must be **root-absolute** (`/css/style.css`, `/img/…`, `/#termin`). Relative paths break under `/ratgeber/`.

> ⚠ **Live hosting findings (curl, 2026-11-28). Flagged to coordinator/dev, not my decision:**
> 1. `https://www.gloriafitness.at/*` returns a **301 → `https://gloriafitness.at/*`**, but every canonical, `og:url`, hreflang, sitemap `<loc>` and schema `@id` uses `https://www.…`. **Resolved by `guidelines-seo-geo.md` §4.1: the canonical host is the apex `https://gloriafitness.at`.** Align all files and the GBP link.
> 2. `https://gloriafitness.at/impressum/` returns **404**: trailing-slash removal is inactive. `firebase.json` has `"trailingSlashBehavior": "REMOVE"`, which the Firebase CLI doesn't know. The documented key is `"trailingSlash": false`. Without the fix, `/ratgeber/` will 404.

## 3. Main navigation

### 3.1 Problem today
- All nav items are homepage anchors (`/#angebote`, `/#themen`, `/#ueber-mich`, `/#studio`, `/#faq`). Topic pages need two clicks, and the Ratgeber and pricing page would be unreachable.
- On subpages the CTA `/#termin` sends users to the homepage, although the same booking section sits on the page itself.
- On mobile the only CTA is hidden inside the hamburger.

### 3.2 New structure (same item count as today: 5 items + CTA)

| # | Label (UI text, fixed) | Target | Type | Wave |
|---|---|---|---|---|
| 1 | **Training** ▾ | submenu | disclosure button (NEW C1, `_templates.md`) | W1 |
| 2 | **Preise** | `/personal-training-kosten-wien` | link | W1 |
| 3 | **Ratgeber** | `/ratgeber` | link | **W2** (left out in W1, so no 404) |
| 4 | **Über mich** | `/#ueber-mich` | homepage anchor | W1 |
| 5 | **Standorte** | `/#studio` | homepage anchor (the section shows Margareten + SCS and links to `/personal-training-scs`) | W1 |
| CTA | **Kennenlerntermin** (desktop) / **Termin** (mobile C2) | `#termin` on pages with the booking section, otherwise `/#termin` | `.btn` | W1 |

"Studio" becomes **"Standorte"** now that there are two locations, and SCS is reachable from there without a sixth item.

Submenu "Training" (order = business priority and demand):
1. Rückenschmerzen & Haltung → `/rueckenschmerzen-training-wien` (W1)
2. Krafttraining für Frauen → `/krafttraining-fuer-frauen-wien` (W1)
3. Wechseljahre & Osteoporose → `/krafttraining-wechseljahre-osteoporose-wien` (**W2**)
4. Training ab 50 → `/krafttraining-50plus-wien` (**W2**)
5. Einstieg ohne Erfahrung → `/personal-training-einsteiger-wien` (W1)

The W1 submenu has items 1, 2 and 5. W2 inserts 3 and 4 at their positions.

Removed and why:
- "FAQ": every page has its own FAQ, and the homepage FAQ is in the footer.
- "Angebote" becomes "Preise" on the pricing page. Home keeps `#angebote` and links on to the pricing page.
- "Themen" becomes the submenu with direct links, which gives every training page a sitewide internal link.

Width budget at 1000 px: logo 210 + 5 items at .85rem with 28 px gaps + CTA ≈ 900 px. It fits.

### 3.3 Desktop (≥ 1000 px)
- Sticky `.site-nav` (84 px), horizontal `.menu-links`.
- "Training" is a `<button aria-expanded aria-controls>` with a CSS chevron. Click, Enter or Space opens a dropdown panel: paper background, 1 px `--line` border, the same look as today's mobile panel. One column, at most 5 links, no descriptions.
- It closes on Escape (focus returns to the button), outside click, focus leaving the group, or choosing a link. No hover-open.
- Current page: `aria-current="page"` on the matching link. "Training" also gets `.is-current` (blue) on training pages, and "Preise" on the pricing page.

### 3.4 Mobile (< 1000 px)
- Header row: logo (140 px below 400 px viewport), then the compact CTA **"Termin"** (NEW C2; why no sticky bottom bar is in `_flows.md` §3.1), then the hamburger.
- The panel opens under the 68 px header, `max-height: calc(100dvh - 68px)`, `overflow-y: auto`.
- Panel order:
  1. **Training ▸**: the same button working as an accordion, collapsed by default. When open, its links are indented 16 px.
  2. Preise
  3. Ratgeber (W2)
  4. Über mich
  5. Standorte
- The panel's big `.btn` is hidden below 1000 px because the header CTA is always visible. That gives exactly one CTA per breakpoint and no duplicate link names.
- Height: collapsed ≈ 5 × 49 px. Expanded ≈ 10 rows ≈ 500 px, which still fits a 667 px iPhone SE.
- No-JS fallback: without the `.js` class, the existing CSS shows `.menu-links` as a static column and the submenu list is always visible.

### 3.5 Same header on every page
The header is identical on all 19 files. Only `aria-current`/`.is-current` and the CTA `href` vary. Wave differences are applied sitewide in one pass (`_dev-notes.md` §1).

## 4. Footer navigation

Four columns at ≥ 1000 px (`2fr 1fr 1fr 1fr`), 2×2 at 700–999 px, stacked on mobile. Existing `.footer` styles (EXT E2).

| Column | Heading | Content |
|---|---|---|
| 1 Brand/NAP | (logo) | Logo · `<address>`: **Gloria Fitness · Gloria Jeschko, Sportwissenschafterin · Trainer's Gym, Margaretenstraße 87, 1050 Wien** · tel · mail. Below it: "Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00." (owner-approved wording, verbatim) · "1:1 auch bei der **SCS (FITINN, Vösendorf)**" → `/personal-training-scs` (W2. In W1 this is plain text without a link) · "Stand: [Monat Jahr]" |
| 2 Training | Training | 5 training pages (W2 adds WOS, 50P) + **Preise** |
| 3 Ratgeber (W2) | Ratgeber | **Alle Artikel** + 4 articles: Übungen unterer Rücken · Nackenverspannung · Krafttraining für Frauen · Osteoporose-Übungen. The other 3 are reached via the hub and contextual links. In W1, column 3 is **Standorte** instead: Trainer's Gym Margareten (`/#studio`), SCS (text). |
| 4 Kontakt | Kontakt | Kennenlerntermin (`#termin` / `/#termin`) · Häufige Fragen (`/#faq`) · Impressum · Datenschutz · Datenschutz-Einstellungen (`#consent-open`) |

NAP in the footer must match GBP, schema and directories character for character (timeline §5.3). The SCS line is never a second NAP: no SCS phone or opening hours, and not inside the `<address>`.

## 5. Breadcrumbs

Every page except Home shows the existing `.breadcrumb` (small, muted, `›`, blue links) plus `BreadcrumbList` JSON-LD.

| Page type | Visible trail | Schema positions |
|---|---|---|
| Training / pricing / location | `Gloria Fitness › [Kurzname]` | 1 Home, 2 page |
| Ratgeber hub | `Gloria Fitness › Ratgeber` | 1, 2 |
| Ratgeber article | `Gloria Fitness › Ratgeber › [Kurztitel ≤ 35 Zeichen]` | 1, 2, 3 |
| Impressum / Datenschutz / 404 | none | none |

Markup upgrade (same look): the current item is wrapped in `<span aria-current="page">` and the `›` separators get `aria-hidden="true"`.
Short names: Rückenschmerzen-Training · Krafttraining für Frauen · Wechseljahre & Osteoporose · Training ab 50 · Einstieg · Preise · Training bei der SCS.
Articles do not insert a training page as a level. That keeps the trail true to the URL, and topical relations go through contextual links.

## 6. Internal-linking matrix

Codes: H Home · RUE · FRA · WOS · 50P · EIN · KOS (Kosten) · SCS · RG hub · UR unterer Rücken · NA Nacken · HB Haltung/Büro · BS Bandscheibe · KF Krafttraining Frauen · KA Anfänger · OS Osteoporose-Übungen.
**C** = contextual body link (the copywriter places it with the given anchor intent) · **R** = "Mehr zum Thema" `.topics` block · **CTA** = conversion link. Nav and footer links are not listed.

Anchor rule (timeline §2.1 #2): when page A links to the owner of keyword X, the anchor uses X or a close variant. The anchor intents below are phrased from the timeline mapping. The copywriter writes the final words, varies them, and never uses "hier".

### 6.1 Commercial pages

| From → To | Anchor intent (owner keyword) | Placement | Wave |
|---|---|---|---|
| **H** → RUE, FRA, WOS, 50P, EIN | "Rückentraining in Wien", "Krafttraining für Frauen in Wien", "Krafttraining bei Osteoporose / in den Wechseljahren", "Krafttraining für Senior:innen / ab 50", "Personal Training für Anfänger:innen" | `#themen` `.topics` tiles (**tile titles are not H2s**, per timeline §2.1 #3) | W1: RUE, FRA, EIN · W2: WOS, 50P |
| H → KOS | "Preise und Rechenbeispiele" (the word "Kosten" may appear in the link, never in H1/H2) | `.textlink` below the `#angebote` cards + FAQ price answer | W1 |
| H → SCS | "1:1 auch bei der SCS in Vösendorf" | `#studio` (Standorte) + FAQ "Wo findet das Training statt?" | W2 |
| H → RG + 3 articles | article titles | Ratgeber teaser section | W2 |
| **RUE** → UR | "Übungen für den unteren Rücken" | C (exercise preview) + R | W2 |
| RUE → NA | "Übungen bei Nackenverspannung" | C (Nacken/Büro section) | W2 |
| RUE → HB | "Übungen für eine aufrechte Haltung" | R | W2 |
| RUE → BS | "Training nach einem Bandscheibenvorfall" | C in the FAQ answer about Bandscheibe | W2 (gate) |
| RUE → KOS | "Preise im Überblick" | C (price block) | W1 |
| **FRA** → KF | "Krafttraining für Frauen: Häufigkeit, Plan, Mythen" | C + R | W2 |
| FRA → WOS | "Krafttraining in den Wechseljahren und bei Osteoporose" | C (Knochen paragraph) | W2 |
| FRA → 50P | "Krafttraining ab 50" | R | W2 |
| FRA → KOS | "Preise" | C (price block) | W1 |
| **WOS** → OS | "Osteoporose-Übungen für zuhause" | C + R | W2 |
| WOS → FRA | "Personal Trainerin für Frauen in Wien" | C | W2 |
| WOS → 50P | "Krafttraining im Alter, für alle ab 50" | R | W2 |
| WOS → KOS | "Preise" | C (price block) | W2 |
| **50P** → OS | "Übungen bei Osteoporose" | R | W2 |
| 50P → KA | "Grundübungen im Krafttraining" | C | W2 |
| 50P → WOS | "speziell für Frauen in den Wechseljahren" | C | W2 |
| 50P → EIN | "Einstieg ohne Vorerfahrung" | R | W2 |
| 50P → KOS | "Preise" | C (price block) | W2 |
| **EIN** → KA | "Krafttraining für Anfänger: Grundübungen und erster Plan" | C + R | W2 |
| EIN → 50P | "Einstieg ab 50" | R | W2 |
| EIN → RUE | "Einstieg mit Rückenbeschwerden" | C | W1 |
| EIN → KOS | "was der Einstieg kostet" (replaces the H2 "Was kostet der Einstieg?", per timeline §2.1 #3) | C paragraph | W1 |
| **KOS** → RUE, FRA, EIN (W1) + WOS, 50P (W2) | topic owner keywords | R (5 tiles "Welches Training passt zu dir?") | W1/W2 |
| KOS → H `#ueber-mich` | "wer dich trainiert" | C (qualification section) | W1 |
| KOS → SCS | "Training bei der SCS (FITINN-Eintritt extra)" | C in the location row of the price-context table | W2 |
| **SCS** → KOS | "Preise" | C (price block) | W2 |
| SCS → H `#studio` | "Trainer's Gym in Margareten" | C (comparison table) | W2 |
| SCS → RUE, FRA, 50P | topic names | R | W2 |

### 6.2 Ratgeber (each article has one primary landing page, per timeline §2.1 #6 and D11)

| Article | Primary landing (CTA → `/<landing>#termin` + 1 early C) | Optional sibling (max 1 C) + R block (3 tiles) |
|---|---|---|
| UR | RUE "Rückentraining in Wien" | C → HB ("oberer Rücken & Haltung"); R: RUE, HB, NA |
| NA | RUE "Training bei Nacken- und Rückenbeschwerden in Wien" | C → HB; R: RUE, HB, UR |
| HB | RUE | C → NA; R: RUE, NA, UR |
| BS | RUE "begleitetes Rückentraining nach ärztlicher Freigabe" | C → UR (only after the red-flag section); R: RUE, UR, HB |
| KF | FRA "Personal Trainerin für Frauen in Wien" | C → WOS or KA (pick one); R: FRA, KA, OS |
| KA | EIN "Personal Training für Anfänger in Wien" | C → KF; R: EIN, KF, 50P |
| OS | WOS "Krafttraining bei Osteoporose in Wien" | C → 50P; R: WOS, 50P, KF |
| **RG hub** → 7 articles + RUE, FRA, WOS, EIN | titles; "begleitetes Training" per cluster | `.topics` per cluster + cluster `.textlink` |

Rule: the primary landing page is linked at most twice per article (1 C + 1 CTA). The R block may repeat it as a tile.

### 6.3 Inbound check (non-nav, non-footer; target ≥ 3 each after W2)

| Page | Inbound from |
|---|---|
| RUE | H, UR, NA, HB, BS, KOS, EIN, SCS, RG |
| FRA | H, KF, WOS, KOS, SCS, RG |
| WOS | H, FRA, 50P, OS, KF, KOS, RG |
| 50P | H, FRA, WOS, EIN, KA, OS, KOS, SCS |
| EIN | H, KA, 50P, KOS, RG |
| KOS | H, RUE, FRA, WOS, 50P, EIN, SCS (+ nav "Preise") |
| SCS | H (`#studio` + FAQ), KOS, footer (+ nav "Standorte" → `/#studio`) |
| UR | RUE, NA, HB, BS, H teaser, RG |
| NA | RUE, UR, HB, H teaser, RG |
| HB | RUE, UR, NA, BS, RG |
| BS | RUE, RG (+ UR R-tile optional). Few links on purpose (low conversion, YMYL) |
| KF | FRA, KA, OS, H teaser, RG |
| KA | EIN, 50P, KF, RG |
| OS | WOS, 50P, KF, H teaser, RG |

### 6.4 Linking rules
1. Body links: at most about 1 per 150 words. One target per anchor text. Each target is linked once in the body (nav, footer and the R block don't count).
2. Commercial → info links sit **below** the page's first CTA.
3. YMYL articles (BS, OS, UR, NA) link to the landing page only **after** the "Wann ärztlich abklären" note.
4. Wave hygiene: a W1 page never links to a W2 URL before W2 is deployed. **SCS (D17):** every link to `/personal-training-scs` goes live only once the page itself is published after FITINN gives written permission. Until then, SCS mentions are plain text with the FITINN short note (legal §5a.3). The W2 deploy adds the links listed above (see the "Wave" column). The Bandscheibe gate: if BS slips to 11.01, RUE's C link and the hub tile stay out until then.
5. External links only in the article "Quellen" block (`rel="noopener"`). The SEO guideline decides on `nofollow`.
