# SEO review: rueckenschmerzen-training-wien · Round 1 · 2026-11-29
Deck: `copy/rueckenschmerzen-training-wien.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` v1.1 §6, legal §2–3, BRIEF §2

**Verdict: Approve with minor edits** · **Score: 27/30** · Gates failed: none, once the 3 sources below replace the `[QUELLE]` tokens. Without them, G8 fails and deploy is blocked.

The safest and most quotable landing page of the set. Order note A + B → answer → box C → depth follows legal exactly, the scope statement is clear, and the answers are snippet-proof. Main fix: switch the German NVL to the **Austrian Leitlinie Kreuzschmerz 2018** plus gesundheit.gv.at, both verified.

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta (56 / 150) | ✓ | |
| G2 H1 | ✓ | kept; 62 chars (H1 has no hard limit, OK) |
| G3 Ownership | ✓ | F3 scoped to „bei Rückenbeschwerden“; no Ratgeber primary in H2 |
| G4 Facts | ✓ | MSc Universität Wien, „ab 85 € pro Termin im 10er-Block“, USt |
| G5 No inventions | ✓ | |
| G6 Answer-first | ✓ | S3 red-flag H2 without a 40–60-word answer = **accepted legal override** (legal §3.1) |
| G7 Health safety | ✓ | A + B + C + D, all verbatim |
| G8 Sources | ✓ after R1–R4 | 3 placeholders → all resolved |
| G9 Links | ✓ | → KOS, `/#ueber-mich`, EIN, FRA; W2 Ratgeber links after box C ✓ |
| G11 No spam | ✓ | |
| G12 Language | ✓ | „Zuweisung (Überweisung)“ ✓ |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 2 | 3 | 3 | 3 | 3 | 2 | 2 | 3 | **27** |

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| R1 | **must** | S2 H2 answer, sentence 2 | „Leitlinien empfehlen bei unspezifischen Kreuzschmerzen in der Regel, aktiv zu bleiben [QUELLE: NVL].“ | „Die österreichische Leitlinie zu Kreuzschmerzen empfiehlt bei unspezifischen Kreuzschmerzen, im Alltag möglichst aktiv zu bleiben und auf Bettruhe zu verzichten [Q1].“ (An Austrian source is the better E-E-A-T fit for a Vienna page. The answer stays at ~55 words.) |
| R2 | **must** | S2 follow-up, sentence 2 | „Das betrifft die meisten Kreuzschmerzen [QUELLE: Anteil unspezifisch].“ | „Bei der überwiegenden Mehrheit der Betroffenen lässt sich keine bestimmte Ursache finden [Q2].“ (Matches the source verbatim in meaning. **No percentage**: the gesundheit.gv.at „85 %“ refers to lifetime prevalence, not to the unspecific share.) |
| R3 | **must** | S5 H2 answer, sentence 1 | „Bei unspezifischen Kreuzschmerzen wird meist empfohlen, aktiv zu bleiben [QUELLE: NVL / gesundheit.gv.at].“ | „Bei unspezifischen Kreuzschmerzen wird empfohlen, aktiv und in Bewegung zu bleiben [Q2].“ |
| R4 | **must** | S11 FAQ F3, sentence 1 | „Für Erwachsene werden muskelkräftigende Übungen an mindestens zwei Tagen pro Woche empfohlen [QUELLE: Österreichische Bewegungsempfehlungen 2020].“ | „Laut den Österreichischen Bewegungsempfehlungen sollen Erwachsene an zwei oder mehr Tagen pro Woche muskelkräftigende Übungen machen [Q3].“ In FAQPage JSON-LD: the same text without the marker. |
| R5 | **must** | „Quellen“ section | 3 × `[QUELLE: …]` | 1. Bundesministerium (BMASGK) & Österreichische Ärztekammer: Update der evidenz- und konsensbasierten Österreichischen Leitlinie für das Management akuter, subakuter, chronischer und rezidivierender unspezifischer Kreuzschmerzen 2018 („LL Kreuzschmerz 2018“), Kap. 5.2 Bettruhe, S. 42. sozialministerium.gv.at, abgerufen am 29.11.2026. · 2. Öffentliches Gesundheitsportal Österreichs: Rückenschmerzen – Kreuzschmerzen. gesundheit.gv.at, abgerufen am 29.11.2026. · 3. Öffentliches Gesundheitsportal Österreichs: Bewegungsempfehlungen für Erwachsene. gesundheit.gv.at, abgerufen am 29.11.2026. (URLs in the table below. Also add them as `citation` in the WebPage JSON-LD.) |
| R6 | should | S2 H2 answer, sentence 3 | „Eine kräftigere Rumpf- und Rückenmuskulatur kann die Wirbelsäule im Alltag unterstützen.“ | Keep the wording (legal-safe) and append [Q2]. gesundheit.gv.at states „Eine kräftige Rückenmuskulatur stützt und entlastet die Wirbelsäule.“ Our „kann … unterstützen“ is softer than the source, so the claim is covered. |
| R7 | should | S11 F4 answer | „Viele merken nach einigen Wochen regelmäßigen Trainings, dass Alltagsbewegungen leichter fallen. …“ (identical to Home F6, sentence 1) | „Viele merken nach einigen Wochen regelmäßigen Rückentrainings, dass Alltagsbewegungen wie Heben oder langes Sitzen leichter fallen. Wie schnell sich etwas verändert, ist individuell und hängt unter anderem von deiner Ausgangslage, Regelmäßigkeit, Schlaf und Ernährung ab. Bestimmte Ergebnisse kann ich nicht versprechen. Gemeinsam prüfen wir regelmäßig, was sich im Alltag verändert.“ This differentiates it from Home F6 and scopes it to the page topic (legal to confirm). |
| R8 | should | S12 tile | „Training für Anfänger:innen“ | „Personal Training für Anfänger:innen“ (primary anchor) |
| R9 | should | og:title (62) | „Training bei Rückenschmerzen in Wien: Kraft statt Schonhaltung“ | OK for social (no hard limit), but for consistency: „Rückentraining in Wien: Kraft statt Schonhaltung“ (48) |
| R10 | should | S5 H2 „Kann ich mit Kreuzschmerzen trainieren?“ | not in FAQPage | Correct: FAQPage = the FAQ block only. Don't duplicate it into schema. |

Accepted: note B added, box D in full, S3 intro instead of an answer paragraph, F3 framing, the „Mein Hintergrund“ wording.

## (c) Cannibalization and duplicates
Cross-page matrix: `reviews/home.seo.md` §c. Page-specific:
- R7 resolves the near-identical results answer shared with Home F6.
- F3 („Wie oft … bei Rückenbeschwerden“) uses the same sourced sentence as Kosten S4. Same fact, different question: OK.
- No H2 targets „übungen unterer rücken“ / „nackenverspannung übungen“ / „bandscheibe“ (Ratgeber owners) ✓. S6/S7 link to them in W2, after box C ✓.

## Quellen

| # | Placeholder | Source (verified) | URL | What it says (verbatim) | Checked | Supports? |
|---|---|---|---|---|---|---|
| Q1 | S2 `[QUELLE: NVL]` | „LL Kreuzschmerz 2018“, Österreichische Leitlinie für das Management … unspezifischer Kreuzschmerzen, 1. Auflage 2018 (Version 28.06.2018). Herausgeber: BMASGK with the scientific societies of the Österreichische Ärztekammer. Ministry page last updated 7 Oct 2021. | Overview: https://www.sozialministerium.gv.at/Themen/Gesundheit/Gesundheitssystem/Gesundheitssystem-und-Qualitaetssicherung/Qualitaetsstandards/Leitlinie-Kreuzschmerz-2018.html · PDF (Langfassung): https://www.oegari.at/web_files/dateiarchiv/editor/leitlinie_unspezifisicher_kreuzschmerz_2018.pdf | Empfehlung 5-2-1 (S. 42): „Bettruhe soll zur Behandlung unspezifischer Kreuzschmerzen nicht angewendet werden. Den Betroffenen soll von Bettruhe abgeraten werden.“ · „Die Autoren der Leitlinie empfehlen bei unspezifischen Kreuzschmerzen die möglichst weitgehende Beibehaltung oder baldige schrittweise Wiederaufnahme der täglichen körperlichen Aktivität …“ | 2026-11-29 (PDF text extracted and read) | ✓ R1. Note: 2018 guideline; no newer Austrian version found. |
| Q2 | S2 follow-up + S5 | Öffentliches Gesundheitsportal Österreichs: „Rückenschmerzen – Kreuzschmerzen“, last updated 20 Dec 2021 | https://www.gesundheit.gv.at/krankheiten/koerper/schmerzen/rueckenschmerzen | „Das Wichtigste ist: Bleiben Sie aktiv und in Bewegung.“ · „Bettruhe und langes Sitzen sollten vermieden werden.“ · „Bei der überwiegenden Mehrheit der Betroffenen lässt sich keine bestimmte Ursache für die Schmerzen finden.“ · „Eine kräftige Rückenmuskulatur stützt und entlastet die Wirbelsäule.“ | 2026-11-29 | ✓ R2, R3, R6. ✗ for any percentage of unspecific cases (don't add one) |
| Q3 | F3 `[QUELLE: Österreichische Bewegungsempfehlungen 2020]` | Öffentliches Gesundheitsportal Österreichs: „Bewegungsempfehlungen für Erwachsene“ (expert review Fonds Gesundes Österreich), last updated 8 June 2026 | https://www.gesundheit.gv.at/leben/bewegung/gesund-durch-sport/bewegungsempfehlungen-erwachsene | „an 2 oder mehr Tagen der Woche muskelkräftigende Übungen durchführen“ | 2026-11-29 | ✓ R4 |
