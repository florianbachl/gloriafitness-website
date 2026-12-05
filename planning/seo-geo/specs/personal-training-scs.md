# Spec: `/personal-training-scs`

| Field | Value |
|---|---|
| File | `personal-training-scs.html` (new) · Template **T4** (location) · Wave **W2**, **publishing gated by D17** (written FITINN permission; the page is built now) |
| Location | **FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf**. Badner Bahn stop "Vösendorf SCS" (BRIEF §2). Service location only (D8): no LocalBusiness, no opening hours, **no fixed days** |
| Keywords | primary **personal trainer mödling** + "personal training scs / vösendorf". Title/meta/H1/H2/FAQ: **SEO §1.1**. Resolved since SEO wrote it: the membership is required and not included; there are no fixed days, so the H2 "An welchen Tagen…" becomes "Wie vereinbaren wir Termine?" with the answer "individuell". The slug never contains "fitinn" (legal §5a.1) |
| Legal (§5a, all mandatory) | FITINN cost sentence **in the same visual block as every price, same font size** · "zzgl. eigener FITINN-Mitgliedschaft oder Tagespass" on every price line · **independence statement** near the first FITINN mention · no FITINN/Westfield logos, brand colours or marketing photos · no affiliation wording · no FITINN prices or hours (link instead) · note A + E (health rules apply) · USt note · optional "Im FITINN gilt die Hausordnung von FITINN." |
| Unique content | ≥ 60 % unique (SEO). Don't reuse Margareten blocks verbatim |
| Primary CTA | `#termin`. Allowed in the hero because the intro states the FITINN requirement |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.hero` (paper), breadcrumb "Gloria Fitness › Training bei der SCS" | first screen | eyebrow ≤ 40 · H1 (SEO; "FITINN" allowed once as the location) · intro 35–50 words: who, where (FITINN, Westfield SCS, Level 1, Vösendorf), **own FITINN membership or day pass needed, not included**, appointments individually arranged · button ≤ 32 · `.trust` 3 (e.g. "1:1, 60 Minuten" · "Termine individuell" · credential) | **IMG-SCS-01** (Gloria portrait without FITINN branding; fallback **IMG-EXIST-02**). No photo inside FITINN without written permission | `hero` → `#termin` |
| 2 | `.prose`: `.answer` "Auf einen Blick" (Für wen: Mödling, Wiener Neudorf, Brunn, Perchtoldsdorf, Liesing 1230, one bullet · Wo · Preis + FITINN note + USt short form · Termine individuell · Trainerin · Erster Schritt) → `.note` A → **independence statement** (`.note`, legal §5a.1 verbatim) | GEO + legal | as T2 | | |
| 3 | `.studio-grid` (cream): H2 "Wo genau findet das Training statt?" + 40–60-word answer + `.address` (location line, not a NAP) + Badner Bahn sentence + Auto/Parken `[VERIFY]` (resolve or remove) + "Route in Google Maps öffnen" | Anfahrt | | **IMG-SCS-02** static map (OSM render, "© OpenStreetMap-Mitwirkende", no logos), replacing `.studio-photos` | `directions_click` |
| 4 | `.steps` (paper) "So kommst du zu deinem Termin" | process, **no schedule** | 3 steps: Kennenlerngespräch → Termin individuell vereinbaren → FITINN-Zugang (Mitgliedschaft oder Tagespass) selbst organisieren → (training) | | |
| 5 | `.prose` (tint): H2 "Margareten oder SCS?" + `.prose-table` (caption; columns Standort · Terminvereinbarung · Eintritt · Anreise; rows Trainer's Gym 1050 (hours sentence) / FITINN SCS ("individuell", "eigene Mitgliedschaft oder Tagespass", Badner Bahn)) + H2 "Für wen ist der Standort praktisch?" (1 sentence of localities) | choice help | cells ≤ 50 chars | | C → `/#studio` "Trainer's Gym in Margareten" |
| 6 | **Price block** (cream): H2 "Was kostet Personal Training bei der SCS?" → `.grid.three`, 2 cards (Einzeltermin, 10er-Block; **no Semi-Private**) + 3rd card "Kennenlerngespräch kostenlos". In **each card**: the price `small` carries "zzgl. eigener FITINN-Mitgliedschaft oder Tagespass", plus **one `<p>` at body size with the legal §5a.3 sentence** below the cards in the same block + **USt note** + "Aktuelle Preise findest du direkt bei FITINN" (link to fitinn.at, `rel="noopener"`) | no surprise before booking (coordinator instruction) | prices identical to Margareten (**`[VERIFY]` owner**, legal §5a.5) | | cards → `#termin`; `.textlink` → KOS |
| 7 | `.prose` (paper): H2 "Gleiche Schwerpunkte wie in Margareten?" 60–100 words | relevance | must not claim FITINN equipment details (legal §5a.1) | | C → RUE, FRA, 50P |
| 8 | `.note` **box E** + `.faq-wrap` (tint) | PAA | **3–4 per SEO** (Mitgliedschaft? with the full §5a.3 sentence · Schwerpunkte · zwischen SCS und Margareten wechseln · Wie buche ich?) | | `faq` |
| 9 | "Mehr zum Thema" `.topics` (paper) | links | KOS, RUE, 50P | | |
| 10 | `.book#termin` (navy) | conversion | H2 ≤ 50 + one line directly above the embed: "Denk an deine FITINN-Mitgliedschaft oder einen Tagespass." | | embed |

## Schema
SEO §3.7: global + WebPage + Service with `availableAtOrFrom` → `Place` "FITINN, Westfield Shopping City Süd (Level 1)" (address only; no `logo`, `brand`, `sameAs`, `openingHours`) + FAQPage + BreadcrumbList.

## Inbound (only after publication, D17)
Home `#studio` + FAQ, KOS S8, footer column 1. Until publication, those spots show plain text with the FITINN short form and no link.
