# SEO review: ratgeber/krafttraining-frauen · Round 1 · 2026-11-30
Deck: `copy/ratgeber__krafttraining-frauen.md` v1 (draft, 2026-11-29) · Reviewer: SEO/GEO · Basis: `guidelines-seo-geo.md` §1.1, §1.2, §2, §6, `decisions.md` (D13/D15/D16 checked)

**Verdict: Revise (minor)** · **Score: 24/30** · Blocking: **0** · Must-fix: **5** (R1–R5) · Should: 5 (R6–R10). Gates failed: **G8** (7 inline `[QUELLE]`, 2 of them not supportable as written) and **G10** (date placeholders = build item). After R1–R5 the deck is approved.

Good: answer-first blocks of 42–55 words, note A before the bone claims, F before exercises, I at „Erfolge“, no „straffen/Problemzonen“, no „muskulös“ FAQ (FRA owns it), no D13 wording („Rehabilitation“, „Trainingstherapie“ absent), no D15 topics (no supplements/Schmerzmittel), D16 not touched.

## (a) Gates
| Gate | Result | Note |
|---|---|---|
| G1 Meta | ✓ | 48 / 149 (but see R6 on „Mythen“) |
| G2 H1 | ✓ | primary in H1 |
| G3 Ownership | ✓ with notes | see (c) |
| G4/G5 Facts, inventions | ✓ | Trainer's Gym Margareten as in BRIEF; F1 „4–10 kg“ is practice knowledge, keep the [VERIFY] |
| G6 Answer-first | ✓ | all H2 and FAQ answers 40–60 words |
| G7 Health safety | ✓ | A, F, I verbatim; bone claim in „kann“ form |
| G8 Sources | ✗ → ✓ after R1–R5 | |
| G9 Links | ✓ | FRA ×3 (S7 C, S9, S12) is one more than the pattern; optional: drop S7 C link |
| G10 E-E-A-T | ✗ until build | fill `[PLACEHOLDER: TT. Monat JJJJ]`, remove header `[VERIFY]` lines; `dateModified` = sitemap lastmod |
| G11/G12 | ✓ | |

Scores S1–S10: 3 · 3 · 3 · 2 · 2 · 3 · 3 · 3 · 2 · 2 = **24**

## (b) Change requests
| # | Sev. | Location | Current | Replace with |
|---|---|---|---|---|
| R1 | **must** | S2 + `#was-bringt` answer + bone bullet | „… Muskeln und Knochen bis ins Alter zu erhalten [QUELLE: WHO 2020 / Knochen …]“ · „… Muskelmasse und Knochendichte zu erhalten, die ohne Training mit den Jahren abnehmen [QUELLE …]“ · „Gezieltes Krafttraining kann helfen, die Knochendichte zu erhalten [QUELLE …]“ | S2: „Krafttraining für Frauen macht stärker und kann helfen, Muskeln und Knochen zu erhalten [Q3].“ Answer: „… Außerdem kann es helfen, Muskeln und Knochen zu erhalten: Die Knochendichte nimmt ab etwa 30 mit dem Alter ab, und Muskelkraft lässt sich bis ins hohe Alter aufbauen [Q3].“ Bullet: „Knochen reagieren auf Belastung: Aktivitäten, bei denen die Muskeln gefordert werden und du dein Körpergewicht bewegst, können die knochenaufbauenden Zellen aktivieren [Q3].“ (Q3 does not support „ohne Training“: drop that clause.) |
| R2 | **must** | `#wie-oft` answer + S10 plan | „Frauen sollten an mindestens zwei Tagen …“ · „Österreichische Bewegungsempfehlungen / WHO 2020“ | „Erwachsene sollten an mindestens zwei Tagen pro Woche Krafttraining machen, das alle großen Muskelgruppen fordert [Q1, Q2]. Für den Einstieg reichen …“ (sources speak of „Erwachsene“, not „Frauen“). Aerobic sentence: „… empfehlen 150 bis 300 Minuten Ausdauerbewegung mit mittlerer Intensität pro Woche [Q1]“. Add: „Die Empfehlung gilt für Erwachsene von 18 bis 65 Jahren.“ |
| R3 | **must** | `#gewicht` answer | „Ob du 8 oder 15 Wiederholungen machst, ist zweitrangig … [QUELLE: Review …]“ | „Für mehr Muskeln und Kraft brauchst du vor allem ein Gewicht, das dich fordert. Für den Muskelaufbau wirken leichtere und schwerere Gewichte ähnlich, wenn du nah an die Erschöpfung gehst; für maximale Kraft sind schwerere Gewichte im Vorteil [Q4]. Wenn eine Übung leicht wird, steigerst du schrittweise.“ (Q4 contradicts „zweitrangig“ for strength.) Keep „progressive Überlastung“ paragraph as is (definition, no claim). |
| R4 | **must** | F3 Beweglichkeit | „… trainierst du Kraft und Beweglichkeit zugleich [QUELLE: Review Krafttraining und Beweglichkeit]“ | No verified source. Soften and delete the marker: „Wenn du die Übungen sauber über den vollen, für dich angenehmen Bewegungsumfang ausführst, bleibst du dabei beweglich.“ Delete Quellen item 5. |
| R5 | **must** | S10 „ab 60“ answer + S14 | „… empfiehlt die WHO Kraft- und Gleichgewichtstraining an mindestens drei Tagen [QUELLE …]“ · 5 empty Quellen entries | „Für ältere Erwachsene empfiehlt die WHO vielseitige Bewegung mit Schwerpunkt auf Gleichgewicht und Kraft an mindestens drei Tagen pro Woche [Q2].“ Replace S14 with Q1–Q4 below (set as `citation` in JSON-LD). |
| R6 | should | Title | „… Plan, Übungen & Mythen“ | „Krafttraining für Frauen: Plan, Übungen & Einstieg“ (50). Only 2 myths are answered (muskulös stays with FRA), so „Mythen“ over-promises. |
| R7 | should | S10 „ab 60“ H2 | full answer + 50P link | 50plus owns „Mit 60 noch Muskeln? / wie oft ab 50“ and already cites WHO 3 days. Cut to 2 sentences: „Ab 60 gilt dasselbe Prinzip in angepasster Form: leichtere Gewichte, Stuhl oder Wand als Halt. Wie oft und wie viel, steht im Artikel zu Krafttraining ab 50 [link].“ Keep R5 text only if the H2 stays. |
| R8 | should | S8 H2 „Die 5 wichtigsten Übungen“ | overlaps KA „Grundübungen“ | Rename to „5 Übungen für den Einstieg: Beine, Gesäß, Rücken, Brust“ so KA keeps „Grundübungen“. |
| R9 | should | S14 / JSON-LD | — | Link each `[Qn]` in the text to its Quellen entry. |
| R10 | should | S7/S10 `[VERIFY: Gloria – Praxissatz]` ×2, header `[VERIFY]` | — | Must not reach `public/`. Delete the lines if Gloria does not confirm. |

## (c) Cannibalization
- **FRA** (`/krafttraining-fuer-frauen-wien`): owns „zu muskulös“, Frauengruppe, Trainer's Gym; none answered here ✓. Title/H1/H2 carry no „Wien“ ✓. FRA carries a one-line link to this page (W2) ✓.
- **WOS** (`/krafttraining-wechseljahre-osteoporose-wien`): the bone bullet stays one bullet and links nowhere to WOS; no Wechseljahre H2 here ✓. Keep it that way (R1 does not add a menopause sentence).
- **KA** (Grundübungen, Pausen, Fehler, wie lange): „Pausen 1–2 Minuten“ and the exercise list are the overlap → R8, plus the sibling link in S10 ✓. **50P**: „ab 60“ → R7. **OS**: only a footer link ✓.
- D13/D15/D16: no hits.

## Quellen (opened and checked 2026-11-30)
| # | Placeholder | Source | URL | What it says | Supports? |
|---|---|---|---|---|---|
| Q1 | Bewegungsempfehlungen (S2, `#wie-oft`, F2) | Gesundheitsportal Österreich: „Bewegungsempfehlungen für Erwachsene“, last updated 8.6.2026 | https://www.gesundheit.gv.at/leben/bewegung/gesund-durch-sport/bewegungsempfehlungen-erwachsene | „Erwachsene sollten an 2 oder mehr Tagen der Woche muskelkräftigende Übungen durchführen“ · „mindestens 150 bis 300 Minuten … ausdauerorientierte Bewegung mit mittlerer Intensität“ · applies to ages 18–65 | ✓ R2, F2 (Ausdauer + Kraft) |
| Q2 | WHO 2020 (`#wie-oft`, ab 60) | Bull FC et al., WHO 2020 guidelines on physical activity and sedentary behaviour, Br J Sports Med 2020;54:1451 (Europe PMC XML of PMC7719906; WHO page https://www.who.int/publications/i/item/9789240015128 opened, 25.11.2020) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7719906/ | Adults: „muscle-strengthening activities … on 2 or more days a week“ · older adults: „varied multicomponent physical activity that emphasises functional balance and strength training … on 3 or more days a week, to enhance functional capacity and to prevent falls“ | ✓ R2, R5. ✗ for bone claims |
| Q3 | Knochen (S2, `#was-bringt`) | Gesundheitsportal Österreich: „Osteoporose: Vorbeugung & Behandlung“, last updated 4.7.2022 | https://www.gesundheit.gv.at/krankheiten/koerper/osteoporose/therapie | „Bestimmte körperliche Aktivitäten aktivieren die knochenaufbauenden Zellen“ (Krafttraining named) · „Ungefähr ab dem 30. Lebensjahr beginnt die Knochendichte … abzunehmen“ · „Muskelmasse und Kraft können bis ins hohe Alter aufgebaut werden“ | ✓ R1. ✗ „Knochendichte erhalten ohne Training“ |
| Q4 | Wiederholungen vs. Gewicht | Schoenfeld BJ et al., „Strength and hypertrophy adaptations between low- vs. high-load resistance training: a systematic review and meta-analysis“, J Strength Cond Res 2017;31(12):3508 (abstract via Europe PMC, doi 10.1519/jsc.0000000000002200; full text not opened) | https://doi.org/10.1519/jsc.0000000000002200 | 21 studies: 1RM strength gains greater with high loads; muscle hypertrophy similar. Trials trained to failure, healthy adults (mostly not women-specific) | ✓ R3 at abstract level; ✗ „Wiederholungszahl zweitrangig“ for strength |
| – | Beweglichkeit (F3) | Not verified. Only a 2025 RCT in young men (Front Physiol, plantar flexors) turned up; not a review. | – | – | ✗ soften (R4) |
| – | „Muskelmasse nimmt ab“ | Sarkopenie source lives in the 50plus review (Q4 there); not opened by me | – | – | not used here |
