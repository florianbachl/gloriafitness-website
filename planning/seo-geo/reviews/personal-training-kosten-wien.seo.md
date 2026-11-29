# SEO review: personal-training-kosten-wien · Round 1 · 2026-11-29
Deck: `copy/personal-training-kosten-wien.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` v1.1 §6, BRIEF §2, D22, D26, D32–D37

**Verdict: Approve with minor edits** · **Score: 26/30** · Gates failed: none (G8 passes once the source below is inserted)

This is the best GEO page of the set: answer-first everywhere, two calculation tables, a dated and sourced market range, and full USt/FITINN notes. Three edits are blocking: drop the FITINN URL placeholder (D37), insert the source, and get the exact primary phrase into the first 100 words.

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta (56 / 155) | ✓ | |
| G2 H1 | ✓ | „Was kostet ein Personal Trainer in Wien? …“ (58) |
| G3 Ownership | ✓ | owns Kosten, Krankenkasse, Einzel vs 10er, Gültigkeit |
| G4 Facts | ✓ | 4 × 85 € formula (D22), market range per D32, SCS same price + FITINN note, D36 in-person sale |
| G5 No inventions | ✓ | market figures from own dated research |
| G6 Answer-first | ✓ | 42–62 words |
| G7 Health safety | ✓ | F2 = legal wording |
| G8 Sources | ✓ after K2 | one `[QUELLE]` → resolved below |
| G9 Links | ✓ | topics, `/#ueber-mich`, `/#studio`; W2 SCS link deferred |
| G11 No spam | ✓ | |
| G12 Language | ✓ | |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 3 | 2 | 2 | 3 | 3 | 2 | 2 | 3 | **26** |

S5: the exact primary „Personal Trainer Kosten“ is missing from the body. S8: the FITINN/USt notes repeat heavily in S8 (legally required, so accepted). S9: the title is fine, the meta is good.

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| K1 | **must** | Open placeholders + notes („FITINN named“ bullet) | `[PLACEHOLDER: FITINN-Preisseite URL]: only if the coordinator allows the link` | Delete the placeholder. **D37: no outbound link to FITINN.** The plain text „Aktuelle Preise findest du direkt bei FITINN.“ stays as written in S8. |
| K2 | **must** | S4 paragraph | „Für Erwachsene werden muskelkräftigende Übungen an mindestens zwei Tagen pro Woche empfohlen [QUELLE: Österreichische Bewegungsempfehlungen 2020].“ | „Laut den Österreichischen Bewegungsempfehlungen sollen Erwachsene an zwei oder mehr Tagen pro Woche muskelkräftigende Übungen machen.“ Link „Österreichischen Bewegungsempfehlungen“ → source 1 below. Add a „Quellen“ line at the end of the page (body size): „Gesundheitsportal (gesundheit.gv.at): Bewegungsempfehlungen für Erwachsene, abgerufen am 29.11.2026.“ Plus `citation` in the WebPage JSON-LD. |
| K3 | **must** | S1 lead, sentence 1 | „Hier findest du alle Preise von Gloria Fitness auf einen Blick: Einzeltermin, 10er-Block und Rechenbeispiele pro Monat.“ | „Personal Trainer Kosten in Wien auf einen Blick: Hier findest du alle Preise von Gloria Fitness, vom Einzeltermin über den 10er-Block bis zu Rechenbeispielen pro Monat.“ (The primary must be in the first 100 words, §2.7. The lead grows to 50 words.) |
| K4 | **must** | S1 lead, last sentence | „Kein Abo, keine Mitgliedschaft nötig.“ | „Kein Abo, und im Trainer's Gym brauchst du keine eigene Mitgliedschaft.“ (Snippet-proof: quoted alone, the current line is false for the FITINN SCS location.) |
| K5 | should | S5 first H2 | „Was kostet ein Personal Trainer in Wien?“ (repeats the H1 word for word) | „Personal Trainer Preise in Wien: Was ist üblich?“ Keep the answer as is. This covers „personal trainer preise“ (secondary) and avoids an H1 = H2 duplicate. |
| K6 | should | Section order | S4 monthly → S5 market → S6 included | Move **S6 „Was ist im Preis enthalten?“ directly after S3**. That puts the buying info first (price → what's included → monthly cost), with the market context after it. Users comparing prices ask „what do I get“ before „what do others charge“. |
| K7 | should | S5 answer, sentence 2 | „Wiener Personal Trainer:innen, die ihre Preise online veröffentlichen, verlangen für einen Einzeltermin (ca. 60 Minuten) meist zwischen rund 80 und 180 €, im Mittel (Median) etwa 110 €.“ | „Laut unserer Erhebung (9 Wiener Anbieter:innen, Stand November 2026) verlangen Personal Trainer:innen, die ihre Preise online veröffentlichen, für einen Einzeltermin (ca. 60 Minuten) meist rund 80 bis 180 €, im Median etwa 110 €.“ Snippet-proof: the source and date travel with the number when an AI engine quotes the paragraph alone. (Legal has the final say on the wording.) |
| K8 | should | S10 tile 3 | „Training für Anfänger:innen“ | „Personal Training für Anfänger:innen“ (primary-keyword anchor, same as Home H2) |
| K9 | should | S6 H3 terms, FAGG line | `[LEGAL: likely not applicable, in-person sale …]` | SEO is neutral. Legal decides. If deleted, nothing else changes. |
| K10 | should | F5 | short version referring to „Ausnahmefälle, die bei den Bedingungen stehen“ | SEO prefers the current 60-word version (snippet length) **plus** an anchor link „Bedingungen für den 10er-Block“ → `#bedingungen` on the H3. Legal decides whether both refund exceptions must be spelled out. |

Accepted: the H1 shortened to „Preise & Beispiele“, F6 as a 6th FAQ, optional table 3, the source note on market prices, and FITINN named (D33).

## (c) Cannibalization and duplicates
See the cross-page matrix in `reviews/home.seo.md` §c. Page-specific:
- Home F7 („Was kostet Personal Training bei Gloria Fitness?“) and Kosten „Kurz gesagt“ state the same facts, which is fine. The question wording differs (brand vs generic), and Home links here.
- Kosten S8 „Wo trainierst du, und kostet das extra?“ vs Home F4 „Wo findet das Training statt?“: different angle, keep both.
- The S4 Bewegungsempfehlungen sentence also appears in Rücken F3: same fact, same source, acceptable.
- No Kosten H2 targets another page's primary ✓. „Kosten“ appears in no other page's Title/H1/H2 ✓ (EIN made it a paragraph).

## Quellen

| # | Placeholder | Source (verified) | URL | What the page says (verbatim) | Checked |
|---|---|---|---|---|---|
| 1 | S4 `[QUELLE: Österreichische Bewegungsempfehlungen 2020]` | Öffentliches Gesundheitsportal Österreichs, „Bewegungsempfehlungen für Erwachsene“ (based on the Österreichische Bewegungsempfehlungen; expert review: Fonds Gesundes Österreich). Page last updated 8 June 2026. | https://www.gesundheit.gv.at/leben/bewegung/gesund-durch-sport/bewegungsempfehlungen-erwachsene | „an 2 oder mehr Tagen der Woche muskelkräftigende Übungen durchführen“ | 2026-11-29 ✓ supports the sentence as written |
