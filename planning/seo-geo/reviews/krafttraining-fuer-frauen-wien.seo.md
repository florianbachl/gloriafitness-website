# SEO review: krafttraining-fuer-frauen-wien · Round 1 · 2026-11-29
Deck: `copy/krafttraining-fuer-frauen-wien.md` v1 · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` v1.1 §6, BRIEF §2, D31, D35

**Verdict: Approve with minor edits** · **Score: 26/30** · Gates failed: none, provided F1 (sources) is merged. As written, the Wechseljahre sentence is not supported by a source → softened text below.

The women-for-women angle is well done, Auf einen Blick and note A are placed correctly, and the waitlist flow is complete. Main gaps: one unsupported claim, a duplicate FAQ intent with the Einsteiger page, and the 210-volume secondary „frauen fitness wien“ is absent.

## (a) Gates and scores

| Gate | Result | Note |
|---|---|---|
| G1 Meta (54 / 147) | ✓ | |
| G2 H1 | ✓ | „Personal Trainerin für Frauen in Wien …“ (co-primary) |
| G3 Ownership | ⚠ → ✓ after F3 | F4 duplicates the EIN F1 intent |
| G4 Facts | ✓ | „Studio offen für alle“ (BRIEF), prices, USt |
| G5 No inventions | ✓ | atmosphere sentence kept as `[VERIFY]` (blocks deploy) |
| G6 Answer-first | ✓ | 47–56 words |
| G7 Health safety | ✓ | note A before the first H2; yellow-safe phrasing |
| G8 Sources | ✓ after F1/F2 | 2 placeholders → resolved, one softened |
| G9 Links | ✓ | → EIN, KOS; W2 → KF, WOS, 50P deferred correctly |
| G11 No spam | ✓ | |
| G12 Language | ✓ | |

| S1 | S2 | S3 | S4 | S5 | S6 | S7 | S8 | S9 | S10 | Total |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 3 | 2 | 2 | 3 | 3 | 3 | 3 | 2 | 3 | **26** |

S1: „frauen fitness wien“ / „personal trainer frau“ not used. S3/S4: benefits are generic; no first-hand line from Gloria.

## (b) Change requests

| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| F1 | **must** | S4 „Krafttraining in jeder Lebensphase“, sentences 4–5 | „In den Wechseljahren nehmen Muskel- und Knochenmasse leichter ab. Krafttraining kann helfen, sie zu erhalten [QUELLE: Wechseljahre Muskel/Knochen].“ | „Nach den Wechseljahren bildet der Körper weniger Östrogen, und die Knochendichte nimmt leichter ab [Q3]. Gezieltes Krafttraining kann dazu beitragen, einer Osteoporose vorzubeugen [Q2], und Muskelkraft lässt sich bis ins hohe Alter aufbauen [Q1].“ (**Muscle loss in menopause is not supported** by the sources found; this version keeps only supported statements. Legal: „vorzubeugen“ is in its yellow-safe form with „kann dazu beitragen“ + source.) |
| F2 | **must** | S3 benefit 2 | „Knochen reagieren auf Belastung. Gezieltes Krafttraining kann helfen, die Knochen gesund zu halten, und zu einer aufrechteren Haltung beitragen. [QUELLE: Knochen/Krafttraining]“ | „Knochen reagieren auf Belastung: Bestimmte Aktivitäten wie Krafttraining aktivieren die knochenaufbauenden Zellen [Q1]. Gezieltes Krafttraining kann deshalb helfen, die Knochen gesund zu halten. Eine kräftigere Rückenmuskulatur kann außerdem zu einer aufrechteren Haltung beitragen.“ (The posture clause has no source. It stays in legal's yellow-safe form; legal decides whether it needs one or goes.) |
| F3 | **must** | S10 FAQ F4 | „Kann ich auch als komplette Anfängerin starten?“ + answer | **Remove from the FAQ (and FAQPage).** The question is owned by EIN F1 („Muss ich Vorerfahrung … haben?“), and two FAQPage answers to the same intent compete. Instead, add to S4 after the progressive-overload paragraph: „Du hast noch nie mit Gewichten trainiert? Kein Problem: So läuft [Personal Training für Anfänger:innen] bei mir ab.“ (link → `/personal-training-einsteiger-wien`). |
| F4 | **must** (deploy gate) | S10 F3, last sentence | `[VERIFY: Satz zur ruhigen Atmosphäre …]` | If Gloria doesn't confirm by the W1 freeze: delete it. The answer stays at 45 words and is complete. If she confirms: „Zu manchen Tageszeiten ist im Trainer's Gym wenig los. Im Kennenlerngespräch finden wir einen Termin, der dir passt.“ |
| F5 | should | S1 intro, sentence 1 | „Krafttraining für Frauen in Wien, angeleitet von einer Frau: …“ | Keep. Add the 210-volume secondary in the „Warum mit einer Trainerin“ follow-up line instead: „Das Einzelcoaching steht allen offen. Auf dieser Seite geht es um Krafttraining und Frauen-Fitness in Wien.“ |
| F6 | should | S2 H2 answer | „Manche Frauen fühlen sich mit einer Trainerin wohler, …“ | Keep, and add one real first-hand sentence from the Gloria interview as the 2nd sentence: `[PLACEHOLDER: 1 Satz von Gloria, warum sie gern Frauen trainiert / was Kundinnen am Anfang oft sagen]`. Don't invent it. (S4 → 3) |
| F7 | should | S3 H2 | „Was Krafttraining dir bringen kann“ | „Was Krafttraining mit einer Trainerin dir bringen kann“. This keeps it a benefit block for this service and avoids competing with the Ratgeber owner question „Was bringt Krafttraining für Frauen?“ (W2). |
| F8 | should | S4 age examples | „Mit 25 geht es oft um Kraft und Technik, mit 45 um Belastbarkeit im Alltag, mit 65 um Kraft und Gleichgewicht.“ | SEO: keep it. It's a concrete, quotable life-stage line and fits the pillar „in jeder Lebensphase“. Cut only if legal flags it as an age stereotype. |
| F9 | should | S11 tile | „Training für Anfänger:innen“ | „Personal Training für Anfänger:innen“ (primary anchor; becomes the only EIN link after F3 if the S4 sentence is not added) |
| F10 | should | og:title | „Personal Trainerin für Frauen in Wien: stark, ohne Druck“ | OK (56). No change. |

Also add a small „Quellen“ list at the end of `.prose` (body size) with Q1–Q3, plus `citation` in the WebPage JSON-LD.

## (c) Cannibalization and duplicates
Cross-page matrix: `reviews/home.seo.md` §c. Page-specific:
- **F4 vs EIN F1:** duplicate intent → F3.
- Wechseljahre content in S4 is short and links to WOS (W2) ✓. No H2 uses „Wechseljahre“/„Osteoporose“ ✓ (WOS owns them).
- „Wie oft sollten Frauen …“ correctly moved out to the Ratgeber ✓.
- The Title primary „krafttraining für frauen wien“ is not used as a Title/H1 anywhere else ✓. The Home tile anchor „Krafttraining für Frauen in Wien“ = primary ✓.

## Quellen

| # | Placeholder | Source (verified) | URL | What the page says (verbatim) | Checked | Supports? |
|---|---|---|---|---|---|---|
| Q1 | S3 `[QUELLE: Knochen/Krafttraining]` | Gesundheitsportal (gesundheit.gv.at), „Osteoporose: Vorbeugung & Behandlung“, last updated 4 July 2022 | https://www.gesundheit.gv.at/krankheiten/koerper/osteoporose/therapie | „Bewegung hat eine schützende und stärkende Wirkung auf das Knochengerüst.“ · „Bestimmte körperliche Aktivitäten aktivieren die knochenaufbauenden Zellen.“ (lists Krafttraining among them) · „Muskelmasse und Kraft können bis ins hohe Alter aufgebaut werden.“ | 2026-11-29 | ✓ for „Knochen reagieren auf Belastung“ and „kann helfen, die Knochen gesund zu halten“ · ✗ for posture |
| Q2 | S4 (part) | Gesundheitsportal, „Bewegung im Alter“, last updated 15 Sept 2025 | https://www.gesundheit.gv.at/leben/altern/bewegung-senioren | „Gezieltes Krafttraining kann der Entstehung einer Osteoporose sowohl vorbeugen …“ | 2026-11-29 | ✓ for the softened F1 sentence |
| Q3 | S4 `[QUELLE: Wechseljahre Muskel/Knochen]` | Stadt Wien, Frauengesundheit „Entspannt durch die Wechseljahre“, Kapitel 1.5 „Post-Menopause: Der Tanz der Hormone ist vorbei“ (no date shown) | https://www.wien.gv.at/spezial/frauengesundheit-wechseljahre/ein-neuer-lebensabschnitt-die-wechseljahre/post-menopause-der-tanz-der-hormone-ist-vorbei/ | „Das Hormon Östrogen schützt die Knochen.“ · „Wenn der Körper weniger Östrogen produziert, wird die Knochendichte weniger.“ | 2026-11-29 | ✓ bones · ✗ **muscle mass not mentioned** → original sentence softened (F1) |

Not found: no reputable Austrian/DACH public source in this round explicitly states that *muscle* mass declines faster in menopause. If the WOS page (W2) needs that claim, it should cite the DVO-Leitlinie Osteoporose or a systematic review checked by the coordinator. Don't use it on this page.
