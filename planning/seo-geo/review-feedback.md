# Website review feedback (human review phase)

Started: 2026-12-01. Reviewer: Gloria Jeschko (handed over by Florian).
Rule for Claude: **only record feedback here. Do not change `gloriafitness/public/`, copy decks or any other file unless Florian explicitly says so.** Each entry is one point, tagged with page, type and status.

How to read: `Type` = copy / design / facts / photo / link / other. `Status` = open (default), decided, done, rejected.

## Preview
`cd gloriafitness && npm run dev`, then http://localhost:56093 (start at `/`; the nav has a Ratgeber link on every page).

Pages: `/` · `/personal-training-kosten-wien` · `/krafttraining-fuer-frauen-wien` · `/rueckenschmerzen-training-wien` · `/personal-training-einsteiger-wien` · `/personal-training-scs` · `/krafttraining-50plus-wien` · `/krafttraining-wechseljahre-osteoporose-wien` · `/ratgeber` · `/ratgeber/uebungen-unterer-ruecken` · `/ratgeber/nackenverspannung-uebungen` · `/ratgeber/krafttraining-frauen` · `/ratgeber/osteoporose-uebungen` · `/ratgeber/krafttraining-anfaenger` · `/ratgeber/haltung-verbessern-buerojob`

## Known open items before the review (from the build, not feedback)
- Homepage still shows 5 yellow placeholders: first-session sentence, Öffis, parking, entrance/bell/floor, GBP URL (Gloria to supply).
- Omitted until Gloria confirms: sets x reps and hold times on all exercises, "In meinen Trainings …" sentences / quotes, photos (hero and exercise photos, with client consent), Cochrane year/DOI.
- Not built: Bandscheibe article, Datenschutz/Impressum updates (Blattlinie blocks the Ratgeber go-live).
- Open decisions are listed in `PROGRESS.md` (Phase: human review).

## Feedback: whole site / global

| # | Type | Feedback | Status |
|---|---|---|---|
| G1 | design | Die „Auf einen Blick“-Felder (`.answer`-Box direkt unter dem Seitenanfang) sind nicht attraktiv, bitte weglassen. Entfernt auf den 6 Landingpages: 50plus, Einsteiger, Frauen, Rücken, Wechseljahre/Osteoporose, SCS. `dateModified`/Sitemap-lastmod dieser Seiten auf 2026-12-01. Die Decks in `copy/` enthalten den Block noch. Hinweis: Der Block war auch als Kurzantwort für Suchmaschinen und KI-Antworten gedacht (GEO); die Seiten haben weiterhin die Antwort-Absätze unter den H2-Fragen. | done 2026-12-01 |
| G2 | copy+legal | Der Hinweis „Wichtig: Ich bin Sportwissenschafterin und Trainerin, keine Ärztin …“ soll nur 1x auf der ganzen Website stehen, relativ weit unten, zusammen mit „Wann muss ich zum Arzt?“ gegen Ende einer Seite, dezenter. Vorschlag von Florian: auf der Seite Krafttraining bei Schmerzen (`/rueckenschmerzen-training-wien`). Stand heute: der Hinweis steht auf 13 Seiten, meist ganz oben (alle Landingpages, Kosten, Hub, 6 Artikel). Konflikt: Legal hat die Hinweise und Arzt-/Notruf-Boxen mehrfach als Pflicht (teils „blocking“) verlangt: 50plus note B und F, Wechseljahre/Osteoporose-Freigabe, Haltung box D, Nacken/UR Notruf-144-Zeilen; Legal hat laut D5 ein Veto. Entscheidung nötig, welche Variante gelten soll: (a) nur den allgemeinen „keine Ärztin“-Hinweis auf 1 Seite zusammenführen und die themenbezogenen Zeilen (ärztliche Freigabe bei Osteoporose/Diagnose, Notruf 144 bei Warnzeichen) auf den betroffenen Seiten lassen, oder (b) alles auf 1 Seite, dann als bewusster Owner-Override gegen Legal in `decisions.md` eintragen und von einem Anwalt prüfen lassen. | done 2026-12-01 (Variante a, Florian: „1x auf der Website ist ausreichend“). Der allgemeine Satz „Ich bin Sportwissenschafterin und Trainerin, keine Ärztin …“ steht jetzt nur noch auf `/rueckenschmerzen-training-wien`: neuer Abschnitt „Wann solltest du zuerst zum Arzt?“ nach den FAQ, vor „Quellen“, mit der Notruf-/Warnzeichen-Box und darunter dem Hinweis als kleiner Text (`.fine`), inklusive der Zeile „Mit einer Diagnose wie Bandscheibenvorfall oder Osteoporose trainieren wir nur, wenn … grünes Licht gibt“. Entfernt: die „Wichtig“-Kästen oben auf 50plus, Frauen, Wechseljahre, SCS und 5 Artikeln (Haltung, Frauen, Nacken, UR, Osteoporose) sowie die Zeile „Ich bin Trainerin, keine Ärztin: …“ im Terminbereich von Frauen, Wechseljahre und Rücken. Bewusst geblieben (themenbezogen, nicht der allgemeine Hinweis): ärztliche Freigabe bei Diagnosen/Osteoporose (50plus, Wechseljahre, Osteoporose-Artikel), Hormon-Hinweis (Wechseljahre), Notruf-144-Boxen und Warnzeichen in den Artikeln, Einsteiger-Satz „sprich vor dem Start mit deiner Ärztin“, Anfänger-Satz „Ich bin Trainerin, keine Ärztin.“, FAQ-Antwort auf der Kosten-Seite, Autor-Zeile „Sie ist Trainerin, keine Ärztin …“ auf Ratgeber-Übersicht und 5 Artikeln. Bei Bedarf auch diese entfernen. Legal-Review hat dem nicht zugestimmt (D5); Entscheidung steht bei Florian, in `decisions.md` eintragen und von einem Anwalt prüfen lassen. `dateModified`/lastmod der 10 Seiten auf 2026-12-01. |
| G3 | copy+legal | Florian: „Dieser Hinweis reicht auf der Rücken-Seite, auf allen anderen Seiten entfernen“ (gemeint: „keine Ärztin“ + „Wann zum Arzt“). Entfernt 2026-12-01 auf allen Seiten außer `/rueckenschmerzen-training-wien`: Boxen mit ärztlicher Freigabe/Diagnose („Mit einer Diagnose …“, inkl. Hormon-Hinweis) auf 50plus, Wechseljahre, Osteoporose-Artikel; „Bevor du startest“ auf Wechseljahre, Osteoporose-Artikel, Anfänger-Artikel; „Brich das Training ab … 144“ auf SCS und Anfänger; Notruf-/Warnzeichen-Boxen in Haltung, Nacken, UR, Osteoporose-Artikel; ganze Abschnitte „Wann … Arzt/Warnzeichen“ samt Inhaltsverzeichnis-Eintrag in Osteoporose, Nacken, Haltung, UR (wären sonst leer); Teilsatz „Sie ist Trainerin, keine Ärztin und keine Physiotherapeutin“ in der Autor-Zeile von Ratgeber-Übersicht und 5 Artikeln. Bewusst stehen geblieben: Boxen „Diese Übungen sind allgemeine Beispiele …“ und „Wie schnell sich etwas verändert …“ (Artikel, 50plus), FITINN- und Kosten-Hinweise, FAQ-Antwort auf der Kosten-Seite („keine Ärztin“), Einzelsätze im Fließtext („bei starken Schmerzen ärztlich abklären“, „starte nur mit ärztlicher Freigabe“, Kurz-gesagt-Boxen). Offen: sollen auch diese weg? Hinweis: Das widerspricht den Legal-Reviews (D5, u. a. 50plus B-1..B-3, Haltung B-1, Osteoporose B-1, Nacken/UR Notruf-Zeilen); als Owner-Entscheidung in `decisions.md` eintragen und von einem Anwalt prüfen lassen, vor allem Osteoporose/50plus/Wechseljahre und die Notruf-Hinweise bei Nacken (Schlaganfall-Zeichen). | done 2026-12-01 (Rest offen) |
| G4 | copy+design | Absatz/Box „Kurz gesagt“ auf allen Seiten entfernen. Entfernt 2026-12-01 auf 7 Seiten: `/personal-training-kosten-wien` und 6 Artikel (Nacken, Haltung, UR, Osteoporose, Anfänger, Frauen). `dateModified`/lastmod dieser Seiten 2026-12-01. Die Decks enthalten den Block noch. Hinweis: Das war die Kurzantwort am Seitenanfang (GEO); die Antworten unter den H2-Fragen bleiben. | done 2026-12-01 |
| G5 | copy | Absatz im Autor-Block „Gloria Jeschko trainiert Menschen 1:1 im Trainer's Gym in Wien-Margareten, mit Schwerpunkt Gesundheitsförderung und Prävention. Sie schreibt hier über Krafttraining, Rücken und Knochengesundheit.“ und Ähnliches bei den Blog-Beiträgen weglassen. Entfernt 2026-12-01 in den 6 Artikeln (Name, Qualifikation und Link „Mehr über Gloria Jeschko“ bleiben). Nicht angefasst, weil nicht eindeutig gemeint: gleicher Absatz im Autor-Block der Seite `/ratgeber` (Übersicht); die Zeile „Von Gloria Jeschko, Sportwissenschafterin (MSc) und Personal Trainerin in Wien.“ am Anfang jedes Artikel-Leads (doppelt zur Byline darüber); der Hinweis „Von Gloria Jeschko, Sportwissenschafterin (MSc) · Veröffentlicht … Stand …“. `dateModified`/lastmod der 6 Artikel 2026-12-01. | done 2026-12-01 (Rest offen) |
| G6 | copy | Gloria wird im Fließtext oft in der dritten Person genannt („… hast du Gloria Jeschko 60 Minuten für dich allein“). Gewünscht: Ich-Form („… hast du mich 60 Minuten für dich allein“), auf der ganzen Website. Umgesetzt 2026-12-01: 7 Landingpages (50plus 8, Frauen 9, Wechseljahre 10, Einsteiger 8, Kosten 5, SCS 5, Rücken 8 Stellen; Startseite war schon in Ich-Form) und Ratgeber-Übersicht + 6 Artikel (15 Stellen: Inline-Buttons, Teaser-Kacheln, End-CTA). FAQ-Antworten samt FAQ-Schema synchron geändert. Beispiele: „Gloria Jeschko startet auf deinem Level“ → „Ich starte auf deinem Level“; „Gloria Jeschko diagnostiziert und behandelt nicht, sondern trainiert mit dir“ → „Ich diagnostiziere und behandle nicht, sondern trainiere mit dir“; „1:1 mit Gloria Jeschko, Sportwissenschafterin (MSc …)“ → „1:1 mit mir als Sportwissenschafterin (MSc …)“; Kachel „Training in Wien, 1:1 mit Gloria Jeschko.“ → „… 1:1 mit mir.“ Bewusst unverändert: Marke „Gloria Fitness“, Title/Meta/OG, Person-Schema, Bildbeschreibungen, Autor-Zeilen („Von Gloria Jeschko …“, „Über die Autorin“, „Mehr über Gloria Jeschko“), Impressum/Datenschutz/404, Nav/Footer. Zur Ansicht: Lead der Ratgeber-Übersicht („Ich schreibe sie als Sportwissenschafterin …“, „sie“ = die Artikel, holprig); Frauen-Artikel „Lieber mit mir als Trainerin starten?“; Kachel-Links „Einstieg mit mir“, „Rückentraining mit mir“ (knapp); Einsteiger-Seite hat mehrere Sätze hintereinander mit „Ich“. Offen: Lead-Satz „Von Gloria Jeschko, Sportwissenschafterin (MSc) und Personal Trainerin in Wien.“ in den 6 Artikeln und Absatz im Autor-Block der Übersicht noch dritte Person (vgl. G5). Die Decks in `copy/` sind nicht angepasst. | done 2026-12-01 (Rest offen) |

## Feedback: by page

### `/` (Home)
| # | Type | Feedback | Status |
|---|---|---|---|
| H1 | copy | Platzhalter „1 Satz, wie Gloria eine erste Einheit typischerweise aufbaut“ (Abschnitt „Hi, ich bin Gloria“, `#ueber-mich`, nach dem Bio-Absatz). Stichwörter von Florian: Kennenlernen; Beschwerden besprechen, „du zeigst mir an dir, wo es genau zwickt“; wenn es nichts gibt, ist das auch super; erste Bewegungen testen und sich ans Training herantasten; die erste Einheit ist an die Trainingserfahrung angepasst; Warm-up, kurzes Training, eventuell Dehnen am Ende. Entwurf (1 Satz, Ich-Form wie die Bio, noch nicht eingebaut): „In der ersten Einheit lernen wir uns kennen, du zeigst mir, wo es zwickt (und wenn nichts zwickt, ist das genauso gut), und nach dem Aufwärmen testen wir die ersten Bewegungen und tasten uns so ans Training heran, wie es zu deiner Erfahrung passt, bei Bedarf mit etwas Dehnen am Ende.“ Hinweis: Das Deck erlaubt nur 1 Satz; der Inhalt bleibt bei Kennenlernen und Ablauf, keine Aussagen über Behandlung oder Wirkung. **Eingebaut (2 Sätze):** „In der ersten Einheit lernen wir uns kennen: Du zeigst mir, wo es zwickt, und wenn nichts zwickt, ist das genauso gut. Danach wärmen wir uns auf, testen die ersten Bewegungen und tasten uns so ans Training heran, wie es zu deiner Erfahrung passt, bei Bedarf mit etwas Dehnen am Ende.“ | done 2026-12-01: auf Wunsch in 2 Sätze geteilt und in `index.html` eingebaut (Wortlaut unten) |
| H2 | facts+copy | Platzhalter „Öffis“ (Anfahrt-Block, Startseite). Input: U4 „Pigramgasse“ (gemeint: Pilgramgasse), 7 Min. Fußweg. Entwurf (nicht eingebaut): „Mit der U4 bis Pilgramgasse, von dort sind es etwa 7 Minuten zu Fuß.“ Bisher stand zusätzlich „Kettenbrückengasse“ und „Buslinien“ im Platzhalter, dazu kam kein Input, daher weggelassen. | done 2026-12-01: auf der Startseite eingebaut (Entwurf wie oben). |
| H3 | facts+copy | Platzhalter „Auto/Rad“. Input: Fahrrad direkt vor dem Studio anketten; Parkplätze in der Kurzparkzone, meist innerhalb von 2 Min. Fußweg zu finden. Entwurf: „Dein Fahrrad kannst du direkt vor dem Studio anketten. Parkplätze gibt es in der Kurzparkzone, meist findest du einen innerhalb von etwa 2 Minuten zu Fuß.“ Keine Gebühren, Parkpickerl-Regeln oder Garagen genannt, weil kein Input. | done 2026-12-01: auf der Startseite eingebaut (Entwurf wie oben). |
| H4 | facts+copy | Platzhalter „Eingang/Klingel/Stock“. Input: Die Tür ist offen, einfach hereinkommen. Entwurf: „Die Tür ist offen, komm einfach herein.“ Stockwerk und Klingel nicht genannt. | done 2026-12-01: auf der Startseite eingebaut (Entwurf wie oben). |
| H5 | link | Platzhalter „GBP-Place-URL“ für „Route in Google Maps öffnen“. Erst kam ein share.google-Kurzlink, danach die feste Maps-URL des Eintrags „TRAINER'S GYM“ (Koordinaten 48.1903463, 16.3572941). Vorgesehen für den Einbau, ohne die Tracking-Parameter `entry=ttu&g_ep=…`: `https://www.google.com/maps/place/TRAINER%27S+GYM/@48.1903463,16.3572941,17z/data=!3m1!4b1!4m6!3m5!1s0x476da952fece8cad:0x8a8ecae3ce55ade1!8m2!3d48.1903463!4d16.3572941!16s%2Fg%2F11lzkgr8fq`. Nicht verifiziert, ob der Link auf Margaretenstraße 87 zeigt: Florian/Gloria einmal anklicken. | done 2026-12-01: auf der Startseite eingebaut (Entwurf wie oben, Maps-URL ohne Tracking-Parameter). |
| H6 | facts | Die neuen Anfahrtsangaben könnten auch die ausgelassene Anreise-Spalte des Trainer's Gym auf `/personal-training-scs` füllen (Öffis, Fahrrad, Parken, Eingang), falls gewünscht. | open (Entscheidung) |

### `/personal-training-kosten-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/krafttraining-fuer-frauen-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/rueckenschmerzen-training-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/personal-training-einsteiger-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| E1 | copy | Typische erste Einheit (derselbe 2-Satz-Text wie auf der Startseite, H1) auch hier einbauen. Stelle von Claude gewählt, weil nicht genannt: Schritt „Erster Termin“ im Abschnitt „Wie läuft der Einstieg ab?“, hinter den bestehenden Sätzen. Hinweis: Der Text spricht in der Ich-Form („zeigst mir“), die Seite sonst über „Gloria Jeschko“ und „wir“. `dateModified` und Sitemap-lastmod auf 2026-12-01. | done 2026-12-01 (Stelle bestätigen oder verschieben) |
| E2 | copy | Satz „Wenn du länger nicht aktiv warst, Vorerkrankungen hast oder regelmäßig Medikamente nimmst, sprich vor dem Start kurz mit deiner Ärztin oder deinem Arzt.“ auf der Seite Personal Training für Anfänger (= `/personal-training-einsteiger-wien`) entfernen (ganze Box unter dem Seitenanfang). Derselbe Satz steht noch auf `/ratgeber/krafttraining-anfaenger` und `/ratgeber/krafttraining-frauen`; nicht angefasst, weil nur diese Seite genannt wurde. | done 2026-12-01 |
| E3 | copy | Box „Bevor du startest: Wenn du länger nicht aktiv warst, Vorerkrankungen hast (z. B. Herz-Kreislauf, Bluthochdruck, Diabetes) oder regelmäßig Medikamente nimmst, sprich vor dem Start mit deiner Ärztin oder deinem Arzt. Brich das Training ab … Brustschmerzen, Atemnot, Herzrasen, Schwindel oder neue, stechende Schmerzen spürst. Im Notfall: 144.“ entfernen. Entfernt auf `/personal-training-einsteiger-wien` (Wortlaut stimmt exakt mit Florians Text überein). Ähnliche Boxen mit leicht anderem Wortlaut (u. a. „künstliches Gelenk“) stehen noch auf `/krafttraining-wechseljahre-osteoporose-wien`, `/ratgeber/osteoporose-uebungen` und, kürzer, `/ratgeber/krafttraining-anfaenger`; nicht angefasst, weil nur diese Seite gemeint war. Hinweis: Die Einsteiger-Seite hat damit keinen Hinweis auf Vorerkrankungen oder Warnzeichen mehr (der allgemeine Hinweis steht jetzt nur auf der Rücken-Seite). Die Seite ist für Menschen ohne Vorerfahrung gedacht, Legal-Review hatte diese Box als Pflicht geführt (D5). | done 2026-12-01 (Hinweis beachten) |

### `/personal-training-scs`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/krafttraining-50plus-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/krafttraining-wechseljahre-osteoporose-wien`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber` (hub)
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber/uebungen-unterer-ruecken`
| # | Type | Feedback | Status |
|---|---|---|---|
| U1 | copy | Abschnitt „Wie oft solltest du die Übungen für den unteren Rücken machen?“: ergänzen, dass Training in Begleitung den Einstieg erleichtern kann und Fehler vermieden werden können. Eingebaut als letzter Satz des ersten Absatzes: „Training in Begleitung kann den Einstieg erleichtern, und Fehler lassen sich so leichter vermeiden.“ Ohne Link auf das Rückentraining; bei Bedarf ergänzen. | done 2026-12-01 |

### `/ratgeber/nackenverspannung-uebungen`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber/krafttraining-frauen`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber/osteoporose-uebungen`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber/krafttraining-anfaenger`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

### `/ratgeber/haltung-verbessern-buerojob`
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

## Feedback: Impressum, Datenschutz, 404
| # | Type | Feedback | Status |
|---|---|---|---|
| | | | |

## Questions back to Gloria / Florian
| # | Question | Answer |
|---|---|---|
| | | |
