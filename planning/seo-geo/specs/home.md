# Spec: Home `/`

| Field | Value |
|---|---|
| File | `index.html` (revise) · Template **T1** · Wave **W1** (rows marked W2 are added at the W2 deploy) |
| Keywords | `timeline.md` §2.2 / `guidelines-seo-geo.md` §1.1. Primary **personal trainerin wien / personal trainer wien** (D7: the homepage is the head-term page) |
| SEO-owned slots | Title, meta, H1 (keep current), H2 plan, FAQ list: **use SEO §1.1 `/` verbatim as the starting point** |
| Must not | niche primaries in H1/H2; "Kosten" in Title/H1/H2 (timeline §2.1 #3); FAQ questions owned by other pages (SEO §1.2) |
| Legal | notes: none mandatory (not a health page), but the FAQ "Für wen…" needs the "in angepasster Form" qualifier. Audit rows #5, #15–23, #31, #35 apply |
| Booking | `.book#termin` with embed, stays before the FAQ |

## Head
| Slot | Spec |
|---|---|
| title / meta | SEO §1.1 (≤ 60 / ≤ 155 chars) |
| canonical / og:url | `https://gloriafitness.at/` (apex, SEO §4.1) |
| OG image | `og-image.png` (existing) |
| LCP | IMG-EXIST-01 hero, `fetchpriority="high"`, AVIF/WebP ≤ 100 KB (SEO §4.6) |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 0 | Header (C1 + C2) | nav | fixed (`_ia.md` §3) | logo | `nav`, `nav-mobile` → `#termin` |
| 1 | `.hero` (paper) | head term, entity anchor | eyebrow ≤ 40 · H1 (keep current) · intro **35–50 words = entity anchor sentence** (SEO §0.3: Gloria Jeschko, Sportwissenschafterin (MSc), 1:1 Personal Training/Krafttraining, Trainer's Gym Margaretenstraße 87, 1050 Wien, free Kennenlerngespräch) · button ≤ 32 · text link → `#angebote` ≤ 25 · `.trust` 3 × ≤ 28 (use "Dipl. Fitness- und Personaltrainerin (2017)", per legal audit #22) | IMG-EXIST-01 | `hero` → `#termin` |
| 2 | `#angebote` (cream) | the offer | eyebrow · H2 ≤ 45 (no "Kosten") · lead ≤ 25 words (legal audit #20: "Im 10er-Block ist ein Trainingsplan in der App enthalten") · `.intro-call` strong ≤ 45 + p ≤ 20 words · 3 cards: num label, H3, price + `small`, 3 bullets ≤ 50 chars ("Eingangsgespräch", never "Anamnese"), button ≤ 20 · **USt note** (full, `_flows.md` §3.2a) · `.fine` "Einzelcoaching steht allen offen…" (keep) · `.textlink` → KOS ≤ 40 ("alle Preise und Rechenbeispiele") | none | `card-single`, `card-block` → `#termin`; card 03 `waitlist-semi` (F7); `.textlink` → `/personal-training-kosten-wien` |
| 3 | `#themen` (paper) | distribute to landing pages | eyebrow · H2 ≤ 45 generic ("Training für deine Situation") · tiles: `strong` ≤ 35 (owner-keyword phrase of the target) + `span` ≤ 90. **W1:** Rücken, Frauen, Einstieg, Preise & Pakete. **W2:** + Wechseljahre & Osteoporose, Training ab 50 (6 tiles in order: Rücken, Frauen, W&O, 50+, Einstieg, Preise) | none | `_ia.md` §6.1 |
| 4 | `#ueber-mich` `.about-grid` (tint) | E-E-A-T, Person entity | eyebrow · H2 ≤ 30 · bio 50–70 words (legal audit #15: "Training, das Rücksicht auf Beschwerden nimmt") · `.quals` 3–4 items in **legal §4 wording**: "Sportwissenschafterin (MSc), [PLACEHOLDER: Universität, Jahr]: Schwerpunkte Gesundheitsförderung und Prävention" · "Diplomierte Fitness- und Personaltrainerin ([PLACEHOLDER: Akademie], 2017)" · "Erfahrung: Therme Wien Fitness (2022–2023), Praktika in Rehabilitationszentren". **No "medizinische Trainingstherapie" (D13)** · scope sentence (legal: "Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung") · `.quote` ≤ 15 words (Gloria's real words; keep the existing one) | IMG-EXIST-02 | `about` → `#termin` |
| 5 | `#ablauf` `.steps` (cream) | lower the barrier | H2 ≤ 30 · 3 × (H3 ≤ 32 + 15–30 words). Keep the copy, replace "Anamnese" | none | none |
| 6 | `#studio` Anfahrt (paper), `.studio-grid` | local signals, NAP, SCS | **SEO §5.3 order:** H2 ≤ 55 ("Trainingsort: Trainer's Gym in Wien-Margareten") → answer paragraph 40–60 words → `.address` NAP → hours sentence **verbatim** (legal §5.4) → Öffis `[VERIFY]` → Auto/Rad `[VERIFY]` → Eingang `[PLACEHOLDER]` → district sentence (1040/1060/1120, once) → "Route in Google Maps öffnen" (GBP place URL) → **SCS sub-block**: H3 ≤ 40 + 25–40 words with the legal §5a.3 short form ("eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten"; "Termine vereinbaren wir individuell"); `.textlink` → SCS **only after D17** | `.studio-photos`: IMG-SH-02 (entrance; fallback IMG-EXIST-03) + IMG-EXIST-04. Below the text: IMG-SH-03 static map (E7 figure, "© OpenStreetMap-Mitwirkende") wrapped in the Maps link | `studio` → `#termin`; Maps link (`directions_click`) |
| 7 | `.benefits` (cream) | differentiation | H2 ≤ 50 · 3 × (H3 ≤ 32 + 15–25 words). Legal audit #23: "Fortschritte, die du nachvollziehen kannst" | none | none |
| 8 | Ratgeber teaser **(W2)** (paper) | feed the info cluster | eyebrow · H2 ≤ 40 · 3 tiles (UR, KF, OS): title ≤ 35 + teaser ≤ 90 · `.textlink` "Alle Artikel" | none | → articles, `/ratgeber` |
| 9 | `.book#termin` (navy) | conversion | eyebrow fixed · H2 ≤ 50 (no invitation to share health details, `_flows.md` §3.3a) · `.contact-alt` (existing) | none | embed |
| 10 | `#faq` `.faq-wrap` (tint) | PAA + GEO | **6 Q&A per SEO §1.1** (Wie finde ich einen guten Personal Trainer in Wien? · Lohnt sich ein Personal Trainer? · Für wen ist das Training geeignet? · Wo findet das Training statt? · Was passiert beim ersten Termin? · Wann sehe ich erste Ergebnisse?), plus an optional 7th, the price pointer (→ KOS, short USt form). Answers 40–60 words, answer-first, snippet-proof (legal §1.1 #5). Remove the 3 duplicates SEO lists. "Erste Ergebnisse" uses note I wording. "Wo" uses the legal audit #35 text | none | `faq`; links → KOS, SCS (after D17) |
| 11 | Footer (E2) | NAP, nav | `_ia.md` §4 | logo | |

## Schema
SEO §3.2/§3.3: global graph (`#business`, `#gloria`, `#website`, `#trainersgym` Place **with the hours**, per D14) + WebPage + OfferCatalog (no `valueAddedTaxIncluded`, legal §5.1) + FAQPage, with text identical to the visible answers. `knowsAbout` follows legal §4 (D13). SCS as `Place` via `availableAtOrFrom`, no LocalBusiness (D8).

## Notes
- No reviews or testimonials section until real, consented reviews exist (legal §1.3). No `AggregateRating`.
- Owner-blocking (O): MSc vs. "B.Sc." in the Impressum (legal §4). The hero `.trust` and `.quals` must not ship with "MSc" until the owner confirms the degree.
