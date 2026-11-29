# Copy deck: Home `/`

| Field | Value |
|---|---|
| Slug | `home` → `/` (`index.html`) |
| Version | v2 |
| Status | final-candidate |
| Date | 2026-11-29 |
| Primary keyword | personal trainerin wien / personal trainer wien (D7) |
| Secondary (used naturally) | personal training wien, fitnesstrainerin wien, krafttraining wien, 1050, Margareten, 5. Bezirk |
| Template / spec | T1 · `specs/home.md` |

**Open placeholders**
- `[VERIFY: Öffis …]`, `[VERIFY: Auto/Rad …]`, `[PLACEHOLDER: Eingang/Klingel/Stock]`: Anfahrt details (owner TODO T3)
- `[PLACEHOLDER: GBP-Place-URL]`: Google Maps place link for "Route in Google Maps öffnen"
- `[PLACEHOLDER: 1 Satz, wie Gloria eine erste Einheit typischerweise aufbaut]`: optional first-hand sentence in the bio (SEO H8); delete the slot if Gloria gives no text
- `[VERIFY: finale Artikeltitel]`: Ratgeber teaser (W2 only)
- Optional: MSc graduation year (owner says it's unknown, so it's left out, not a blocker)

---

## Head

| Slot | Copy | Length |
|---|---|---|
| `<title>` | Personal Trainerin Wien 1050: Krafttraining \| Gloria Fitness | 60 |
| meta description | Personal Trainerin in Wien 1050 · Sportwissenschafterin Gloria Jeschko. Einzeltermin 95 €, 10er-Block 850 € (Endpreise). Kennenlernen kostenlos. | 144 |
| og:title | Personal Trainerin in Wien 1050: Krafttraining mit Plan | 55 |
| og:description | = meta description | 144 |
| og:image:alt | Gloria Fitness Logo | – |

---

## S1 · Hero (`.hero`, paper)

- **Eyebrow:** Personal Training & Krafttraining · Wien 1050
- **H1:** Personal Trainerin in Wien 1050: Krafttraining mit Plan
- **Intro (entity anchor, 48 words):** Ich bin Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien) und deine Personal Trainerin in Wien. Gloria Fitness ist mein 1:1 Personal Training im Trainer's Gym, Margaretenstraße 87, 1050 Wien: persönlich, ohne Druck und mit einem Plan, der zu deinem Alltag passt. Das erste Kennenlerngespräch ist kostenlos.
- **Button** (`hero` → `#termin`): Kostenlos kennenlernen
- **Text link** (→ `#angebote`): Angebote & Preise
- **Trust list (3):**
  - Sportwissenschafterin (MSc)  ← tight-space form allowed by legal §4
  - Dipl. Personaltrainerin (PFA, 2017)
  - Einsteigerfreundlich
- **Image IMG-EXIST-01** (LCP), alt: Gloria Jeschko, Personal Trainerin in Wien, lächelt im Trainer's Gym in 1050 Wien

---

## S2 · `#angebote` (cream)

- **Eyebrow:** Angebote & Preise
- **H2:** Das passende Training für dich
- **Lead:** Einzeltermin oder regelmäßiges Coaching: Alle Preise inklusive Betreuung und Studio-Eintritt im Trainer's Gym. Im 10er-Block ist zusätzlich ein Trainingsplan in der App enthalten.
- **`.intro-call`:** **Wir lernen uns erst einmal kennen.** Kostenlos · ca. 15 Minuten · telefonisch. Wir klären deine Ziele und ob mein Training zu dir passt. → Link: Gespräch buchen (`#termin`)

**Card 01**
- Num: 01 · EINSTIEG
- H3: 1:1 Einzeltermin
- Price: **95 €** · small: pro 60 Minuten
- Bullets: Training passend zu deinen Zielen · Technik und Übungen persönlich begleitet · Erster Termin: Eingangsgespräch und Training
- Button (`card-single` → `#termin`): Termin anfragen

**Card 02 (featured)**
- Num: 02 · DRANBLEIBEN
- H3: 1:1 10er-Block
- Price: **850 €** · small: 10 × 60 Minuten · 85 € pro Termin
- Bullets: Zehn persönlich betreute Termine · Trainingsplan in der App inklusive · Regelmäßige Fortschrittsbesprechung
- Card footnote (`.fine` inside the card, D36): Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen.
- Button (`card-block` → `#termin`): Termin anfragen

**Card 03**
- Num: 03 · GEMEINSAM STARK
- H3: Semi-Private Training
- Tag: Voranmeldung
- Price: Preis auf Anfrage
- Bullets: Kleine Frauengruppe, derzeit in Planung · Eigener Plan für jede Teilnehmerin · Persönliche Betreuung
- Button ghost (`waitlist-semi` → `/krafttraining-fuer-frauen-wien#kleingruppe`): Auf die Warteliste

**Below the cards (same visual block):**
- `.fine` (USt, full): **Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.**
- `.fine` (link → `/personal-training-kosten-wien#bedingungen`): Der 10er-Block ist 12 Monate ab Kauf gültig. Absagen sind bis 48 Stunden vorher kostenlos. Alle Bedingungen, auch zu Verlängerung und Erstattung, findest du auf der Preisseite.
- `.fine`: Einzelcoaching steht allen offen. Die Kleingruppe ist als Frauenangebot geplant.
- `.textlink` (→ `/personal-training-kosten-wien`): Alle Preise und Rechenbeispiele

---

## S3 · `#themen` (paper)

- **Eyebrow:** Wobei ich dich unterstütze
- **H2:** Training für deine Situation
- **Tiles (`strong` + `span`; not headings):**

| Wave | Title (≤ 35) | Teaser (≤ 90) | Target |
|---|---|---|---|
| W1 | Rückentraining in Wien | Krafttraining bei Kreuzschmerzen, Nackenverspannung und viel Sitzen. | `/rueckenschmerzen-training-wien` |
| W1 | Krafttraining für Frauen in Wien | Von einer Trainerin, für Frauen: Kraft, Technik und Selbstvertrauen. | `/krafttraining-fuer-frauen-wien` |
| W2 | Krafttraining bei Osteoporose | In den Wechseljahren und bei Osteoporose: behutsam aufgebaut, mit ärztlicher Freigabe. | `/krafttraining-wechseljahre-osteoporose-wien` |
| W2 | Krafttraining ab 50 | Kraft und Gleichgewicht für den Alltag, auch ohne Vorerfahrung. | `/krafttraining-50plus-wien` |
| W1 | Personal Training für Anfänger:innen | Noch nie trainiert, Wiedereinstieg oder Studio-Scheu: Wir starten ruhig. | `/personal-training-einsteiger-wien` |
| W1 | Preise & Pakete | Einzeltermin, 10er-Block und Rechenbeispiele pro Monat. | `/personal-training-kosten-wien` |

W1 order: Rücken, Frauen, Anfänger:innen, Preise. W2 order: as in the table.

---

## S4 · `#ueber-mich` (tint)

- **Eyebrow:** Dein Coach
- **H2:** Hi, ich bin Gloria
- **Bio (61 words + optional first-hand sentence):** Ich bin Gloria Jeschko, Sportwissenschafterin und Personal Trainerin. Krafttraining muss weder kompliziert noch einschüchternd sein, finde ich. Seit 2019 arbeite ich selbstständig. Mein Schwerpunkt liegt auf Gesundheitsförderung, Prävention und Training, das Rücksicht auf Beschwerden nimmt. [PLACEHOLDER: 1 Satz, wie Gloria eine erste Einheit typischerweise aufbaut] Ich arbeite als Trainerin, nicht therapeutisch: Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.
- **`.quals`:**
  - **Master Sportwissenschaft (MSc)**, Universität Wien: Schwerpunkte Gesundheitsförderung und Prävention
  - **Diplomierte Fitness- und Personaltrainerin** (Personal Fitness Academy Vienna, 2017)
  - **Erfahrung:** Therme Wien Fitness (2022–2023), Praktika in Rehabilitationszentren
- **Quote (keep):** „Du musst nicht fit sein, um bei mir anzufangen.“
- **Text link** (`about` → `#termin`): Lass uns kennenlernen
- **Image IMG-EXIST-02**, alt: Gloria Jeschko lehnt an einem Hantelrack im Trainer's Gym in Wien-Margareten

---

## S5 · `#ablauf` (cream)

- **Eyebrow:** Ganz unkompliziert
- **H2:** So starten wir
- **Steps (`<ol>`):**
  1. **Wir lernen uns kennen.** Im kostenlosen Telefonat (ca. 15 Minuten) erzählst du von deinen Zielen. Wir klären, ob und wie ich dich unterstützen kann.
  2. **Wir finden deinen Weg.** Beim ersten Termin führen wir ein Eingangsgespräch zu Zielen, Vorerfahrung und Beschwerden. Danach trainieren wir gleich gemeinsam.
  3. **Wir bleiben dran.** Du trainierst mit Plan und Feedback, und wir passen das Training laufend an.

---

## S6 · `#studio` Standorte / Anfahrt (paper)

- **Eyebrow:** Standorte
- **H2:** Trainingsort: Trainer's Gym in Wien-Margareten
- **Answer-first paragraph (44 words):** Das Training findet im Trainer's Gym in der Margaretenstraße 87 in 1050 Wien statt, im 5. Bezirk. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten, du brauchst also keine eigene Mitgliedschaft. Wir trainieren nach Terminvereinbarung, mit Platz und Geräten für gutes Krafttraining.
- **`.address`:** Gloria Fitness · Trainer's Gym · Margaretenstraße 87 · 1050 Wien
- **Hours (verbatim):** Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00.
- **Öffis:** [VERIFY: U4 Pilgramgasse / Kettenbrückengasse, Gehzeit, Buslinien]
- **Auto/Rad:** [VERIFY: Kurzparkzone/Parkpickerl, Garagen in der Nähe, Radabstellplätze]
- **Eingang:** [PLACEHOLDER: Eingang/Klingel/Stock]
- **District sentence (once):** Gut erreichbar aus Wieden (1040), Mariahilf (1060) und Meidling (1120).
- **Link** (`directions_click` → [PLACEHOLDER: GBP-Place-URL]): Route in Google Maps öffnen

**SCS sub-block** (D33 owner override: FITINN named; legal §5a.2 Variant A wording)
- **H3:** Auch im FITINN in der Shopping City Süd (SCS)
- **Text (71 words):** Nach Vereinbarung trainieren wir auch im FITINN in der Westfield Shopping City Süd (Level 1), 2334 Vösendorf, zu denselben Preisen wie in Wien. Die Termine dort vereinbaren wir individuell. Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet. Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Training ist mein eigenes Angebot und kein Angebot von FITINN.
- **Anfahrt line:** Badner Bahn, Haltestelle Vösendorf SCS.
- Link: D28 lifted the D17 gate, so the SCS page ships in W2. Add the link → `/personal-training-scs` with anchor „Personal Training im FITINN in der SCS“ at the W2 deploy (no link in W1, IA §6.4 #4).
- **Text link** (`studio` → `#termin`): Training anfragen

**Images**
- IMG-SH-02 (if shot), alt: Eingang des Trainer's Gym, Margaretenstraße 87, 1050 Wien
- Fallback IMG-EXIST-03, alt: Hantelablage mit dem Schriftzug Trainer's Gym im Studio in Wien 1050
- IMG-EXIST-04, alt: Trainingsbereich mit Rack, Hantelstange und Fenstern im Trainer's Gym Wien
- IMG-SH-03 static map, alt: Kartenausschnitt: Trainer's Gym, Margaretenstraße 87, 1050 Wien · caption: © OpenStreetMap-Mitwirkende

---

## S7 · Benefits (cream)

- **Eyebrow:** Worauf du dich verlassen kannst
- **H2:** Du musst nicht alles alleine herausfinden
- **Benefits:**
  - **Ein Plan, der zu dir passt.** Kein Training nach Schema F. Ziele, Erfahrung und Alltag bestimmen den Plan.
  - **Wissen statt Rätselraten.** Sportwissenschaftliche Ausbildung und praktische Trainingserfahrung in jeder Einheit.
  - **Dranbleiben wird leichter.** Feste Termine, persönliches Feedback und Fortschritte, die du nachvollziehen kannst.

---

## S8 · Ratgeber teaser (W2 only, paper)

- **Eyebrow:** Ratgeber
- **H2:** Wissen für dein Training
- **Tiles** [VERIFY: finale Artikeltitel]:
  - **Übungen für den unteren Rücken**: Kräftigungsübungen für zu Hause, Schritt für Schritt erklärt. → `/ratgeber/uebungen-unterer-ruecken`
  - **Krafttraining für Frauen**: Wie oft, wie schwer, welche Mythen: die wichtigsten Antworten. → `/ratgeber/krafttraining-frauen`
  - **Osteoporose-Übungen für zuhause**: Behutsame Übungen für Kraft und Gleichgewicht, mit Sicherheitshinweisen. → `/ratgeber/osteoporose-uebungen`
- **Text link** (→ `/ratgeber`): Alle Ratgeber-Artikel

---

## S9 · `.book#termin` (navy)

- **Eyebrow (fixed):** Kostenlos · ca. 15 Minuten · telefonisch
- **H2:** Lass uns herausfinden, was für dich passt
- **Intro line (optional):** Im Gespräch klären wir dein Ziel, den Ablauf und welches Angebot zu dir passt.
- **`.contact-alt` (keep):** Lieber direkt? Ruf an: +43 680 2188909 oder schreib an getfit@gloriafitness.at.

---

## S10 · `#faq` (tint)

- **Eyebrow:** Gut zu wissen
- **H2:** Häufige Fragen
- **Sub:** Antworten vor deinem ersten Training.

The answers are written to go into FAQPage JSON-LD **word for word**.

**F1 · Wie finde ich einen guten Personal Trainer in Wien?**
**Antwort:** Einen guten Personal Trainer in Wien erkennst du an einer nachweisbaren Ausbildung, Erfahrung mit deinem Ziel, einem klaren Plan, transparenten Preisen und einem unverbindlichen Erstgespräch. Achte darauf, ob die Chemie stimmt und ob deine Fragen zur Gesundheit ernst genommen werden. Bei Gloria Fitness ist das Kennenlerngespräch kostenlos und dauert ca. 15 Minuten.

Visible checklist below the answer (`<ol>`, part of the visible answer; **also in the FAQPage `text`, schema = visible text**, SEO H1):
1. Ausbildung: ein einschlägiges Studium oder ein Trainer-Diplom.
2. Erfahrung mit deinem Thema, zum Beispiel Einstieg, Rücken oder Wechseljahre.
3. Ein Plan mit Begründung statt zufälliger Workouts.
4. Klare Preise: Endpreis, Paketbedingungen, was inklusive ist.
5. Ein kostenloses Erstgespräch, in dem du merkst, ob es passt.

**F2 · Lohnt sich ein Personal Trainer?**
**Antwort:** Ein Personal Trainer lohnt sich vor allem, wenn du neu anfängst, nach einer Pause wieder einsteigen willst, bei der Technik unsicher bist oder allein nicht dranbleibst. Du bekommst einen Plan, der zu dir passt, und Feedback in jeder Einheit. Ob es sich für dich lohnt, klären wir kostenlos im Kennenlerngespräch.

**F3 · Für wen ist das Training geeignet?**
**Antwort:** Das Training bei Gloria Fitness ist für Erwachsene jeden Alters und Fitnesslevels geeignet, in angepasster Form: für Einsteiger:innen, Wiedereinsteiger:innen, Menschen mit Bürojob oder Rückenbeschwerden und Frauen in jeder Lebensphase. Bei Vorerkrankungen klären wir vorab, ob eine ärztliche Rücksprache sinnvoll ist. Das Einzelcoaching steht allen offen.

**F4 · Wo findet das Training statt?**
**Antwort:** Das Training findet im Trainer's Gym in der Margaretenstraße 87, 1050 Wien (Margareten) statt, nach Terminvereinbarung innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. 1:1-Termine sind auch im FITINN in der Shopping City Süd (SCS) in Vösendorf möglich (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten). Termine dort vereinbaren wir individuell.

**F5 · Was passiert beim ersten Termin?**
**Antwort:** Der erste Termin beginnt mit einem Eingangsgespräch: Wir sprechen über deine Ziele, deine Vorerfahrung und eventuelle Beschwerden. Danach trainieren wir gleich gemeinsam, damit du Ablauf und Übungen kennenlernst. Zum Schluss legen wir fest, wie dein Einstieg weitergeht. Davor gibt es das kostenlose Kennenlerngespräch am Telefon.

**F6 · Wann sehe ich erste Ergebnisse?**
**Antwort:** Viele merken nach einigen Wochen regelmäßigen Trainings, dass Alltagsbewegungen leichter fallen. Sichtbare Veränderungen brauchen meist länger, oft einige Monate. Wie schnell sich etwas verändert, ist individuell und hängt unter anderem von deiner Ausgangslage, Regelmäßigkeit, Schlaf und Ernährung ab. Bestimmte Ergebnisse kann ich nicht versprechen.

**F7 · Was kostet Personal Training bei Gloria Fitness?** (price pointer, optional 7th)
**Antwort:** Bei Gloria Fitness kostet ein 1:1-Einzeltermin 95 € pro 60 Minuten. Der 10er-Block kostet 850 €, also 85 € pro Termin, inklusive Trainingsplan in der App. Das sind Endpreise, keine USt (Kleinunternehmerin). Das Kennenlerngespräch ist kostenlos. Alle Details und Rechenbeispiele pro Monat findest du unter Preise und Rechenbeispiele im Überblick.
- Link: „Preise und Rechenbeispiele im Überblick“ → `/personal-training-kosten-wien`

**Removed** (owned by other pages, SEO §1.2): „Muss ich Erfahrung mit Krafttraining haben?“ (Einsteiger), „Hilft Krafttraining bei Rückenschmerzen?“ (Rücken), „Wie oft pro Woche sollte ich trainieren?“ (Ratgeber Anfänger).

---

## Footer slot (for dev, `_ia.md` §4)
- SCS line, W1 (plain text, outside `<address>`): 1:1 auch im FITINN in der Shopping City Süd (SCS), Vösendorf (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten)
- Stand: Dezember 2026

---

## Changelog v1→v2

**Applied**
- SEO H1 (must): F1 checklist is in the visible answer and in the FAQPage text.
- SEO H2 (must): tile 5 title is now „Personal Training für Anfänger:innen“ (30 chars).
- SEO H3 + Legal N-4: removed „abseits vom üblichen Fitnessstudio-Trubel“ (unverified atmosphere claim).
- SEO H4: S2 lead merged, so „Studio-Eintritt“ appears one time less.
- SEO H5: F7 drops the repeated studio sentence; link sentence reworded.
- SEO H6: meta description opens with „Personal Trainerin in Wien 1050“ (144 chars); og:description follows.
- SEO H7 + Legal N-1: trust item 2 is „Dipl. Personaltrainerin (PFA, 2017)“.
- SEO H8: first-hand sentence slot added to the bio as a placeholder (no invented text).
- SEO H9: „Stand: Dezember 2026“ kept; dev sets `dateModified` to the deploy date.
- Legal N-2: 10er line extended („auch zu Verlängerung und Erstattung“) and linked to `/personal-training-kosten-wien#bedingungen`.
- Legal N-3: F1 item 1 reworded („einschlägiges Studium oder Trainer-Diplom“), no implied state recognition.
- Legal N-6: schema = visible text (see H1). N-5 and N-7: no change needed, placeholder stays.
- BRIEF facts: PFA = Personal Fitness Academy Vienna, filled in the quals line; the PFA placeholder is gone. [LEGAL-WORDING] resolved. Reviewer-notes section removed.

**Rejected:** none.

**Coordinator decisions needed:** none. (Optional, legal-approved: hero eyebrow „Personal Training · Wien 1050 & SCS“, not applied.)

## Remaining placeholders
- `[VERIFY: Öffis …]`, `[VERIFY: Auto/Rad …]`, `[PLACEHOLDER: Eingang/Klingel/Stock]` (owner T3)
- `[PLACEHOLDER: GBP-Place-URL]`
- `[PLACEHOLDER: 1 Satz, wie Gloria eine erste Einheit typischerweise aufbaut]` (optional)
- `[VERIFY: finale Artikeltitel]` (W2 Ratgeber teaser)
