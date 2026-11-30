# SEO review: personal-training-scs · Round 1 · 2026-11-29
Deck: `copy/personal-training-scs.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` §1.1 (SCS), §2, §3.7, §6, BRIEF §2, D17/D28, D33, D37

**Verdict: Approve with minor edits** · **Score: 26/30** · Gates failing now: none that need a rewrite. **Deploy is blocked by 5 open `[VERIFY]`/`[PLACEHOLDER]` tokens** (R2). Gate G5 allows them in a draft, but the grep gate (§4.10) will stop the build.

Strongest of the three location-style pages: FITINN cost note on every price line and every SCS mention, independence statement right after note A, no hours/days for FITINN, no facility claims, D37 plain-text price pointer, unique content. The edits are about keyword fit (Mödling), one unverified claim (F2), the district list, and a missing internal link.

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta | ✓ | Title 58, meta **149** (deck says 151), primary „Personal Training SCS Vösendorf“ at the front. See R4 for a better Title |
| G2 H1 | ✓ | one H1; co-primary „Personal Training bei der SCS in Vösendorf“ (FITINN in H1 = D33 override, accepted) |
| G3 Ownership | ✓ | no „personal trainer wien“ in Title/H1/H2; owns SCS Ort / Mitgliedschaft / Tage / Preise dort. Kosten F4 duplicates the price question: see (c) |
| G4 Facts | ✓ | 95 €, 850 €, 85 €, full USt note in the price block, MSc Universität Wien, hours wording only for the Trainer's Gym, FITINN note on every price line, plain-text pointer (D37) |
| G5 No inventions | ✓ with R1, R2 | F2 states an unconfirmed fact („dein 10er-Block gilt für beide Standorte“) |
| G6 Answer-first | ✓ | all 8 answers 45–55 words |
| G7 Health safety | ✓ | note A and E present; nothing else medical |
| G8 Sources | n/a | no health claims, no `[QUELLE]`. External facts checked: see „Quellen“ |
| G9 Links | ✓ after R6 | KOS, RUE, FRA, 50P, `/#studio`. Missing: WOS and EIN links |
| G11 No spam | ✗ → ✓ after R3 | the same six-place district list appears twice (Auf einen Blick + S5) |
| G12 Language | ✓ | |
| G10 | n/a | landing page |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 2 | 2 | 3 | 3 | 3 | 3 | 2 | 2 | **26** |

S3 = 2 (Treffpunkt, Parken, Öffis still `[VERIFY]`). S4 = 2 (no first-hand line; not needed for 600–900 words, but one real sentence on training outside the home studio would help). S9 = 2 (Title lacks the only measured keyword). S10 = 2 (no visible „Stand“ line).

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| R1 | **must** | S8 F2 „Kann ich zwischen SCS und Margareten wechseln?“, answer | „Ja, nach Absprache kannst du … wechseln. Die Preise sind an beiden Orten gleich, und dein 10er-Block gilt für beide Standorte. Beachte: …“ | **Until the owner confirms:** „Ja, nach Absprache kannst du zwischen dem FITINN in der SCS und dem Trainer's Gym in 1050 Wien wechseln. Die Preise sind an beiden Orten gleich. Wie das bei einem 10er-Block funktioniert, besprechen wir im Kennenlerngespräch. Beachte: Für Termine im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass, der nicht im Preis enthalten ist.“ (56 words.) If the owner confirms „ja, beide Standorte“, restore the original sentence and delete `[VERIFY: owner]`. The „Wechsel nach Absprache“ itself also needs owner OK (BRIEF: SCS days are individual). Add to `owner-todos.md`. |
| R2 | **must** | Open tokens | `[VERIFY: Treffpunkt im FITINN]` (S3 answer), `[VERIFY: Parken in der SCS]` (S3), `[VERIFY: Öffis Trainer's Gym]` (S5 table), `[VERIFY: … Wechsel …]` (F2), `[PLACEHOLDER: Google-Maps-Link]` (S3) | Resolve before deploy or use the fallbacks: (1) **delete** the sentence „Wir treffen uns zum vereinbarten Termin [VERIFY: Treffpunkt im FITINN].“ and let the answer end with the membership sentence (≈ 44 words, still in range); (2) **delete** the „Auto“ line (parking is not in the fact sheet; do not guess); (3) Öffis cell stays the same `[VERIFY]` as Home until the coordinator confirms U4/bus lines; (4) F2 → R1; (5) Maps link: use the plain Google-Maps search URL for „Westfield Shopping City Süd“ (the mall, not a FITINN pin) so no FITINN branding is needed. |
| R3 | **must** | S2 „Auf einen Blick“, bullet „Für wen“ | „alle aus Vösendorf, Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf und Wien-Liesing (1230)“ | „Menschen aus dem Süden von Wien und dem Bezirk Mödling“ (the single place list stays in S5, §2.8 / spec „one sentence, no list spam“) |
| R4 | should | `<title>` (and og:title) | „Personal Training SCS Vösendorf im FITINN \| Gloria Fitness“ (58) | „Personal Trainer Mödling & SCS Vösendorf \| Gloria Fitness“ (58). Reasons: „personal trainer mödling“ (50/mo, KD 13) is the only measured keyword and is currently in no Title/H1; a Title that reads „Personal Training … im FITINN“ looks in the SERP like FITINN's own PT product (FITINN sells personal training itself, see Quellen Q3), which is the confusion legal's independence statement is meant to prevent. FITINN stays in H1, og:title, body and schema (D33 allows, does not require, it in the Title). Keep the current Title only if the owner insists on the brand in the SERP. The deck's own „Mödling-first“ alternative is almost the same; this is the version with „SCS“. |
| R5 | should | S5 H2 „Für wen ist der Standort praktisch?“, answer | „Der Standort in der SCS ist praktisch, wenn du im Süden von Wien oder im Bezirk Mödling wohnst oder arbeitest, etwa in Vösendorf, Mödling, … Wien-Liesing (1230). Wer ohnehin … verbinden.“ | „Der Standort in der SCS ist praktisch, wenn du eine Personal Trainerin in der Nähe von Mödling oder im Süden von Wien suchst, etwa in Vösendorf, Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf oder Wien-Liesing (1230). Wer ohnehin in der Shopping City Süd arbeitet oder einkauft, kann das Training gut mit dem Alltag verbinden.“ (54 words.) Gets the co-primary into the first 100 words of the answer without claiming a Mödling studio („in der Nähe von“). The „arbeitet oder einkauft“ sentence is harmless; SEO has no objection. |
| R6 | should | S7 H2 „Gleiche Schwerpunkte wie in Margareten?“, answer | link text only on „Rückentraining“, „Krafttraining für Frauen“, „Krafttraining ab 50“; „in den Wechseljahren“ and „Einstieg ohne Vorerfahrung“ unlinked | Link „Krafttraining in den Wechseljahren“ → `/krafttraining-wechseljahre-osteoporose-wien` and „Einstieg ohne Vorerfahrung“ → anchor „Personal Training für Anfänger:innen“ → `/personal-training-einsteiger-wien`. Shorten the 50P anchor to „Krafttraining ab 50“. |
| R7 | should | Footer of the page / Quellen position | none | Add `.fine` „Stand: Dezember 2026“ (= `dateModified`). Prices and the membership rule are time-sensitive. |
| R8 | should | S6 below-cards sentence | „Aktuelle Preise findest du direkt bei FITINN.“ | Keep (D37). Add nothing. Also keep F1's identical sentence, one per block is enough: **remove it from F1** so FITINN price pointer appears once in S6 and F1 only repeats the cost note. |
| R9 | should | Meta description | „… Gleiche Preise wie in Wien, FITINN-Eintritt extra.“ (149) | Add the entity: „1:1 Personal Training im FITINN in der Shopping City Süd (Vösendorf) mit Gloria Jeschko, nah an Mödling und Wien-Süd. Gleiche Preise wie in Wien, FITINN-Eintritt extra.“ (≈ 168, too long.) Instead: „1:1 Personal Training mit Gloria Jeschko im FITINN in der Shopping City Süd (Vösendorf), nah an Mödling. Gleiche Preise wie in Wien, FITINN-Eintritt extra.“ (153) |
| R10 | should (dev/schema) | JSON-LD Place | – | `Place` name „FITINN Westfield Shopping City Süd“, `address` = PostalAddress with `addressLocality` Vösendorf, `postalCode` 2334, `addressCountry` AT. Add `streetAddress` only after the owner supplies it (the Westfield listing shows „Bürocenter B4, 2334 Vösendorf-Süd“; do not copy it without confirmation). No `openingHours`, no `telephone`, no `url` to FITINN (D37 spirit: no outbound link). |

Accepted as is: FITINN in H1/og:title (D33); independence statement after note A (verbatim legal §5a.1); every price line „zzgl. eigener FITINN-Mitgliedschaft oder Tagespass“; cost note above and below the cards; S5 comparison table (§2.4: Ort, Anfahrt, Mitgliedschaft, Termine, Preis); „Termine individuell, keine fixen Tage“; the FAQ F1/F3 wording; S7 answer „Welche Geräte wir nutzen, besprechen wir im Kennenlerngespräch“ (no facility claim); S10 line above the embed; the D36 card footnote; FAQ count (3).

## (c) Cannibalization and duplicates
- **vs Home** (H3 „FITINN“ section + teaser): Home keeps a 71-word SCS paragraph that links here. The SCS page must stay the owner of „Mitgliedschaft / Tage / Ort / Preise dort“ ✓ (registry). Home answers „Wo findet das Training statt?“ only for Margareten + one SCS line ✓.
- **vs Kosten**: Kosten F4 „Was kostet das Training im FITINN in der SCS?“ answers a question the registry assigns to SCS („Preise dort“). Not blocking. Ask the Kosten copywriter to cut Kosten F4 to one sentence + link to `/personal-training-scs` (same facts, different framing; today's near-duplicate sentences would split the passage in AI answers).
- **Head terms**: the SCS page never uses „personal trainer wien“ in Title/H1/H2 ✓; „Wien-Süd/Liesing“ appears only in the body. Home owns the head term.
- **Unique-content rule (≥ 60 %)**: shared with other pages = price cards + bullets, USt note, note A, note E, book block. Roughly 25 % shared. ✓
- **Brand-keyword hook**: „fitinn personal training“ / „fitinn trainer“ appear nowhere as a phrase in H1/H2 (H1 has „1:1 im FITINN“, which is the allowed location use). Do not add „FITINN Personal Training“ in any heading or link anchor.
- **Doorway check**: only one location page; no district pages ✓.

## Quellen
No `[QUELLE]` tokens (no health claim). External facts used on the page, checked 29.11.2026:

| # | Statement in deck | Source | URL | What it says | Supports? |
|---|---|---|---|---|---|
| Q1 | „Badner Bahn, Haltestelle Vösendorf SCS“ | Westfield Shopping City Süd: „Badner Bahn“ | https://www.westfield.com/de/austria/scs/services/services-badnerbahn | „(Station Vösendorf SCS)“, also „Haltestelle Vösendorf Shopping City Süd“; ca. 30 min from the city centre | ✓ (keep the fact-sheet spelling „Vösendorf SCS“) |
| Q2 | „FITINN … Level 1“ | Westfield Shopping City Süd: FITINN listing | https://www.westfield.com/de/austria/scs/geschafte/fitinn/71853 | „Level 1“; address „Bürocenter B4“, „2334 Vösendorf-Süd“ | ✓ Level 1, 2334 Vösendorf |
| Q3 | context for the independence statement | same page | same URL | „Personal Trainer nach Terminvereinbarung“ are offered by FITINN itself (links to fitinn.at) | **Info for legal/coordinator:** FITINN sells its own PT, so the independence statement and the Title in R4 matter. Do not copy any other FITINN facility or hours claim from this page (D33: no facility claims) |
