# Legal review: `/krafttraining-fuer-frauen-wien` · copy v1

**Verdict: APPROVED WITH NOTES** · Round 1 · 2026-11-29 · Reviewer: legal (AI, see guidelines-legal.md, "Limit of this review")

No blocking findings. The bone/posture lines and the waitlist implementation meet §1.2 and §5b.

## Answers to the copywriter's "check first" points
- **Bone and posture line (S3 benefit 2):** „Knochen reagieren auf Belastung. Gezieltes Krafttraining kann helfen, die Knochen gesund zu halten, und zu einer aufrechteren Haltung beitragen.“ **Approved**, provided the [QUELLE] is filled (gesundheit.gv.at or WHO 2020). Without a source, delete the first sentence (O).
- **S4 Wechseljahre line:** approved with source. A single training-related sentence doesn't trigger note G (no hormone statements). If the page grows more Wechseljahre content, add G.
- **„Viele fühlen sich … selbstbewusster“:** approved (subjective, non-medical).
- **Age examples (25/45/65):** fine. Neutral life-stage examples, not stereotypes. Keep.
- **Waitlist:** consent text verbatim ✓, not pre-ticked ✓, email only required ✓, no health free text ✓, no newsletter checkbox ✓, double opt-in ✓, "no place guaranteed" ✓. Dropping the mailto fallback is correct (it would bypass DOI). Notes N-1 to N-4 refine it.

## Blocking findings
None.

## Non-blocking findings

| ID | Location | Quote | Reason | Suggested text |
|---|---|---|---|---|
| N-1 | DOI email | (whole email) | The DOI email must contain **no advertising** (no "Bis dahin 1:1 buchen" CTA, no offers). Otherwise it can itself count as unsolicited advertising (§ 174 TKG). The current text is clean; keep it that way. The CTA belongs on the confirmation page only (OK there). | — |
| N-2 | DOI + confirmation email footer | „Gloria Fitness · Gloria Jeschko, MSc · Trainer's Gym, Margaretenstraße 87, 1050 Wien …“ | Sender identification is fine with the Impressum link. The Trainer's Gym is a training location, not the provider's address. Avoid implying it is the legal seat. | „Gloria Fitness · Gloria Jeschko, MSc · getfit@gloriafitness.at · Impressum · Datenschutz“ (drop the street line, or label it „Trainingsort: Trainer's Gym, …“) |
| N-3 | Unsubscribe page | „Deine E-Mail-Adresse wird gelöscht.“ | Brevo typically keeps unsubscribed addresses on a suppression/blocklist so that no further emails are sent. That isn't full deletion. The text must match the real configuration. | „Du bist von der Warteliste abgemeldet und bekommst keine E-Mails mehr. Deine Daten werden von der Warteliste gelöscht. Damit du nicht erneut angeschrieben wirst, bleibt nur ein Sperrvermerk.“ (dev to confirm the Brevo behaviour) |
| N-4 | Datenschutz `#warteliste` | [PROVIDER] | Fill in: Brevo (Sendinblue SAS, Paris, [PLACEHOLDER: Anschrift lt. Brevo-AVV]), an EU processor, so no third-country paragraph is needed unless Brevo sub-processors require it. Sign the DPA. **Disable open/click tracking** in Brevo, because the Datenschutz text says we don't track. The Datenschutz section must be live before the form (O). | — |
| N-5 | F3 | `[VERIFY: Satz zur ruhigen Atmosphäre]` | Use only if the owner confirms it. Otherwise delete (as planned). | — |
| N-6 | S8 cards | 10er price without terms link | Same as other pages. | `.textlink` „Bedingungen für den 10er-Block“ → `/personal-training-kosten-wien#bedingungen` |
| N-7 | S6 table | „kleine Gruppe ([PLACEHOLDER: Gruppengröße])“ | Don't state a number until it's fixed. Delete the parenthesis if unknown. | — |

## Checked and OK
Note A before the first H2 ✓ · „in angepasster Form“ ✓ · „Einzelcoaching steht allen offen“ (GlBG) ✓ · F1 = note I ✓ · F4 health-check referral ✓ · no pregnancy/Rückbildung/cycle topics ✓ · USt note ✓ · credentials per §4 ✓.

**O items:** two [QUELLE], Brevo endpoint/DPA/tracking off, retention period (12 months) confirmed by owner, DOI link validity, Datenschutz section live, image VERIFY, PFA name.
