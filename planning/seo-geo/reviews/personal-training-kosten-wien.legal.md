# Legal review: `/personal-training-kosten-wien` · copy v1

**Verdict: CHANGES REQUIRED** · Round 1 · 2026-11-29 · Reviewer: legal (AI, see guidelines-legal.md, "Limit of this review")
Basis: guidelines-legal.md v2, BRIEF §2, D28–D38.

The deck is strong. The USt note, the FITINN cost note, the 10er terms and a neutral market range with no competitor names are all in place. Three blocking fixes are needed, all on snippet-proofing and source accuracy.

---

## Ruling on D36: FAGG withdrawal right → remove the placeholder

The 10er-Block is sold **only in person, at the training location, after the first session** (D36). It is then neither a distance contract nor an off-premises contract under the FAGG. Gloria works regularly at the Trainer's Gym and at FITINN SCS. In my view both count as her "Geschäftsräume" (§ 3 Z 3 FAGG), where clients expect commercial offers. The CJEU's test for business premises, a stand where consumers can expect to be approached commercially, supports this **[prüfen]**. So **no statutory 14-day withdrawal right applies**, and nothing needs to go on the page.

- **Action:** delete the line `[LEGAL: likely not applicable, in-person sale – Hinweis Rücktrittsrecht nach FAGG]` with no replacement. Don't write „kein Rücktrittsrecht“ either; it's not needed and invites dispute.
- **Condition (owner/coordinator):** this holds only while blocks are never sold by phone, email, messenger, online, or by bank transfer agreed before the meeting. If the sales channel changes, the legal review must be redone before that change. Logged as a recommendation for `decisions.md`.

---

## Blocking findings

| ID | Location | Quote | Reason | Required replacement |
|---|---|---|---|---|
| B-1 | S9 F5 (+ JSON-LD) | „Erstattungen gibt es nur in den Ausnahmefällen, die bei den Bedingungen stehen.“ | **Answer to the copywriter's question: not enough.** Snippet-proof rule (§1.1 #5, B4). Quoted alone in Google or an AI answer, the reader sees "almost no refunds" and can't follow the reference. That understates rights the terms actually give, which matters for a consumer-relevant term (§ 6 Abs 3 KSchG transparency). Name both exceptions briefly. | **F5 answer:** „Der 10er-Block ist 12 Monate ab Kauf gültig. Bei längerer Krankheit oder Verletzung mit ärztlicher Bestätigung verlängert sich die Gültigkeit. Termine kannst du bis 48 Stunden vorher kostenlos absagen oder verschieben, spätere Absagen zählen als genutzt. Geld zurück gibt es, wenn ich Termine nicht anbieten kann oder du aus wichtigem Grund, etwa wegen dauerhafter Erkrankung, nicht mehr trainieren kannst. Abschließen kannst du den Block vor Ort nach deinem ersten Training. 850 €, Endpreis, keine USt (Kleinunternehmerin).“ (≈ 80 words; accepted as a legal override of the SEO length target) |
| B-2 | S5 first H2 answer (+ JSON-LD if used) | „Wiener Personal Trainer:innen, die ihre Preise online veröffentlichen, verlangen für einen Einzeltermin (ca. 60 Minuten) meist zwischen rund 80 und 180 €, im Mittel (Median) etwa 110 €.“ | (a) This is the most-quoted sentence on the page, but the source and date sit only in the separate `.fine` note, so a snippet has neither (B6 + B4). (b) „ca. 60 Minuten“ is not accurate: 3 of 9 providers don't state a duration, and 1 is 50 min (market-prices.md §1). | „Was ein Personal Trainer in Wien kostet, hängt von Qualifikation, Ort, Dauer und Paket ab. **Laut unserer Erhebung (9 Wiener Anbieter:innen mit online veröffentlichten Preisen, Stand November 2026)** kostet ein Einzeltermin meist zwischen rund 80 und 180 €, im Mittel (Median) etwa 110 €. **Die Einheiten dauern meist 50 bis 60 Minuten.** Bei Gloria Fitness kostet ein Einzeltermin (60 Minuten) 95 €, im 10er-Block 85 € pro Termin, Endpreise ohne USt.“ |
| B-3 | S5 paragraph | „Auf Vermittlungsplattformen liegt der angegebene Durchschnitt deutlich niedriger, bei rund 50 € pro Stunde. Dort reicht das Angebot von Studierenden bis zu diplomierten Trainer:innen.“ | (a) Plural „Vermittlungsplattformen“, but the source is Superprof only, so the generalisation is wrong. (b) The "Studierende bis diplomiert" description is not documented in our evidence. It also reads as a quality jab at platform trainers (§5.2: no disparagement; differentiate only with Gloria's own facts). | „Bei 10er-Blöcken sinkt der Preis pro Termin auf rund 60 bis 130 €. Auf der Vermittlungsplattform Superprof liegt der dort angezeigte Durchschnitt für Personal Training in Wien bei rund 50 € pro Stunde (Angaben der Inserent:innen, nicht überprüft).“ |

## Non-blocking findings

| ID | Location | Quote | Reason | Suggested text |
|---|---|---|---|---|
| N-1 | S5 second H2 answer | „Im Durchschnitt kostet ein Einzeltermin … etwa 110 € (Median …)“ | "Durchschnitt" and "Median" are different measures. Keep the H2 question wording (SEO), but make the answer precise. | „Typischerweise kostet ein Einzeltermin Personal Training in Wien laut unserer Erhebung etwa 110 € (Median, Stand November 2026). …“ (rest unchanged) |
| N-2 | S5 source note | „Quelle: eigene Erhebung … Stand: November 2026.“ | Fine. **Internal:** the coordinator keeps market-prices.md and screenshots as evidence and re-runs the survey every 6 months (Mai 2027). If a burden-of-proof question ever arises under § 2a UWG, we need these. | — |
| N-3 | S1 lead | „Kein Abo, keine Mitgliedschaft nötig.“ | True for the Trainer's Gym, but as a snippet it can be read as covering the SCS too. | „Kein Abo, und im Trainer's Gym brauchst du keine eigene Mitgliedschaft.“ |
| N-4 | S9 F3 | „Personal Training kostet mehr als ein Fitnessstudio-Abo …“ | **OK.** A generic comparison between types of service; no competitor is identifiable, so § 2a UWG isn't triggered. No disparagement. Keep. | — |
| N-5 | S5 table 3 | „Fitnessstudio-Abo · je nach Studio, oft selbstständig …“ | **OK to keep.** Qualitative, no prices, no identifiable competitor, neutral wording („je nach Studio“). | — |
| N-6 | S4 paragraph | `[QUELLE: Österreichische Bewegungsempfehlungen 2020]` | The statement is correct. Fill in the source before deploy (O). | — |
| N-7 | S6 terms | the whole terms block | **Approved verbatim** (= §5.5, owner-approved D34), with the FAGG line deleted. Add an anchor `id="bedingungen"` so other pages can link to it. Same terms in the written purchase confirmation (O). | — |
| N-8 | S8 | „Aktuelle Preise findest du direkt bei FITINN.“ (plain text) | D37 accepted. Transparency is met without a link. | — |

## Checked and OK
- USt note in full in every price block and short form in price FAQs ✓.
- SCS: same price + „zzgl. eigener FITINN-Mitgliedschaft oder Tagespass“ in the same cell, full cost note, independence statement ✓. No logo, no partnership ✓ (D33 conditions met).
- Hours wording only on the Trainer's Gym row ✓. F2 Krankenkasse/medical framing ✓.
- No „günstig/fair/günstiger als“; Gloria's prices are given neutrally next to the range ✓.

**Owner/coordinator items (O, block deploy not the deck):** [QUELLE] in S4. Image VERIFY. 10er terms in the written purchase confirmation. Only in-person sales (FAGG condition).
