# Copy deck: `/ratgeber` (hub)

| Field | Value |
|---|---|
| Slug | `ratgeber` (new, `ratgeber.html`) · Wave 2 |
| Version | v2 |
| Status | final-candidate (merged SEO R1 + legal R1, D38; open `[VERIFY]`/placeholders below) |
| Date | 2026-11-29 |
| Primary keyword | none (hub). Brand + „ratgeber krafttraining rücken“ |
| Template / spec | T5 · `specs/ratgeber.md` |

**Open placeholders**
- `[PLACEHOLDER: Datum]` „Zuletzt aktualisiert“ per tile (= each article's `dateModified`, generated from one source, format „29. November 2026“)
- BS tile only once the Bandscheibe article passes its legal gate (D10)
- `[VERIFY]` tile teaser numbers HB (6) and KA (5) against the final article decks (SEO R2)
- `[VERIFY]` Impressum Blattlinie live before the Ratgeber goes live (legal N-4, owner TODO)

**Article build status (tiles ship only with their article, SEO R1)**

| Tile / URL | Deck | Reviews | Built in `public/` |
|---|---|---|---|
| `/ratgeber/uebungen-unterer-ruecken` | v2 final-candidate | SEO + legal ok | no |
| `/ratgeber/nackenverspannung-uebungen` | v2 merged | SEO + legal merged | no |
| `/ratgeber/haltung-verbessern-buerojob` | v1 draft | none | no |
| `/ratgeber/krafttraining-frauen` | v1 draft | none | no |
| `/ratgeber/krafttraining-anfaenger` | v1 draft | none | no |
| `/ratgeber/osteoporose-uebungen` | v1 draft | none | no |
| `/ratgeber/training-nach-bandscheibenvorfall` | no deck | none | no (gated, D10) |

Dev rule: render only tiles whose article exists in the same deploy, and list exactly those in the `ItemList` JSON-LD. Until then the hub must not be created in `public/`.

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
- **Lead (≈ 112 words, entity anchor):** Hier findest du Artikel zu Übungen für Rücken und Nacken, zu Krafttraining für Frauen und Anfänger:innen und zu Training bei Osteoporose. Geschrieben hat sie Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien) und Personal Trainerin im Trainer's Gym in Wien-Margareten. Die Artikel sind sportwissenschaftlich fundiert und nennen ihre Quellen. Jeder Artikel zeigt, wann er zuletzt aktualisiert wurde. Die meisten erklären Übungen und Grundlagen für gesunde Erwachsene. Bei Themen wie Osteoporose oder Bandscheibenvorfall gilt: Training nur nach ärztlicher Freigabe. Eine ärztliche Abklärung ersetzen die Artikel nicht: Bei akuten, starken oder unklaren Beschwerden lass dich bitte zuerst ärztlich abklären. Wenn du lieber mit Begleitung trainierst, findest du bei jedem Thema das passende Angebot.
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
- **Tile** (title „Übungen bei Osteoporose“ is the single anchor for hub, Home, WOS and 50plus; spelling „zu Hause“, SEO R5):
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
- **Tile titles** match each article's short title and breadcrumb label. Osteoporose anchor decided (SEO R5): „Übungen bei Osteoporose“ everywhere, „zu Hause“. Home's merger must align.
- **Teasers** carry no yellow claims. Tile teasers must differ from each article's meta description.
- **BS tile** stays out until the gate passes. Which tiles render depends on the build status table.
- The lead's scope/referral sentences plus the author box replace notes A/B on a pure listing page (Ad-9).
- The Impressum needs a Blattlinie once the Ratgeber goes live (legal N-4, blocks go-live of the Ratgeber pages; text: „Blattlinie: Information über Krafttraining, Bewegung und Gesundheitsförderung sowie Präsentation des Angebots von Gloria Fitness.“). Owner/legal TODO, not in this deck.
- No CTA embed (D11). Title 49 / meta 152. Lead ≈ 112 words (spec 80–120).
- SEO review completeness: complete (26/30, gates passed, no `[QUELLE]`). Its R1 cross-check stands: OS, KF, KA, HB, BS must list ≥ 3 verified sources before their tiles ship.

---

## Changelog v1→v2

**Applied**
- Legal N-1: lead now says „Die meisten erklären … gesunde Erwachsene. Bei Themen wie Osteoporose oder Bandscheibenvorfall gilt: Training nur nach ärztlicher Freigabe.“
- SEO R3 + Legal N-2: „regelmäßig aktualisiert“ removed; replaced by „Jeder Artikel zeigt, wann er zuletzt aktualisiert wurde.“ Checkable against `dateModified` (SEO wording, no review cycle logged).
- Legal N-3: „ärztlich untersuchen“ → „ärztlich abklären“.
- SEO R1: article build-status table, tile-ships-with-article rule and `ItemList` rule added. All article links kept.
- SEO R2: tile numbers kept (UR 7 verified); HB 6 and KA 5 marked `[VERIFY]`.
- SEO R4 + Legal N-5: date format, single source, no auto-bump without a real edit.
- SEO R5: one anchor „Übungen bei Osteoporose“, „zu Hause“.
- SEO R6/R7/R8, accepted as is: cluster landing links, CTA → `/#termin`, author box.
- SEO R9 + Legal N-4: Blattlinie noted as go-live blocker for the Ratgeber (owner TODO).

**Conflicts:** none. Legal and SEO agreed on the „regelmäßig“ fix; legal's alternative (keep with logged review cycle) not taken.

## Open `[VERIFY]` / placeholders
1. `[PLACEHOLDER: Datum]` per tile, from each article's `dateModified`.
2. `[VERIFY]` tile numbers HB = 6 and KA = 5.
3. `[VERIFY]` Impressum Blattlinie before Ratgeber go-live.
4. `[VERIFY]` BS article deck/legal gate (D10) before its tile appears.
5. `[VERIFY]` Home teaser wording aligned to „Übungen bei Osteoporose“.
