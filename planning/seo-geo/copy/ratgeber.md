# Copy deck: `/ratgeber` (hub)

| Field | Value |
|---|---|
| Slug | `ratgeber` (new, `ratgeber.html`) · Wave 2 |
| Version | v1 |
| Status | draft |
| Date | 2026-11-29 |
| Primary keyword | none (hub). Brand + „ratgeber krafttraining rücken“ |
| Template / spec | T5 · `specs/ratgeber.md` |

**Open placeholders**
- `[PLACEHOLDER: Datum]` „Zuletzt aktualisiert“ per tile (= each article's `dateModified`)
- BS tile only once the Bandscheibe article passes its legal gate (D10)

---

## Head

| Slot | Copy | Length |
|---|---|---|
| `<title>` | Ratgeber: Krafttraining & Rücken \| Gloria Fitness | 49 |
| meta description | Ratgeber von Sportwissenschafterin Gloria Jeschko: Übungen für Rücken und Nacken, Krafttraining für Frauen und Anfänger:innen, Training bei Osteoporose. | 152 |
| og:title | Ratgeber: Training für Rücken, Kraft und Gesundheit | 51 |
| og:description | = meta description | 152 |

---

## S1 · Page head (paper)

- **Breadcrumb:** Gloria Fitness › Ratgeber
- **Eyebrow:** Ratgeber
- **H1:** Ratgeber: Training für Rücken, Kraft und Gesundheit
- **Lead (≈ 95 words, entity anchor):** Hier findest du Artikel zu Übungen für Rücken und Nacken, zu Krafttraining für Frauen und Anfänger:innen und zu Training bei Osteoporose. Geschrieben hat sie Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien) und Personal Trainerin im Trainer's Gym in Wien-Margareten. Die Artikel sind sportwissenschaftlich fundiert, nennen ihre Quellen und werden regelmäßig aktualisiert. Sie erklären Übungen und Grundlagen für gesunde Erwachsene. Eine ärztliche Abklärung ersetzen sie nicht: Bei akuten, starken oder unklaren Beschwerden lass dich bitte zuerst ärztlich untersuchen. Wenn du lieber mit Begleitung trainierst, findest du bei jedem Thema das passende Angebot.
- **Byline (`.fine`):** Alle Artikel von Gloria Jeschko, Sportwissenschafterin (MSc)

---

## S2 · Cluster „Rücken, Nacken & Haltung“ (paper)

- **H2:** Rücken, Nacken & Haltung
- **Intro:** Übungen und Grundlagen für alle, die viel sitzen oder ihren Rücken kräftigen möchten. Mit klaren Hinweisen, wann du zuerst ärztlich abklären solltest.
- **Tiles:**
  - **Übungen für den unteren Rücken**: 7 Kräftigungsübungen für zu Hause, mit Wochenplan. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/uebungen-unterer-ruecken`
  - **Übungen bei Nackenverspannung**: Nacken und Schultern kräftigen und mobilisieren, mit Pausenplan. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/nackenverspannung-uebungen`
  - **Haltung verbessern im Bürojob**: 6 Übungen für den oberen Rücken und den Arbeitstag. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/haltung-verbessern-buerojob`
  - **Training nach Bandscheibenvorfall** (gate): Was du nach der ärztlichen Freigabe wissen solltest. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/training-nach-bandscheibenvorfall`
- **Text link** (→ `/rueckenschmerzen-training-wien`): Begleitetes Rückentraining in Wien

---

## S3 · Cluster „Krafttraining“ (cream)

- **H2:** Krafttraining
- **Intro:** Grundübungen, Trainingspläne und die häufigsten Fragen, für den Start und für Frauen in jeder Lebensphase.
- **Tiles:**
  - **Krafttraining für Frauen**: Wie oft, wie schwer, welche Übungen: der komplette Einstieg. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/krafttraining-frauen`
  - **Krafttraining für Anfänger:innen**: 5 Grundübungen, Wiederholungen, Pausen und dein erster Plan. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/krafttraining-anfaenger`
- **Text links:** „Personal Trainerin für Frauen in Wien“ → `/krafttraining-fuer-frauen-wien` · „Personal Training für Anfänger:innen“ → `/personal-training-einsteiger-wien`

---

## S4 · Cluster „Knochen & Wechseljahre“ (paper)

- **H2:** Knochen & Wechseljahre
- **Intro:** Behutsame Übungen für Kraft und Gleichgewicht, mit ärztlicher Freigabe und klaren Sicherheitshinweisen.
- **Tile:**
  - **Übungen bei Osteoporose**: Kraft- und Gleichgewichtsübungen für zu Hause, mit Halt und Sicherheitshinweisen. · Zuletzt aktualisiert: [PLACEHOLDER: Datum] → `/ratgeber/osteoporose-uebungen`
- **Text link** (→ `/krafttraining-wechseljahre-osteoporose-wien`): Begleitetes Krafttraining in den Wechseljahren und bei Osteoporose

---

## S5 · Author box (`.author`, paper)

- **Eyebrow:** Über die Autorin
- **Name:** Gloria Jeschko
- **Role line (≤ 90):** Sportwissenschafterin (MSc, Universität Wien) · Dipl. Fitness- und Personaltrainerin (PFA)
- **Bio (35 words):** Gloria Jeschko trainiert Menschen 1:1 im Trainer's Gym in Wien-Margareten, mit Schwerpunkt Gesundheitsförderung und Prävention. Sie ist Trainerin, keine Ärztin und keine Physiotherapeutin, und schreibt hier über Krafttraining, Rücken und Knochengesundheit.
- **Link** (→ `/#ueber-mich`): Mehr über Gloria Jeschko
- **Image IMG-SH-01** (interim: face crop of IMG-EXIST-01), `alt=""` (name follows)

---

## S6 · CTA (`.intro-call`, tint)

- **Strong:** Lieber mit Begleitung trainieren?
- **Text:** Im kostenlosen Kennenlerngespräch (ca. 15 Minuten, telefonisch) finden wir heraus, was zu dir passt.
- **Button** (`hub` → `/#termin`): Kennenlerngespräch buchen

---

## Notes for reviewers
- **Tile titles** match each article's short title and breadcrumb label. Home's teaser uses „Osteoporose-Übungen für zuhause“ for OS (the IA anchor). I'll align it during the merge if SEO wants one wording.
- **Teasers** carry no yellow claims (no „hilft gegen“, no „löst“). The lead includes a short scope/referral sentence. It isn't a mandatory note, but it's helpful on a health hub.
- **BS tile** stays out until the gate passes. The grid then shows 3 tiles.
- The Impressum needs a Blattlinie once the Ratgeber goes live (legal audit #7). That's an owner/legal TODO and not in this deck.
- Self-check: Title 49 / meta 152. No CTA embed (D11). The lead is 95 words (spec 80–120).
