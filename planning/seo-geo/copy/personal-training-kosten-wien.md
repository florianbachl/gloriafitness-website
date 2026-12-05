# Copy deck: `/personal-training-kosten-wien`

| Field | Value |
|---|---|
| Slug | `personal-training-kosten-wien` (new) |
| Version | v2 |
| Status | final-candidate |
| Date | 2026-11-29 |
| Primary keyword | personal trainer kosten wien + personal trainer kosten |
| Secondary | was kostet ein personal trainer, personal training wien preise, personal trainer preise, personal trainer kosten pro monat / pro stunde |
| Template / spec | T3 · `specs/personal-training-kosten-wien.md` |

**Open placeholders**
- `[VERIFY: IMG-SH-04 – who is in the photo]`: alt text for the optional image

---

## Head

| Slot | Copy | Length |
|---|---|---|
| `<title>` | Personal Trainer Kosten in Wien: Preise \| Gloria Fitness | 56 |
| meta description | Was kostet Personal Training in Wien? Preise, Pakete, Rechenbeispiele: 95 € pro Einheit, 85 € im 10er-Block, Endpreise ohne USt. Worauf du achten solltest. | 155 |
| og:title | Was kostet ein Personal Trainer in Wien? Preise & Beispiele | 58 |
| og:description | = meta description | 155 |

---

## S1 · Page head (`.page-head`, paper; no image above the answer)

- **Breadcrumb:** Gloria Fitness › Preise
- **Eyebrow:** Preise · Personal Training Wien 1050
- **H1:** Was kostet ein Personal Trainer in Wien? Preise & Beispiele
- **Lead (50 words, entity anchor):** Personal Trainer Kosten in Wien auf einen Blick: Hier findest du alle Preise von Gloria Fitness, vom Einzeltermin über den 10er-Block bis zu Rechenbeispielen pro Monat. Ich bin Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien), und trainiere dich 1:1 im Trainer's Gym, Margaretenstraße 87, 1050 Wien. Kein Abo, und im Trainer's Gym brauchst du keine eigene Mitgliedschaft.
- **`.answer` „Kurz gesagt“ (51 words):** Bei Gloria Fitness kostet ein 1:1-Einzeltermin 95 € pro 60 Minuten. Im 10er-Block zahlst du 850 €, also 85 € pro Termin, inklusive Trainingsplan in der App. Das sind Endpreise, keine USt (Kleinunternehmerin). Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Das Kennenlerngespräch (ca. 15 Minuten, telefonisch) ist kostenlos.

---

## S2 · Price cards (cream)

- **`.intro-call`:** **Unsicher, welches Paket passt?** Das klären wir kostenlos im Kennenlerngespräch, ca. 15 Minuten am Telefon. → Link: Gespräch buchen (`#termin`)
- **Cards:** identical to Home S2 (01 Einzeltermin 95 € · 02 10er-Block 850 €, with the card footnote „Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen.“ · 03 Semi-Private, Preis auf Anfrage). Card buttons → `#termin` (`card-single`, `card-block`). Card 03 ghost button „Auf die Warteliste“ → `/krafttraining-fuer-frauen-wien#kleingruppe` (`waitlist-semi`).
- **`.fine` (USt, full):** **Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.**
- **Anchor link** (→ `#vergleich`): Einzeltermin vs. 10er-Block

---

## S3 · `#vergleich` (paper)

**H2:** Einzeltermin oder 10er-Block: was lohnt sich?

**Antwort (answer-first):** Der 10er-Block von Gloria Fitness lohnt sich, wenn du regelmäßig trainieren willst: Du zahlst 85 € pro Termin und bekommst einen Trainingsplan in der App für dein eigenes Training. Der Einzeltermin um 95 € passt, wenn du erst testen, gezielt Technik lernen oder nur ab und zu Feedback holen möchtest. Beides sind Endpreise ohne USt.

**Table 1** (`.prose-table`, `tr.own` optional) · caption: Angebote von Gloria Fitness im Vergleich (Endpreise)

| Angebot | Preis | Trainingsplan in der App | Passt, wenn du … |
|---|---|---|---|
| 1:1 Einzeltermin | 95 € pro 60 Minuten | nein | testen, Technik lernen oder gelegentlich Feedback willst |
| 1:1 10er-Block | 850 € (85 € pro Termin, 10 × 60 Minuten) | ja, inklusive | regelmäßig trainieren und dranbleiben willst |
| Semi-Private-Training (Kleingruppe für Frauen) | Preis auf Anfrage | noch offen | in einer kleinen Frauengruppe trainieren willst (in Planung, Warteliste) |

- **`.fine` (USt, full):** **Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.**
- **`.intro-call` CTA (`kosten-table` → `#termin`):** **Kostenlos klären, welches Paket passt** Im Kennenlerngespräch schauen wir auf dein Ziel und deinen Alltag. → Button: Paket kostenlos klären

---

## S4 · What's included (moved up, SEO K6) (paper)

**H2:** Was ist im Preis enthalten?

**Antwort (answer-first):** Im Preis von Gloria Fitness sind 60 Minuten 1:1-Training und die persönliche Betreuung enthalten. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Beim ersten Termin gehört ein Eingangsgespräch zu Zielen, Vorerfahrung und Beschwerden dazu. Im 10er-Block bekommst du zusätzlich einen Trainingsplan in der App und regelmäßige Fortschrittsbesprechungen.

**List:**
- 60 Minuten 1:1-Training mit Gloria Jeschko
- Studio-Eintritt im Trainer's Gym, keine eigene Mitgliedschaft nötig
- Eingangsgespräch beim ersten Termin
- Übungsauswahl, Technik und Steigerung, an dich angepasst
- Nur im 10er-Block: Trainingsplan in der App fürs eigene Training
- Nur im 10er-Block: regelmäßige Fortschrittsbesprechung
- Nicht enthalten beim Training im FITINN in der SCS: deine FITINN-Mitgliedschaft oder dein Tagespass

**H3 (`id="bedingungen"`):** Bedingungen für den 10er-Block

> **10er-Block: 850 €** (10 × 60 Minuten, 85 € pro Termin, inkl. Trainingsplan in der App)
> - Gültig 12 Monate ab Kauf. Bei längerer Krankheit oder Verletzung (mit ärztlicher Bestätigung) verlängert sich die Gültigkeit um diese Zeit.
> - Du kannst Termine bis 48 Stunden vorher kostenlos absagen oder verschieben. Spätere Absagen zählen als genutzter Termin. Sage ich einen Termin ab, wird er natürlich nicht abgezogen.
> - Nicht genutzte Termine werden grundsätzlich nicht erstattet. Ausnahmen: Kann ich die Termine aus Gründen auf meiner Seite nicht anbieten, bekommst du 85 € pro offenem Termin zurück. Kannst du aus einem wichtigen Grund (z. B. dauerhafte Erkrankung) nicht mehr trainieren, verrechne ich die genutzten Termine zum Einzelpreis von 95 € und erstatte den Rest.
> - Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen.
> - Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.

- **Image IMG-SH-04 (optional, 3:2)**, alt: Gloria Jeschko bespricht im Trainer's Gym einen Trainingsplan in der App auf dem Handy [VERIFY: who is in the photo]

## S5 · Monthly cost (paper)

**H2:** Was kostet ein Personal Trainer monatlich?

**Antwort (answer-first):** Was Personal Training pro Monat kostet, hängt davon ab, wie oft du trainierst. Bei einem Termin pro Woche sind es rund 4 Termine im Monat: 340 € im 10er-Block (4 × 85 €) oder 380 € mit Einzelterminen (4 × 95 €). Das ist ein Rechenbeispiel, kein Abo. Endpreise, keine USt (Kleinunternehmerin).

**Table 2** · caption: Rechenbeispiel, kein Abo: Kosten pro Monat bei Gloria Fitness

| Häufigkeit | Termine pro Monat (ca.) | mit 10er-Block | mit Einzelterminen |
|---|---|---|---|
| 1 × pro Woche | 4 | 4 × 85 € = 340 € | 4 × 95 € = 380 € |
| 2 × pro Woche | 8 | 8 × 85 € = 680 € | 8 × 95 € = 760 € |

- **Below the table:** Rechenbeispiel, kein Abo und keine Monatspauschale. Der 10er-Block wird einmalig mit 850 € bezahlt und ist 12 Monate ab Kauf gültig. Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen. Alle Preise sind Endpreise, keine USt (Kleinunternehmerin).
- **Paragraph:** Laut den [Österreichischen Bewegungsempfehlungen](https://www.gesundheit.gv.at/leben/bewegung/gesund-durch-sport/bewegungsempfehlungen-erwachsene) sollen Erwachsene an zwei oder mehr Tagen pro Woche muskelkräftigende Übungen machen. Das muss nicht jedes Mal ein Termin mit mir sein. Eine Möglichkeit: ein Termin pro Woche mit Gloria Jeschko und eine weitere Einheit allein nach deinem Plan in der App.

---

## S6 · Market context (tint)

**H2:** Personal Trainer Preise in Wien: Was ist üblich?

**Antwort (answer-first):** Was ein Personal Trainer in Wien kostet, hängt von Qualifikation, Ort, Dauer und Paket ab. Laut unserer Erhebung (9 Wiener Anbieter:innen mit online veröffentlichten Preisen, Stand November 2026) kostet ein Einzeltermin meist zwischen rund 80 und 180 €, im Mittel (Median) etwa 110 €. Die Einheiten dauern meist 50 bis 60 Minuten. Bei Gloria Fitness kostet ein Einzeltermin (60 Minuten) 95 €, im 10er-Block 85 € pro Termin, Endpreise ohne USt.

**Paragraph:** Bei 10er-Blöcken sinkt der Preis pro Termin auf rund 60 bis 130 €. Auf der Vermittlungsplattform Superprof liegt der dort angezeigte Durchschnitt für Personal Training in Wien bei rund 50 € pro Stunde (Angaben der Inserent:innen, nicht überprüft).

**Source note (`.fine`, body size per legal §2.3 #5):** Quelle: eigene Erhebung der veröffentlichten Preise von 9 Wiener Anbieter:innen auf deren Websites sowie Superprof.at (Durchschnittspreis Personal Training Wien). Stand: November 2026.

**H2:** Wie viel kostet im Durchschnitt ein Personal Trainer?

**Antwort (answer-first):** Typischerweise kostet ein Einzeltermin Personal Training in Wien laut unserer Erhebung etwa 110 € (Median, Stand November 2026). Ein Durchschnitt sagt aber wenig, weil sich die Angebote stark unterscheiden. Vergleiche deshalb immer gleiche Leistungen: Dauer, 1:1 oder Gruppe, mit oder ohne Plan, Studio-Eintritt inklusive oder extra.

**Worauf der Preis ankommt** (`<ul>`):
- **Qualifikation:** Studium, Diplom, Erfahrung mit deinem Thema
- **Ort:** eigenes Studio, Studio-Eintritt inklusive oder extra, Hausbesuch
- **Dauer:** 45, 50 oder 60 Minuten pro Einheit
- **Paket:** Einzeltermin, 10er-Block oder Monatsvertrag
- **Leistungen:** Trainingsplan, App, Fortschrittsbesprechung

**Optional table 3** (qualitative only, no prices; legal to confirm) · caption: Personal Training, Studio-Abo oder Gruppenkurs?

| | Betreuung | Plan | Termine |
|---|---|---|---|
| Personal Training | 1:1 in jeder Einheit | individuell, laufend angepasst | nach Vereinbarung |
| Fitnessstudio-Abo | je nach Studio, oft selbstständig | je nach Studio | während der Öffnungszeiten |
| Gruppenkurs | eine Trainerin oder ein Trainer für die Gruppe | gleiches Programm für alle | fixe Kurszeiten |

---

---

## S7 · Benefits „Wofür du bezahlst“ (cream)

- **H2:** Wofür du bei Gloria Fitness bezahlst
- **Benefits:**
  - **Fachwissen mit Begründung.** Sportwissenschafterin (MSc, Universität Wien) und Dipl. Fitness- und Personaltrainerin (Personal Fitness Academy Vienna, 2017): Du erfährst, warum wir welche Übung machen.
  - **Ein Plan, der zu dir passt.** Übungen, Gewicht und Tempo passe ich an deine Ziele, deinen Alltag und deine Voraussetzungen an.
  - **Volle Aufmerksamkeit.** 60 Minuten 1:1: Ich achte auf deine Technik und steigere die Belastung Schritt für Schritt.
- **Text link** (→ `/#ueber-mich`): Mehr darüber, wer dich trainiert

---

## S8 · Locations (paper)

**H2:** Wo trainierst du, und kostet das extra?

**Antwort (answer-first):** Du trainierst mit Gloria Jeschko im Trainer's Gym in der Margaretenstraße 87, 1050 Wien, oder nach Vereinbarung im FITINN in der Shopping City Süd (SCS) in Vösendorf. Meine Preise sind an beiden Orten gleich. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass.

**Table** · caption: Trainingsorte und Eintritt im Vergleich

| Standort | Termine | Studio-Eintritt | Preis bei Gloria Fitness |
|---|---|---|---|
| Trainer's Gym, Margaretenstraße 87, 1050 Wien | nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00 | im Preis enthalten | 95 € / 850 € im 10er-Block |
| FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf | individuell vereinbart | eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten | 95 € / 850 € im 10er-Block, zzgl. eigener FITINN-Mitgliedschaft oder Tagespass |

- **`.fine` (FITINN note, full, same block):** Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet. Aktuelle Preise findest du direkt bei FITINN (Text, kein Link, D37). Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Training ist mein eigenes Angebot und kein Angebot von FITINN.
- **`.fine` (USt, full):** **Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.**
- **Links:** „Anfahrt zum Trainer's Gym in Margareten“ → `/#studio`. W2: „Training im FITINN in der SCS“ → `/personal-training-scs` (IA anchor intent „FITINN-Eintritt extra“ is covered by the row text).

---

## S9 · FAQ (tint)

- **Eyebrow:** Gut zu wissen
- **H2:** Häufige Fragen zu den Preisen

The answers are written to go into FAQPage JSON-LD word for word.

**F1 · Ist das Kennenlerngespräch wirklich kostenlos?**
**Antwort:** Ja. Das Kennenlerngespräch bei Gloria Fitness ist kostenlos und unverbindlich. Es dauert ca. 15 Minuten und findet telefonisch statt. Wir klären dein Ziel, deine Fragen und welches Angebot zu dir passt. Danach entscheidest du in Ruhe, ob du einen ersten Termin buchen möchtest. Es entsteht keine Verpflichtung.

**F2 · Ist das medizinisches Training? Zahlt die Krankenkasse?**
**Antwort:** Nein. Ich biete Personal Training an, keine medizinische Trainingstherapie. Die Kosten übernimmt die Krankenkasse in der Regel nicht. Ich bin Sportwissenschafterin und Trainerin, keine Ärztin und keine Physiotherapeutin. Ob für dich eine ärztlich verordnete Leistung in Frage kommt, klärst du mit deiner Ärztin oder deinem Arzt und deiner Krankenkasse.

**F3 · Warum kostet Personal Training mehr als ein Fitnessstudio-Abo?**
**Antwort:** Personal Training kostet mehr als ein Fitnessstudio-Abo, weil du für Betreuung bezahlst, nicht nur für den Zugang zu Geräten. Bei Gloria Fitness trainierst du 60 Minuten 1:1 mit einer Sportwissenschafterin, mit Plan, Technik-Korrektur und laufender Anpassung. Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten. Endpreise, keine USt (Kleinunternehmerin).

**F4 · Was kostet das Training im FITINN in der SCS?**
**Antwort:** Im FITINN in der Shopping City Süd (SCS) gelten dieselben Preise wie in Wien: 95 € pro 60 Minuten oder 850 € für den 10er-Block (85 € pro Termin). Endpreise, keine USt (Kleinunternehmerin). Dazu brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet.

**F5 · Wie lange ist der 10er-Block gültig, und was gilt bei Absagen?**
**Antwort:** Der 10er-Block ist 12 Monate ab Kauf gültig. Bei längerer Krankheit oder Verletzung mit ärztlicher Bestätigung verlängert sich die Gültigkeit. Termine kannst du bis 48 Stunden vorher kostenlos absagen oder verschieben, spätere Absagen zählen als genutzt. Geld zurück gibt es, wenn ich Termine nicht anbieten kann oder du aus wichtigem Grund, etwa wegen dauerhafter Erkrankung, nicht mehr trainieren kannst. Abschließen kannst du den Block vor Ort nach deinem ersten Training. 850 €, Endpreis, keine USt (Kleinunternehmerin). Alle Details: Bedingungen für den 10er-Block (Link → `#bedingungen`).

**F6 · Kann ich auch anrufen, statt online zu buchen?**
**Antwort:** Ja. Du erreichst Gloria Jeschko telefonisch unter +43 680 2188909 oder per E-Mail an getfit@gloriafitness.at. Wenn du lieber online buchst, wählst du im Kalender auf dieser Seite einen Termin für das kostenlose Kennenlerngespräch. Das Gespräch dauert ca. 15 Minuten und ist unverbindlich.

---

## S10 · „Welches Training passt zu dir?“ (`.topics`, paper)

- **H2:** Welches Training passt zu dir?
- **Tiles W1:**
  - **Rückentraining in Wien**: Krafttraining bei Kreuzschmerzen, Nackenverspannung und viel Sitzen. → `/rueckenschmerzen-training-wien`
  - **Krafttraining für Frauen in Wien**: Von einer Trainerin, für Frauen, in Ruhe und mit Plan. → `/krafttraining-fuer-frauen-wien`
  - **Personal Training für Anfänger:innen**: Ohne Vorerfahrung starten, Schritt für Schritt. → `/personal-training-einsteiger-wien`
  - **Über Gloria Jeschko**: Sportwissenschafterin (MSc, Universität Wien) und Personal Trainerin. → `/#ueber-mich`
- **Tiles W2 (add):** **Krafttraining bei Osteoporose** → WOS · **Krafttraining ab 50** → 50P

---

## S11 · `.book#termin` (navy)

- **Eyebrow (fixed):** Kostenlos · ca. 15 Minuten · telefonisch
- **H2:** Welches Paket passt zu dir? Lass uns reden
- **`.contact-alt` (standard):** Lieber direkt? Ruf an: +43 680 2188909 oder schreib an getfit@gloriafitness.at.

---

## Quellen (body size, end of page, after S11; also `citation` in the WebPage JSON-LD)

Gesundheitsportal Österreich (gesundheit.gv.at): [Bewegungsempfehlungen für Erwachsene](https://www.gesundheit.gv.at/leben/bewegung/gesund-durch-sport/bewegungsempfehlungen-erwachsene), abgerufen am 29.11.2026.

---

## Changelog v1→v2

**Applied**
- SEO K1 (must): FITINN URL placeholder deleted; plain text stays (D37, Legal N-8).
- SEO K2 (must) + Legal N-6: [QUELLE] replaced by the SEO sentence with the gesundheit.gv.at link; „Quellen“ line added. The source says „muskelkräftigende Übungen“, so the sentence uses that word.
- SEO K3 (must): primary „Personal Trainer Kosten in Wien“ opens the lead.
- SEO K4 + Legal N-3: lead ends „Kein Abo, und im Trainer's Gym brauchst du keine eigene Mitgliedschaft.“
- SEO K5: S5 (market) H2 is now „Personal Trainer Preise in Wien: Was ist üblich?“
- SEO K6: „Was ist im Preis enthalten?“ moved directly after the comparison section; sections renumbered.
- SEO K7 + Legal B-2 (blocking): market answer uses the legal text (source, date, n=9 in the sentence; „50 bis 60 Minuten“). Legal wording wins over K7's shorter form.
- SEO K8: tile „Personal Training für Anfänger:innen“.
- SEO K9 + Legal D36 ruling: FAGG line deleted without replacement (D39). No „kein Rücktrittsrecht“ text.
- SEO K10 + Legal B-1 (blocking): F5 names both refund exceptions (about 80 words, legal override of the snippet length); link to `#bedingungen` added.
- Legal B-3 (blocking): Superprof named as the single source, „Angaben der Inserent:innen, nicht überprüft“; the „Studierende bis diplomiert“ sentence removed.
- Legal N-1: „Typischerweise“ replaces „Im Durchschnitt“ in the second market answer (H2 question unchanged).
- Legal N-7: `id="bedingungen"` on the terms H3; terms otherwise verbatim.
- Legal N-2, N-4, N-5: no change needed (N-2 is an internal evidence-keeping item: keep market-prices.md and screenshots, re-run the survey in Mai 2027).
- BRIEF facts: PFA = Personal Fitness Academy Vienna added to the S7 credential line; [LEGAL-WORDING] markers removed; reviewer notes removed.

**Rejected:** none.

**Coordinator decisions needed:** none. (Reminder from legal: the no-withdrawal-right ruling holds only while the 10er-Block is sold in person. Log in decisions.md if the sales channel ever changes. The 10er terms must also appear in the written purchase confirmation.)

## Remaining placeholders
- `[VERIFY: IMG-SH-04 – who is in the photo]` (optional image alt)
