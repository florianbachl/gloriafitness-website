# Spec: `/personal-training-einsteiger-wien`

| Field | Value |
|---|---|
| File | `personal-training-einsteiger-wien.html` (revise) · Template **T2** (lean variant) · Wave **W1** (links to KA, 50P in W2) |
| Keywords | primary **personal training für anfänger wien**. Title/meta/H1/H2/FAQ (4, keep existing): **SEO §1.1**. This page owns "Muss ich Vorerfahrung haben?" site-wide |
| Legal | low (legal §3.8): short health-check sentence + **box E** (in an FAQ answer **and** visible as a `.note` above the FAQ). "Anamnese" becomes "Eingangsgespräch". Audit #21, #28 |
| Rule | the current H2 "Was kostet der Einstieg?" becomes a **paragraph** linking to KOS (timeline §2.1 #3) |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.hero` (paper), breadcrumb "Gloria Fitness › Einstieg" | first screen, studio-shy audience | eyebrow · H1 (SEO) · intro 30–45 words · button · text link → `#preise` · `.trust` 3 | **IMG-EIN-01** (fallback IMG-EXIST-01) | `hero` |
| 2 | `.prose`: `.answer` "Auf einen Blick" → H2 "Muss ich fit sein, um mit Personal Training anzufangen?" (answer-first) | GEO | as T2. Note A is not mandatory here; use the short health-check sentence (legal §3.8) instead | none | |
| 3 | `.steps` "Wie läuft der Einstieg ab?" (cream) | process (`<ol>`, SEO) | 3 × (H3 ≤ 32 + 15–30 words) | none | |
| 4 | `.prose` (paper): H2 "Wiedereinstieg nach einer Pause" 80–120 words + **paragraph** about the entry price (≤ 50 words, prices + USt short form + link to KOS "was der Einstieg kostet") | depth | | **IMG-SH-04** optional (3:2, Eingangsgespräch with the app plan; E7 figure) | C → KOS; C → RUE "Einstieg mit Rückenbeschwerden" |
| 5 | Exercise preview (tint): `.grid.three` (E1) "Damit fangen wir oft an" | demystify | 3 × (H3 + 1 sentence) | EX-17-B, EX-10-B, EX-22 (single). Drop if not shot | `.textlink` → KA **(W2)** |
| 6 | `#preise` (paper): `.intro-call` + 3 cards + **USt note** | price | as Home | | cards → `#termin` |
| 7 | compact about (cream) | E-E-A-T | as RUE S10 | IMG-EXIST-02 | |
| 8 | `.note` **box E** + short health-check sentence (paper, `.prose`) **above** the FAQ | legal | verbatim | | |
| 9 | `.faq-wrap` (tint) | PAA | **4 existing questions** (SEO). Answers revised per legal audit #28 | | `faq` |
| 10 | "Mehr zum Thema" `.topics` (paper) | links | W1: RUE, FRA, KOS · W2: KA, 50P, RUE | | |
| 11 | `.book#termin` | conversion | H2 ≤ 50 | | embed |

## Schema
SEO §3.4: global + WebPage + Service + FAQPage + BreadcrumbList.
