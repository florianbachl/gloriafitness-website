# SEO review: home · Round 1 · 2026-11-29
Deck: `copy/home.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` v1.1 §6, BRIEF §2, D18–D38 (D33 FITINN named = accepted, D36, D37)

**Verdict: Approve with minor edits** · **Score: 25/30** · Gates failed: none

A strong deck. The entity anchor, FAQ ownership, prices, USt and FITINN notes are clean. The required edits are small: the FAQ schema decision for the F1 checklist, one tile anchor, and fewer repetitions.

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta (60 / 145) | ✓ | primary at the front |
| G2 H1 | ✓ | „Personal Trainerin in Wien 1050 …“ |
| G3 Ownership | ✓ | duplicates removed; F7 is brand-specific (OK, see §c) |
| G4 Facts | ✓ | prices, hours verbatim, USt full, FITINN note, MSc Universität Wien |
| G5 No inventions | ✓ | `[VERIFY]`/`[PLACEHOLDER]` used correctly (they block deploy, not the copy) |
| G6 Answer-first | ✓ | FAQ 44–60 words; studio answer 49 words |
| G7 Health safety (pre-check) | ✓ | F3 „in angepasster Form“ + referral |
| G8 Sources | n/a | no health claims needing a source |
| G9 Links | ✓ | → Kosten (textlink + F7), topic tiles, W2 SCS link deferred |
| G10 Ratgeber E-E-A-T | n/a | |
| G11 No spam | ✓ | |
| G12 Language | ✓ | |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 2 | 2 | 3 | 2 | 3 | 2 | 2 | 3 | **25** |

S3/S4: little first-hand concreteness (no real „so arbeite ich“ detail). S6: the F1 checklist/schema question is open. S8: „Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten“ appears 4×. S9: the meta could carry a stronger reason to click.

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| H1 | **must** | S10 F1 + note for dev | Checklist „include it in schema too or leave it out of both“ (undecided) | **Decision: include the checklist in the visible answer AND in the FAQPage text** (schema = visible text). The FAQPage `text` = answer paragraph + „1. Ausbildung: ein Studium oder ein anerkanntes Diplom. 2. Erfahrung mit deinem Thema, zum Beispiel Einstieg, Rücken oder Wechseljahre. 3. Ein Plan mit Begründung statt zufälliger Workouts. 4. Klare Preise: Endpreis, Paketbedingungen, was inklusive ist. 5. Ein kostenloses Erstgespräch, in dem du merkst, ob es passt.“ Lists are exactly what AI answers extract for „Wie finde ich einen Personal Trainer in Wien?“. |
| H2 | **must** | S3 tile 5 title | „Training für Anfänger:innen“ | „Personal Training für Anfänger:innen“ (30 chars ≤ 35). The anchor must carry the target's primary (guideline §4.5 #1); this is the strongest internal link to EIN. Apply the same in Kosten S10, Frauen S11, Rücken S12. |
| H3 | should | S6 answer-first paragraph, last sentence | „Wir trainieren nach Terminvereinbarung, mit Platz und Geräten für gutes Krafttraining, abseits vom üblichen Fitnessstudio-Trubel.“ | „Wir trainieren nach Terminvereinbarung, mit Platz und Geräten für gutes Krafttraining.“ (The atmosphere claim is unverified, see the Frauen `[VERIFY]`. The answer stays at 44 words.) |
| H4 | should | S2 lead | „Einzeltermin oder regelmäßiges Coaching: Alle Preise inklusive Betreuung. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Im 10er-Block ist ein Trainingsplan in der App enthalten.“ | „Einzeltermin oder regelmäßiges Coaching: Alle Preise inklusive Betreuung und Studio-Eintritt im Trainer's Gym. Im 10er-Block ist zusätzlich ein Trainingsplan in der App enthalten.“ (Cuts one of the 4 „Studio-Eintritt“ repetitions. Keep it in S6 and F4; drop it from F7, see H5.) |
| H5 | should | S10 F7 answer | „… Das sind Endpreise, keine USt (Kleinunternehmerin). Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Das Kennenlerngespräch ist kostenlos. Mehr dazu: Preise und Rechenbeispiele im Überblick.“ | „… Das sind Endpreise, keine USt (Kleinunternehmerin). Das Kennenlerngespräch ist kostenlos. Alle Details und Rechenbeispiele pro Monat findest du unter Preise und Rechenbeispiele im Überblick.“ (keep the link; 52 words) |
| H6 | should | Head, meta | „Personal Training in Wien 1050 mit Sportwissenschafterin Gloria Jeschko. Einzeltermin 95 €, 10er-Block 850 € (Endpreise). Kennenlernen kostenlos.“ (145) | „Personal Trainerin in Wien 1050 · Sportwissenschafterin Gloria Jeschko. Einzeltermin 95 €, 10er-Block 850 € (Endpreise). Kennenlernen kostenlos.“ (144). This puts the head term „Personal Trainerin … Wien“ in the snippet, where Google bolds it. |
| H7 | should | S1 trust item 2 | „Dipl. Fitness- und Personaltrainerin (2017)“ (43 chars, breaks layout) | SEO has no ranking stake here. Take legal's short form if approved, „Dipl. Personaltrainerin (PFA, 2017)“; otherwise dev allows a line break. Don't drop the item: it is an E-E-A-T signal. |
| H8 | should | S4 bio, sentence 2 | „Krafttraining muss weder kompliziert noch einschüchternd sein, finde ich.“ | Keep, and add one real first-hand sentence from the Gloria interview (timeline §1.3), e.g. `[PLACEHOLDER: 1 Satz, wie Gloria eine erste Einheit typischerweise aufbaut]`. Raises S4 to 3. Do not invent it. |
| H9 | should | Footer slot | „Stand: Dezember 2026“ | OK. Dev: `WebPage.dateModified` must match the deploy date (2026-12-10). |

Accepted as is: FITINN H3 and text (D33), no outbound FITINN link (D37), D36 card footnote, the F2/F3 wording, and the district sentence.

## (c) Cannibalization and duplicate questions (all 5 Wave 1 decks)

| Question / topic | Appears on | Verdict |
|---|---|---|
| „Was kostet …“ | Home F7 (brand: „bei Gloria Fitness“), Kosten H1 + S5 H2 (generic „ein Personal Trainer in Wien“) | ✓ distinct intents. Home F7 links to Kosten. Kosten: rename S5 H2 (see Kosten review K3) so the H1 isn't repeated. |
| „Wo findet das Training statt?“ | Home F4; Kosten S8 H2 „Wo trainierst du, und kostet das extra?“ | ✓ different angle (location vs cost). Keep both. |
| Erster Termin | Home F5 „Was passiert beim ersten Termin?“ (owner); EIN S3 „Wie läuft der Einstieg ab?“ (3-step process), EIN F3 „Was mitbringen?“, EIN F5 „Worauf achten?“ | ✓ no identical question. |
| Vorerfahrung / Anfängerin | EIN F1 „Muss ich Vorerfahrung … haben?“ (owner); **FRA F4 „Kann ich auch als komplette Anfängerin starten?“** | ⚠ near-duplicate intent → FRA F4 out of the FAQ (see Frauen review F3). |
| Wie oft trainieren | RUE F3 „… bei Rückenbeschwerden“; Kosten S4 paragraph (same Bewegungsempfehlungen sentence) | ✓ RUE is scoped to back pain. The generic owner is Ratgeber Anfänger (W2). The repeated sourced sentence is a fact, which is fine. |
| Ergebnisse / Veränderungen | Home F6 (general); RUE F4 „Wann merke ich erste Veränderungen?“ | ⚠ similar wording. RUE F4 is scoped to back pain in the question but not in the answer → see Rücken review R6. |
| Hilft Krafttraining bei Rückenschmerzen? | RUE H2 only | ✓ (removed from Home) |
| Zu muskulös / Frauengruppe / Frauenstudio | FRA only | ✓ |
| Krankenkasse | Kosten F2 only | ✓ |
| Title/H1 primaries | Home „personal trainerin wien“ · KOS „personal trainer kosten (wien)“ · FRA „krafttraining für frauen wien“ + „personal trainerin für frauen“ · RUE „rückentraining wien“ / „training bei rückenschmerzen“ · EIN „personal training für anfänger“ | ✓ no overlap. Home has no niche keyword in any H2. |
| Shared blocks | price cards (4 pages), „Deine Trainerin“ quals (3 pages), steps | ✓ boilerplate is acceptable. Each page's body is otherwise unique. |

## Quellen
Not needed on this page (no health claims beyond legal-green phrases).
