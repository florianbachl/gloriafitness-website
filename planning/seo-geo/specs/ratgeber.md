# Spec: Ratgeber hub `/ratgeber`

| Field | Value |
|---|---|
| File | `ratgeber.html` (new, flat file next to the `ratgeber/` folder, per `_ia.md` §2) · Template **T5** · Wave **W2** (nav item "Ratgeber" + footer column appear with it) |
| SEO | Title/meta/H1/content: **SEO §1.1** (hub). No target keyword. Intro 80–120 words, word count 300–500 |
| Legal | MedienG: once the Ratgeber exists the Impressum needs a Blattlinie (legal audit #7, owner/legal). The hub itself needs no health note (no health claims), but teasers must not contain yellow/red claims |
| No booking embed | D11. CTA → `/#termin` |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.page-head` (paper): breadcrumb "Gloria Fitness › Ratgeber" → eyebrow → H1 (SEO) → `.lead` = intro 80–120 words (who writes, "sportwissenschaftlich fundiert, mit Quellen, regelmäßig aktualisiert") → `.fine` byline "Alle Artikel von Gloria Jeschko, Sportwissenschafterin (MSc)" | trust, entity | | none | |
| 2 | Cluster "Rücken, Nacken & Haltung" (paper): H2 ≤ 40 + 1–2 sentences + `.topics` 4 tiles (UR, NA, HB, BS*) + `.textlink` → RUE | | tile: `strong` = article title short ≤ 35 · `span` = teaser ≤ 90 + "Zuletzt aktualisiert: [Datum]" (in the span, 2nd line) | none | *BS tile only once BS is live (gate) |
| 3 | Cluster "Krafttraining" (cream): H2 + intro + 2 tiles (KF, KA) + `.textlink`s → FRA, EIN | | same | none | |
| 4 | Cluster "Knochen & Wechseljahre" (paper): H2 + intro + 1 tile (OS) + `.textlink` → WOS | | same (1 tile is fine; the grid leaves the rest empty) | none | |
| 5 | `.author` (C5) inside `.container .prose` (paper) | E-E-A-T for all articles | role line ≤ 90 · bio 25–40 words (legal §4 wording) | IMG-SH-01 (interim: crop of IMG-EXIST-01) | `.textlink` → `/#ueber-mich` |
| 6 | `.intro-call` (tint) | CTA | strong ≤ 45 + p ≤ 20 words + `.btn` ≤ 32 | | `hub` → `/#termin` |

## Schema
SEO §3.8: global + CollectionPage + ItemList (the article URLs, in display order) + BreadcrumbList.
