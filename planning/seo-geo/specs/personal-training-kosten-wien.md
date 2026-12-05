# Spec: `/personal-training-kosten-wien`

| Field | Value |
|---|---|
| File | `personal-training-kosten-wien.html` (new) · Template **T3** · Wave **W1** · nav item "Preise" |
| Keywords | primary **personal trainer kosten wien** + "personal trainer kosten". Title/meta/H1/PAA-H2 (5)/FAQ (5)/tables: **SEO §1.1** |
| Legal | §5 in full: USt note (full form) directly under table 1 and under the cards. Market comparison **only Superprof** in the approved form, with "Stand" date and a screenshot in `planning/seo-geo/evidence/`. **"Studios 80–120 €" is blocked** unless documented. Monthly example = formula, "keine Monatspauschale". **10er-Block terms visible** (`[PLACEHOLDER: Konditionen]`, **owner-blocking O**). No "günstig/fair/bestes Preis-Leistungs-Verhältnis". SCS mention carries the FITINN short form. Krankenkasse FAQ uses the legal §3.1 sentence |
| CTA (timeline §4.3) | "Kostenlos klären, welches Paket passt" → `#termin`, **after table 1** (`kosten-table`) and at the end. Secondary: anchor "Einzeltermin vs. 10er-Block" + phone |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.page-head` (paper): breadcrumb "Gloria Fitness › Preise" → eyebrow → H1 (SEO) → `.lead` 30–45 words → `.answer` "Kurz gesagt" 40–60 words (95 € / 850 € = 85 € per Termin / Kennenlerngespräch kostenlos / USt short form) | numbers in screen 1, no photo above | | **none** (fast LCP = text) | |
| 2 | Cards (cream): `.intro-call` + `.grid.three` (identical to Home) + **USt note (full)** | the offer | as Home | | `card-single`, `card-block` → `#termin`; `waitlist-semi` |
| 3 | `.prose` (paper): H2 "Einzeltermin oder 10er-Block: was lohnt sich?" (answer-first) + **table 1** `.prose-table` (caption; columns Angebot · Preis · pro Termin · inkl. App-Plan · für wen; rows Einzeltermin, 10er-Block, Semi-Private "in Planung, Preis auf Anfrage") + **USt note (full)** + `.intro-call` CTA | main decision | table cells ≤ 40 chars | | `kosten-table` → `#termin` |
| 4 | `.prose` (paper): H2 "Was kostet ein Personal Trainer monatlich?" (answer-first) + **table 2** (1×/2× pro Woche; columns Häufigkeit · Termine/Monat (≈ 4,3) · Rechnung · ≈ Betrag) + one sentence: "Rechenbeispiel, keine Monatspauschale; der 10er-Block wird mit 850 € bezahlt" | PAA monthly | formula visible per legal §5.3 | | |
| 5 | `.prose` (tint): H2 "Was kostet ein Personal Trainer in Wien?" + H2 "Wie viel kostet im Durchschnitt ein Personal Trainer?" (factors: Qualifikation, Ort, Dauer, Paket) | market context | Superprof sentence **verbatim per legal §5.2** with date. Optional table 3 (PT vs Studio-Abo vs Gruppenkurs, **qualitative columns only**) | | external link superprof (`rel="noopener"`) |
| 6 | `.prose` (paper): H2 "Was ist im Preis enthalten?" ul 4–6 items ("Eingangsgespräch", not "Anamnese"; the app plan **only in the 10er-Block**) + H3 "Konditionen 10er-Block" (validity, rescheduling, unused sessions) | transparency | `[PLACEHOLDER: Konditionen 10er-Block]`, **must be filled before deploy (O)** | **IMG-SH-04** optional (3:2, Eingangsgespräch with the app plan) | |
| 7 | `.benefits` (cream) "Wofür du bezahlst" | justify the price | 3 × (H3 ≤ 32 + 15–25 words). Own facts only, no comparison claims | | |
| 8 | `.prose` (paper): H2 "Wo trainierst du?" 2 rows in a `.prose-table`: Trainer's Gym 1050 (hours sentence) · SCS (FITINN short form, "Termine individuell") | location/price clarity | | | C → `/#studio`; C → SCS **(after D17)** |
| 9 | `.faq-wrap` (tint) | PAA | **5 per SEO §1.1**. Resolved since SEO wrote them: the SCS question is answered with the FITINN short form + "same prices" **`[VERIFY]` with the owner** (legal §5a.5 forbids implying a difference). Krankenkasse uses the legal §3.1 sentence. Gültigkeit 10er = the O placeholder. Price answers carry the USt short form | | `faq` |
| 10 | "Welches Training passt zu dir?" `.topics` (paper) | onward paths | W1: RUE, FRA, EIN (+ Home `#ueber-mich` tile "Wer dich trainiert") · W2: + WOS, 50P | | |
| 11 | `.book#termin` (navy) | conversion | H2 ≤ 50 ("welches Paket passt" framing) | | embed |

## Schema
SEO §3.5: global + WebPage + OfferCatalog with UnitPriceSpecification (no `valueAddedTaxIncluded`) + FAQPage + BreadcrumbList.

## Open (owner)
10er-Block terms (validity, cancellation) and whether SCS prices are identical. Both block deploy (legal O).
