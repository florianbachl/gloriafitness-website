# Legal review: `/ratgeber` (hub) · copy v1

**Verdict: APPROVED WITH NOTES** · Round 1 · 2026-11-29 · Reviewer: legal (AI, see guidelines-legal.md, "Limit of this review")
Basis: guidelines-legal.md v2 + Addendum Ad-9 (hub pages), D10, D11.

No blocking findings. The hub makes no health claims. The teasers avoid „hilft gegen“ and „löst“, and the lead carries a scope/referral sentence. Under Addendum Ad-9, that sentence plus the author box's „keine Ärztin und keine Physiotherapeutin“ replace notes A/B on a pure listing page. The Bandscheibe tile is correctly gated (D10), and its teaser uses the §3.3 framing.

## Blocking findings
None.

## Non-blocking findings

| ID | Location | Quote | Reason | Suggested text |
|---|---|---|---|---|
| N-1 | S1 lead | „Sie erklären Übungen und Grundlagen für gesunde Erwachsene.“ | This contradicts the Osteoporose tile (exercises for people with a diagnosis) and the Bandscheibe tile. A reader with osteoporosis should see the condition attached. | „Die meisten erklären Übungen und Grundlagen für gesunde Erwachsene. Bei Themen wie Osteoporose oder Bandscheibenvorfall gilt: Training nur nach ärztlicher Freigabe.“ |
| N-2 | S1 lead | „Die Artikel sind sportwissenschaftlich fundiert, nennen ihre Quellen und werden regelmäßig aktualisiert.“ | „regelmäßig aktualisiert“ is a factual promise about an ongoing process (UWG § 2). It is only true if someone actually reviews the articles on a schedule. „fundiert“ is fine because every article lists its sources. | „Die Artikel nennen ihre Quellen und zeigen, wann sie zuletzt aktualisiert wurden.“ Or keep the original if the coordinator logs a review cycle (e.g. every 6 months) in `owner-todos.md`. |
| N-3 | S1 lead | „lass dich bitte zuerst ärztlich untersuchen“ | „untersuchen“ is slightly stronger than the approved „abklären“. Use the standard wording for consistency. | „… lass dich bitte zuerst ärztlich abklären.“ |
| N-4 | Impressum / MedienG (not in this deck) | — | Once the Ratgeber is live, the site carries editorial content. The Blattlinie and the rest of audit row 7 become **H** and **block go-live of the Ratgeber pages** (not this deck). (O) | „Blattlinie: Information über Krafttraining, Bewegung und Gesundheitsförderung sowie Präsentation des Angebots von Gloria Fitness.“ |
| N-5 | S2 tiles „Zuletzt aktualisiert“ | `[PLACEHOLDER: Datum]` | Must equal each article's visible „Stand“ and its `dateModified`. Don't auto-bump dates without a real edit (a misleading freshness signal). | — |

## Checked and OK
Title/meta neutral ✓ · teasers without yellow/red claims ✓ · „Training bei Osteoporose“ („bei“, §1.2) ✓ · Osteoporose cluster intro „mit ärztlicher Freigabe und klaren Sicherheitshinweisen“ ✓ · BS tile gated (D10), teaser per §3.3 ✓ · author box: credentials per §4, „Trainerin, keine Ärztin und keine Physiotherapeutin“ ✓ · no Calendly embed (D11) ✓ · no FITINN, no prices (so no P note needed) ✓.

**O items:** dates; Impressum/Blattlinie before the Ratgeber goes live (§8 item 2).
