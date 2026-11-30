# SEO review: ratgeber (hub) · Round 1 · 2026-11-29
Deck: `copy/ratgeber.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` §1.1 (/ratgeber), §3.8, §4.5, §6, BRIEF §2, D10, D11

**Verdict: Approve with minor edits** · **Score: 26/30** · Gates failing: none. G6/G8/G10-dates are n/a for a hub. No `[QUELLE]` tokens.

Spec-conformant hub: Title/meta/H1 match §1.1, 95-word lead with entity anchor and scope sentence, three clusters, one landing link per cluster, author box, CTA. Edits are consistency (tile titles vs Home, „Zuletzt aktualisiert“ wording) and deploy safety (tiles for articles that may not exist yet).

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta | ✓ | Title 49, meta 152 |
| G2 H1 | ✓ | one H1, matches spec |
| G3 Ownership | ✓ | no primary of any article in a Title/H1/H2; H2s are cluster labels |
| G4 Facts | ✓ | no prices needed; „Sportwissenschafterin (MSc, Universität Wien)“, Trainer's Gym, Wien-Margareten |
| G5 No inventions | ✓ | dates are `[PLACEHOLDER]` |
| G6 Answer-first | n/a | no question H2s |
| G7 Health safety | ✓ | scope/referral sentence in the lead; teasers carry no YELLOW claims |
| G8 Sources | n/a | the hub makes no health claim |
| G9 Links | ✓ | RUE, FRA, EIN, WOS, `/#ueber-mich`, `/#termin`; descriptive anchors |
| G10 | partial ✓ | byline + author box present; per-article dates live in the articles |
| G11 No spam | ✓ | |
| G12 Language | ✓ | |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 3 | 2 | 3 | 3 | 2 | 3 | 3 | 1 | **26** |

S4 = 2 (cluster 3 has a single tile). S7 = 2 (CTA only at the end, acceptable for a hub). S10 = 1 until real dates and a rule for keeping them in sync exist (R3).

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| R1 | **must** (dev gate) | S2–S4 tiles | tiles link to 6 articles; HB, BS, KF, KA, OS are not yet written/approved | A tile may only ship if its article ships in the same deploy and passes its gate (404 and broken `ItemList` otherwise). BS tile stays out until legal's gate (D10). Same rule for `ItemList` JSON-LD: list exactly the visible tiles. |
| R2 | **must** | tile teasers with numbers | „7 Kräftigungsübungen …“, „6 Übungen für den oberen Rücken“, „5 Grundübungen …“ | The numbers must equal the final article counts. UR = 7 ✓ (verified in `ratgeber/uebungen-unterer-ruecken`). HB (6) and KA (5) must be re-checked when those decks are reviewed. |
| R3 | should | S1 lead, sentence 3 | „Die Artikel sind sportwissenschaftlich fundiert, nennen ihre Quellen und werden regelmäßig aktualisiert.“ | „Die Artikel sind sportwissenschaftlich fundiert und nennen ihre Quellen. Jeder Artikel zeigt, wann er zuletzt aktualisiert wurde.“ („regelmäßig“ is a promise nobody can audit; the dated line is checkable and matches the schema `dateModified`.) Word count stays ≈ 95. |
| R4 | should | S2–S4 tile line | „Zuletzt aktualisiert: [PLACEHOLDER: Datum]“ | Keep the label, but fill from each article's `dateModified` via a single source (dev: generate, don't type twice). Format „29. November 2026“. |
| R5 | should | S4 tile title | „Übungen bei Osteoporose“ (Home uses „Osteoporose-Übungen für zuhause“) | Use **„Übungen bei Osteoporose“** on hub, Home, WOS and 50plus (one anchor). Spelling: „zu Hause“ (as in the UR article), not „zuhause“. Tell Home's merger. |
| R6 | should | S3 text links | „Personal Trainerin für Frauen in Wien“ → FRA · „Personal Training für Anfänger:innen“ → EIN | ✓ keep. (Anchors carry each target's primary.) |
| R7 | should | S6 CTA | button → `/#termin` | Keep (hub has no matching landing page; D11 applies to articles). Anchor text „Kennenlerngespräch buchen“ ✓. |
| R8 | should | S5 author box | image `alt=""` with name beside it | ✓ keep. Add `Person` `@id` `https://gloriafitness.at/#gloria` to the hub's CollectionPage `author` is **not** needed; keep Person in the global graph only. |
| R9 | should (info) | Impressum | Blattlinie missing (legal audit #7) | Owner/legal TODO already noted; confirm it is in `owner-todos.md` before Wave 2 goes live. |

Accepted as is: Title/meta/H1 (spec); 95-word lead with scope sentence; the three cluster H2s („Krafttraining“ is a plain cluster label, not a target keyword); one landing link per cluster; the „BS tile only after gate“ note; no CTA embed (D11).

## (c) Cannibalization and duplicates
- Hub targets no keyword of its own (brand + „ratgeber krafttraining rücken“). Its cluster H2s contain none of the article primaries (übungen unterer rücken, nackenverspannung übungen, osteoporose übungen, krafttraining anfänger/frauen) ✓.
- Tile teasers differ from each article's meta description ✓ (keep it that way; no copy-paste of metas, or hub and article snippets compete).
- Hub text links to landing pages (RUE, FRA, EIN, WOS) use each landing page's primary as anchor ✓; the hub's own Title „Ratgeber: Krafttraining & Rücken“ does not collide with the `rueckenschmerzen-training-wien` primary („rückentraining wien“).
- Home also links to 3 Ratgeber articles (tiles). Same anchors as the hub (R5) so the signals agree.

## Quellen
No `[QUELLE]` placeholders in this deck, and the hub makes no health claim, so nothing to verify. Cross-check: the hub lead says the articles „nennen ihre Quellen“. The two articles reviewed in this round (UR, NA) now meet that (≥ 3 verified sources each); OS, KF, KA, HB, BS must meet it too before their tiles ship (R1).
