# Copy deck: `/personal-training-scs`

| Field | Value |
|---|---|
| Slug | `personal-training-scs` (new) · Wave 2 · D28 lifted the D17 gate, and D33 names FITINN |
| Version | v1 |
| Status | draft |
| Date | 2026-11-29 |
| Primary keyword | personal trainer mödling + personal training scs / vösendorf |
| Secondary | personal trainer vösendorf, personal trainer wien süd / liesing, krafttraining mödling, personal trainer niederösterreich. Never „fitinn personal training“ as a target |
| Template / spec | T4 · `specs/personal-training-scs.md` |

**Open placeholders**
- `[VERIFY: Treffpunkt im FITINN (z. B. Empfang)]`: S3
- `[VERIFY: Auto/Parken in der SCS]`: S3 (resolve or delete before deploy)
- `[VERIFY: Öffis Trainer's Gym]`: comparison table (same as Home)
- `[VERIFY: Wechsel zwischen Standorten möglich, auch innerhalb eines 10er-Blocks?]`: FAQ F2 (owner)
- `[PLACEHOLDER: Google-Maps-Link „FITINN Shopping City Süd Vösendorf“]`
- `[PLACEHOLDER: voller Name der Akademie (PFA)]` (only if quals are shown)

---

## Head

| Slot | Copy | Length |
|---|---|---|
| `<title>` | Personal Training SCS Vösendorf im FITINN \| Gloria Fitness | 58 |
| meta description | 1:1 Personal Training im FITINN in der Shopping City Süd (Vösendorf), nah an Mödling und Wien-Süd. Gleiche Preise wie in Wien, FITINN-Eintritt extra. | 151 |
| og:title | Personal Training bei der SCS in Vösendorf: 1:1 im FITINN | 57 |
| og:description | = meta description | 151 |
| og:image | default `og-image.png` (no FITINN imagery) | |

---

## S1 · Hero (paper)

- **Breadcrumb:** Gloria Fitness › Training bei der SCS
- **Eyebrow:** Personal Training · SCS Vösendorf
- **H1:** Personal Training bei der SCS in Vösendorf: 1:1 im FITINN
- **Intro (47 words):** Ich bin Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien), und trainiere dich 1:1 auch im FITINN in der Westfield Shopping City Süd (Level 1), 2334 Vösendorf. Termine vereinbaren wir individuell. Für das Training dort brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass, nicht in meinem Preis enthalten.
- **Button** (`hero` → `#termin`): SCS-Training anfragen
- **Trust (3):** 1:1, 60 Minuten · Termine individuell · Sportwissenschafterin (MSc)
- **Image IMG-SCS-01** (Gloria portrait, no FITINN branding), alt: Gloria Jeschko, selbstständige Personal Trainerin, im Porträt
- **Fallback IMG-EXIST-02**, alt: Gloria Jeschko, Personal Trainerin, lehnt an einem Hantelrack im Trainer's Gym Wien

---

## S2 · Auf einen Blick → note A → independence note (`.prose`, paper)

**`.answer` „Auf einen Blick“**
- **Für wen:** alle aus Vösendorf, Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf und Wien-Liesing (1230)
- **Wo:** FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf
- **Preis:** 95 € pro 60 Minuten, 10er-Block 850 € (85 € pro Termin), zzgl. eigener FITINN-Mitgliedschaft oder Tagespass. Endpreise, keine USt (Kleinunternehmerin)
- **Termine:** individuell vereinbart, keine fixen Tage
- **Trainerin:** Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien), Dipl. Fitness- und Personaltrainerin (PFA, 2017)
- **Erster Schritt:** kostenloses Kennenlerngespräch, ca. 15 Minuten, telefonisch

**`.note` A (verbatim):** **Wichtig:** Ich bin Sportwissenschafterin und Trainerin, keine Ärztin und keine Physiotherapeutin. Mein Training ersetzt keine Diagnose und keine Behandlung. Bei akuten, starken oder unklaren Beschwerden lass dich bitte zuerst ärztlich abklären.

**`.note` independence (legal §5a.1 verbatim + §5a.5):** **Gut zu wissen:** Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Personal Training ist mein eigenes Angebot und kein Angebot von FITINN. Im FITINN gilt die Hausordnung von FITINN.

---

## S3 · Anfahrt (`.studio-grid`, cream)

**H2:** Wo genau findet das Training statt?

**Antwort (answer-first):** Das Training mit Gloria Jeschko findet im FITINN in der Westfield Shopping City Süd statt, auf Level 1, 2334 Vösendorf. Mit den Öffis erreichst du die SCS mit der Badner Bahn, Haltestelle Vösendorf SCS. Wir treffen uns zum vereinbarten Termin [VERIFY: Treffpunkt im FITINN]. Für den Zutritt brauchst du deine eigene FITINN-Mitgliedschaft oder einen Tagespass.

- **`.address` (location line, not a NAP):** FITINN · Westfield Shopping City Süd, Level 1 · 2334 Vösendorf
- **Öffis:** Badner Bahn, Haltestelle Vösendorf SCS.
- **Auto:** [VERIFY: Parken in der SCS – resolve or delete]
- **Link** (`directions_click` → [PLACEHOLDER: Google-Maps-Link]): Route in Google Maps öffnen
- **IMG-SCS-02** static map, alt: Kartenausschnitt: Westfield Shopping City Süd, 2334 Vösendorf · caption: © OpenStreetMap-Mitwirkende

---

## S4 · Steps (paper)

- **H2:** So kommst du zu deinem Termin bei der SCS
- **Steps:**
  1. **Kennenlerngespräch.** Kostenlos, ca. 15 Minuten am Telefon. Wir klären dein Ziel, den Ablauf und ob die SCS für dich passt.
  2. **Termin individuell vereinbaren.** Wann wir in der SCS trainieren, stimmen wir gemeinsam ab. Fixe Trainingstage gibt es nicht.
  3. **FITINN-Zugang organisieren.** Du besorgst dir eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Die Kosten rechnest du direkt mit FITINN ab.

---

## S5 · Comparison + localities (tint)

**H2:** Margareten oder SCS?

**Antwort (answer-first):** An beiden Standorten bekommst du dasselbe 1:1 Training mit Gloria Jeschko zu denselben Preisen. Der Unterschied: Im Trainer's Gym in 1050 Wien ist der Studio-Eintritt im Preis enthalten. Im FITINN in der SCS brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Wähle einfach den Ort, der besser zu deinem Alltag passt.

**Table** · caption: Trainer's Gym oder FITINN SCS: die Unterschiede

| Standort | Termine | Studio-Eintritt | Anreise |
|---|---|---|---|
| Trainer's Gym, Margaretenstraße 87, 1050 Wien | nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00 | im Preis enthalten | [VERIFY: Öffis] |
| FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf | individuell vereinbart | eigene FITINN-Mitgliedschaft oder Tagespass, nicht im Preis enthalten | Badner Bahn, Haltestelle Vösendorf SCS |

- C link: „Trainer's Gym in Margareten“ → `/#studio`

**H2:** Für wen ist der Standort praktisch?

**Antwort (answer-first):** Der Standort in der SCS ist praktisch, wenn du im Süden von Wien oder im Bezirk Mödling wohnst oder arbeitest, etwa in Vösendorf, Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf oder Wien-Liesing (1230). Wer ohnehin in der Shopping City Süd arbeitet oder einkauft, kann das Training gut mit dem Alltag verbinden.

---

## S6 · Price block (cream)

**H2:** Was kostet Personal Training bei der SCS?

**Antwort (answer-first):** Personal Training bei der SCS kostet bei Gloria Fitness gleich viel wie in Wien: 95 € pro 60 Minuten oder 850 € für den 10er-Block (85 € pro Termin), jeweils zzgl. eigener FITINN-Mitgliedschaft oder Tagespass. Das sind Endpreise, keine USt (Kleinunternehmerin). Das Kennenlerngespräch ist kostenlos.

**`.note` „Gut zu wissen: FITINN-Eintritt“ (directly above the cards):** Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet.

**Cards:**
- 01 · EINZELTERMIN · 1:1 Einzeltermin · **95 €** · small: pro 60 Minuten · zzgl. eigener FITINN-Mitgliedschaft oder Tagespass · bullets: Training passend zu deinen Zielen · Technik und Übungen persönlich begleitet · Erster Termin: Eingangsgespräch und Training · Button: Termin anfragen
- 02 · DRANBLEIBEN · 1:1 10er-Block · **850 €** · small: 10 × 60 Minuten · 85 € pro Termin · zzgl. eigener FITINN-Mitgliedschaft oder Tagespass · bullets: Zehn persönlich betreute Termine · Trainingsplan in der App inklusive · Regelmäßige Fortschrittsbesprechung · card footnote: Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen. · Button: Termin anfragen
- 03 · ERSTER SCHRITT · Kennenlerngespräch · **kostenlos** · ca. 15 Minuten · telefonisch · unverbindlich · Button: Gespräch buchen

**Below the cards (same block, body size):**
- Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet. Aktuelle Preise findest du direkt bei FITINN. (plain text, no link, D37)
- **USt (full):** **Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.**
- **Text link** (→ `/personal-training-kosten-wien`): Preise und alle Bedingungen zum 10er-Block

---

## S7 · Schwerpunkte (paper)

**H2:** Gleiche Schwerpunkte wie in Margareten?

**Antwort (answer-first):** Ja. Im FITINN in der SCS trainierst du mit Gloria Jeschko zu denselben Schwerpunkten wie in Margareten: Rückentraining, Krafttraining für Frauen, Krafttraining in den Wechseljahren und ab 50 sowie der Einstieg ohne Vorerfahrung. Übungen und Plan richten sich nach dir. Welche Geräte wir nutzen, besprechen wir im Kennenlerngespräch.
- C links: „Rückentraining“ → `/rueckenschmerzen-training-wien` · „Krafttraining für Frauen“ → `/krafttraining-fuer-frauen-wien` · „Krafttraining ab 50“ → `/krafttraining-50plus-wien`

---

## S8 · Note E + FAQ (tint)

**`.note` E:** Brich das Training ab und lass dich ärztlich abklären, wenn du Brustschmerzen, Atemnot, Herzrasen, Schwindel oder neue, stechende Schmerzen spürst. Im Notfall: 144.

- **H2:** Häufige Fragen zum Training bei der SCS

**F1 · Brauche ich eine FITINN-Mitgliedschaft?**
**Antwort:** Ja. Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet. Aktuelle Preise findest du direkt bei FITINN. Im Trainer's Gym in 1050 Wien ist der Studio-Eintritt dagegen im Preis enthalten.

**F2 · Kann ich zwischen SCS und Margareten wechseln?** [VERIFY: owner]
**Antwort:** Ja, nach Absprache kannst du zwischen dem FITINN in der SCS und dem Trainer's Gym in 1050 Wien wechseln. Die Preise sind an beiden Orten gleich, und dein 10er-Block gilt für beide Standorte. Beachte: Für Termine im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass, der nicht im Preis enthalten ist.

**F3 · Wie buche ich einen Termin in der SCS?**
**Antwort:** Am einfachsten über das kostenlose Kennenlerngespräch: Wähle im Kalender auf dieser Seite einen Termin oder ruf Gloria Jeschko an unter +43 680 2188909. Im Gespräch klären wir dein Ziel und vereinbaren den ersten Termin in der SCS individuell. Fixe Trainingstage gibt es nicht. Denk an deine FITINN-Mitgliedschaft oder einen Tagespass.

---

## S9 · „Mehr zum Thema“ (paper)

- **Preise & Pakete** → KOS · **Rückentraining in Wien** → RUE · **Krafttraining ab 50** → 50P

---

## S10 · `.book#termin` (navy)

- **Eyebrow (fixed):** Kostenlos · ca. 15 Minuten · telefonisch
- **H2:** Lass uns dein Training in der SCS planen
- **Line above the embed:** Denk an deine FITINN-Mitgliedschaft oder einen Tagespass.
- **`.contact-alt`:** standard

---

## Notes for reviewers

**Deliberate choices**
- **FITINN in Title and H1** under D33 (owner override). This deliberately departs from legal §5a.2's tightened Variant A rule (no brand in title/H1). The slug stays brand-free, and FITINN is never in alt texts, never as a keyword hook, never as a partner. The H1 is SEO's original line. „Mödling“ appears in the meta, Auf einen Blick and S5. A Mödling-first alternative title, if SEO prefers: „Personal Trainer Mödling & SCS im FITINN | Gloria Fitness“ (58).
- **Every price line** carries „zzgl. eigener FITINN-Mitgliedschaft oder Tagespass“. The §5a.3 sentence sits in the same block, both above the cards (note) and below them (body size). The USt note is in the same block. „Aktuelle Preise findest du direkt bei FITINN“ is plain text (D37).
- The **independence statement** comes right after note A, before the first FITINN details section.
- **No schedule, no FITINN hours, no FITINN facility claims.** „Welche Geräte wir nutzen, besprechen wir im Kennenlerngespräch“ avoids stating anything about the equipment.
- **Unique content:** none of the Margareten copy is reused verbatim, except the price card bullets and the standard notes.
- The FAQ „Gleiche Schwerpunkte?“ is the S7 H2, so it isn't repeated in the FAQ.
- If SCS training stops being possible, legal §5.5 #6 (Trainer's Gym as alternative, otherwise refund) applies. That belongs in the Vertragsbedingungen, not in page copy.

**Self-check:** B6 ✓ (every price + SCS mention carries the FITINN note + USt). B12 ✓ (no affiliation, independence statement present, appointments „individuell“, hours only for the Trainer's Gym). Notes A + E ✓. Title 58 / meta 151. Answers 47–58 words.

**Unsure, please check first**
- F2 depends on an owner fact (can a 10er-Block be used at both locations?). Until confirmed it stays [VERIFY]. If the answer is no, rewrite.
- S5 „Wer ohnehin in der Shopping City Süd arbeitet oder einkauft …“: harmless, but it names the mall in a lifestyle context. Cut it if legal sees any brand-hook risk.
