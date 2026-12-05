# Legal review: Home `/` · copy v1

**Verdict: APPROVED WITH NOTES** · Round 1 · 2026-11-29 · Reviewer: legal (AI, see guidelines-legal.md, "Limit of this review")

No blocking findings. All audit items from guidelines §6 that concern the home page are fixed: knowsAbout is a dev item, quals, „Training nach Beschwerden“, the inclusions lead, Anamnese, timelines, the USt note and the SCS note.

## D33 (FITINN named) conditions check
- No logo / brand imagery, and FITINN not in alt texts ✓
- No implied partnership or endorsement ✓
- Independence statement in the SCS sub-block ✓
- Membership/day-pass note next to every SCS mention (sub-block, F4, footer) ✓
- No fixed SCS days ✓
→ **D33 conditions met.** Optional hero eyebrow „Personal Training · Wien 1050 & SCS“: allowed, because the nearby SCS section carries the note.

## Blocking findings
None.

## Non-blocking findings

| ID | Location | Quote | Reason | Suggested text |
|---|---|---|---|---|
| N-1 | Trust item 2 | „Dipl. Fitness- und Personaltrainerin (2017)“ (too long) | Short form approved. | „Dipl. Personaltrainerin (PFA, 2017)“ |
| N-2 | S2 `.fine` 10er line | „Der 10er-Block ist 12 Monate ab Kauf gültig. Absagen sind bis 48 Stunden vorher kostenlos. Alle Bedingungen findest du auf der Preisseite.“ | Approved as a short form. Link directly to the terms anchor. | „… Alle Bedingungen, auch zu Verlängerung und Erstattung, findest du auf der Preisseite.“ → link `/personal-training-kosten-wien#bedingungen` |
| N-3 | F1 checklist item 1 | „Ausbildung: ein Studium oder ein anerkanntes Diplom.“ | „anerkannt“ suggests official recognition. Gloria's PFA diploma is a private diploma, so the reader may assume it is state-recognised. | „Ausbildung: ein einschlägiges Studium oder ein Trainer-Diplom.“ |
| N-4 | S6 studio paragraph | „abseits vom üblichen Fitnessstudio-Trubel“ | Unverified atmosphere claim. The studio is open to everyone, and the Frauen page marks the same idea as [VERIFY]. Generic puffery, low risk, but keep it consistent: owner confirms, or replace. | „… mit Platz und Geräten für gutes Krafttraining.“ (end the sentence there) |
| N-5 | S6 | `[VERIFY]` Öffis/Auto, `[PLACEHOLDER]` Eingang | Must stay marked until confirmed (BRIEF) ✓ (O). | — |
| N-6 | F1 schema | checklist in or out of the FAQPage | Either way is fine, but schema text = visible text (§2.3 #6). | — |
| N-7 | S8 Ratgeber teaser (W2) | „Osteoporose-Übungen für zuhause: Behutsame Übungen … mit Sicherheitshinweisen.“ | OK. Re-check once the article is reviewed, so the teaser matches its final framing. | — |

## Checked and OK
Entity intro with „MSc, Universität Wien“ ✓ · bio scope sentence ✓ · quals per §4 ✓ · F3 „in angepasster Form“ + referral ✓ · F6 = note I ✓ · F7 USt short form ✓ · hours verbatim ✓ · „Einzelcoaching steht allen offen“ ✓ · W2 tile „mit ärztlicher Freigabe“ ✓.

**Dev reminder (not copy):** JSON-LD `knowsAbout`/`hasCredential` fixes (§4) and `openingHoursSpecification` placement (audit #34) are still open in the live schema partial.
