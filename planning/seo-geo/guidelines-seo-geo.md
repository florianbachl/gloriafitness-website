# SEO/GEO Guidelines: gloriafitness.at

Owner: SEO/GEO expert · Version: v1.1 · 2026-11-28 · Status: binding for copy and dev, unless `decisions.md` or `guidelines-legal.md` says otherwise
Inputs: `BRIEF.md` (incl. updated §2), `decisions.md` D1–D17, `guidelines-legal.md` v1 (**binding; legal has the veto, D5**), `timeline.md` (keyword map §2), `specs/_ia.md`, `report-full-dump.txt` (all 8 sheets), live site `gloriafitness/public/*`, and a live check with curl on 2026-11-28.

> **Precedence:** where this file and `guidelines-legal.md` differ, legal wins. This includes claim wording (legal §1.2 traffic light), the notes A–I and where they go (legal §2), and the red questions (legal §3). In v1.1 every known conflict has been resolved in legal's favour. If you find one I missed, follow legal and flag it to me.

How to use this file:
- **Copywriter:** §0, §1 (your page), §2, §5. Before you hand in, self-check against §6.
- **Developer:** §3, §4, §5.4.
- **SEO reviewer (me):** §6 and the review template.

Language in this file: English. Copy examples: German (de-AT, du).

---

## 0. Ground rules and the canonical fact sheet

### 0.1 Five decisions you must know first
1. **Canonical host = `https://gloriafitness.at` (apex, no www).** Live check: `https://www.gloriafitness.at/` returns a 301 to `https://gloriafitness.at/`, yet every canonical, `og:url`, sitemap entry, `robots.txt` Sitemap line, llms.txt link and schema `@id` points to `www`. Canonicals that point at a redirecting URL send Google conflicting signals. The apex is what is actually served, so all references move to the apex. (Flipping Firebase to serve www would also work. Pick one, but apex needs no hosting change.) **This overrides the www URLs in `timeline.md` §5.1 (GBP links) and in the current files.**
2. **The homepage owns „personal trainer(in) wien“** (D7). There is no `/personal-training-wien`.
3. **`/personal-training-scs` is built** (D8): it is a service location at FITINN Westfield SCS. It gets **no** second LocalBusiness and **no** second GBP. **Publishing is gated on written FITINN permission (D17).** Until then the page is not deployed, and every link, sitemap entry and llms.txt line pointing to it stays off. Elsewhere SCS is mentioned as plain text with the FITINN cost note.
4. **One primary keyword per URL.** The keyword map is `timeline.md` §2.2. I agree with it, with the additions in §1.0. Dropped keywords (D12, timeline §2.3) are never targeted in a Title, H1 or H2.
5. **Legal has a veto on health wording** (D5). Where my SEO advice and the legal guidelines conflict, legal wins. Flag the conflict; don't work around it.

### 0.2 Canonical fact sheet (exact strings, every page, every format)
AI engines cross-check facts across pages. One wrong price or one spelling variant lowers trust. Copy the right-hand column exactly.

| Fact | Write exactly | Never write |
|---|---|---|
| Brand | **Gloria Fitness** | GloriaFitness, Gloria-Fitness, gloriafitness |
| Person | **Gloria Jeschko** (first mention per page: „Gloria Jeschko, Sportwissenschafterin (MSc)“) | Gloria J., Frau Jeschko, Sportwissenschaftlerin (DE spelling), Mag., any degree the owner hasn't confirmed |
| Credentials (legal §4) | „Sportwissenschafterin (MSc), [PLACEHOLDER: Universität, Abschlussjahr]“ · „Diplomierte Fitness- und Personaltrainerin ([PLACEHOLDER: voller Name der Akademie], 2017)“, short form „Dipl. Fitness- und Personaltrainerin (PFA, 2017)“ · „selbstständig seit 2019“ · „Erfahrung: Therme Wien Fitness (2022–2023)“ · „Praxiserfahrung aus Praktika in Rehabilitationszentren“ · „Schwerpunkte im Studium: Gesundheitsförderung und Prävention“. „Im Studium habe ich mich außerdem mit Rehabilitation beschäftigt.“ is allowed **only** in the Über-mich credentials block. | „medizinische Trainingstherapie“ anywhere (D13), „Rehabilitation“ in titles/meta/schema/intros/service copy, „Dipl. Personal Trainerin seit 2017“, „Reha-Hintergrund“, Trainingstherapeutin, Physiotherapeutin, Osteoporose-Spezialistin/Expertin, „medizinisches Training“, „staatlich geprüft“, any other certificate |
| Scope sentence (legal §4, for llms.txt + Über mich) | „Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.“ | – |
| Studio | **Trainer's Gym** (straight apostrophe, as on the live site; `[VERIFY]` how the gym spells itself) | Trainers Gym, Trainer’s Gym (curly), Trainer´s Gym |
| Address | **Margaretenstraße 87, 1050 Wien** | Margaretenstr. 87, Margaretenstrasse, Wien 5, 1050 Vienna |
| District | „Wien-Margareten“, „im 5. Bezirk“, „1050 Wien“ | invented landmarks, „Zentrum“ |
| Hours (owner-approved) | „Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00.“ | „Ich bin täglich 6–22 Uhr für dich da“, „24/7“, „jederzeit“ |
| 1:1 single session | „1:1 Einzeltermin: 95 € pro 60 Minuten“ | 95,- €, EUR 95, € 95, „ab 95 €“ for the single session |
| 10er-Block | „1:1 10er-Block: 850 € (10 × 60 Minuten, 85 € pro Termin), inklusive Trainingsplan in der App“ | „Rabatt“, „spare 100 €“ (allowed only if legal OKs it) |
| Semi-Private | „Semi-Private-Training (Kleingruppe für Frauen): in Planung, Preis auf Anfrage“ | start dates, prices, group sizes |
| Free intro call | „Kennenlerngespräch: kostenlos, ca. 15 Minuten, telefonisch“ | „Probetraining“, „gratis Einheit“ |
| VAT (D9, legal §5.1) | Full note, once per price block, in the same visual block as the prices: **„Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“** Short form (in FAQ/JSON-LD price answers and meta descriptions; the full note must also be on the page): „Endpreise, keine USt (Kleinunternehmerin)“. | „inkl. MwSt.“, „zzgl. USt.“, a note only in the footer |
| Monthly cost example (legal §5.3) | Show the formula and say it's a calculation: „Rechenbeispiel, kein Abo: 1 × pro Woche ≈ 4 Termine im Monat × 85 € (10er-Block) = 340 € bzw. × 95 € (Einzeltermine) = 380 €. 2 × pro Woche ≈ 8 Termine = 680 € bzw. 760 €. Der 10er-Block wird mit 850 € bezahlt.“ | „ab 340 €/Monat“ as a headline; other figures (the timeline's ≈ 370 € is superseded by the legal formula) |
| „ab“ price | „ab 85 € pro Termin im 10er-Block“ (always say how to get it) | „ab 95 €“, a bare „ab 85 €“ |
| Typical progress (legal §1.2 + note I) | „Viele merken nach einigen Wochen regelmäßigen Trainings, dass Alltagsbewegungen leichter fallen. Sichtbare Veränderungen brauchen meist länger, oft einige Monate. Wie schnell es geht, ist individuell.“ + note I | „3–4 Wochen“, „8–12 Wochen“, „die meisten“, „garantiert“, „in 4 Wochen 5 kg“ |
| First appointment | „Eingangsgespräch“ / „Trainings-Check: Ziele, Vorerfahrung, Beschwerden“ | „Anamnese“ |
| Training frequency | „2–3 Krafteinheiten pro Woche“ (source: WHO 2020 / Österreichische Bewegungsempfehlungen) | „täglich“, unsourced numbers |
| Phone | Display: **+43 680 2188909** · link: `tel:+436802188909` | 0680…, +43 (0) 680… |
| Mail | **getfit@gloriafitness.at** | – |
| Website | **https://gloriafitness.at** | www. variants in copy or schema |
| SCS (D8, legal §5a) | „FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf“ · „Badner Bahn, Haltestelle Vösendorf SCS“ · cost note (full, next to every SCS price): **„Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet.“** · short form wherever SCS is mentioned elsewhere: „… auch im FITINN in der Westfield Shopping City Süd (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten)“ · days: „Termine in der SCS vereinbaren wir individuell.“ · independence statement (SCS page): „Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Personal Training ist mein eigenes Angebot und kein Angebot von FITINN.“ | „Gloria Fitness SCS“ as its own studio, FITINN partnership/affiliation claims, FITINN logos, FITINN prices or opening hours, fixed SCS days, the 06:00–22:00 hours applied to SCS, „fitinn personal training“ as a keyword |
| Public transport 1050 | `[VERIFY: U4 Pilgramgasse / Kettenbrückengasse, Buslinien]` until the coordinator confirms | the lines stated as fact |

**Open fact conflict (go-live blocking, legal §4 / audit #5, #6):** the live Impressum says „Inhaberin: Gloria Jeschko, **B.Sc.**“ and „2333 Leopold**sorf**“ (typo: Leopold**s**dorf). BRIEF §2 says MSc. Legal blocks the MSc until the owner confirms the degree is completed. After that, every page uses the same form (Impressum: „Gloria Jeschko, BSc MSc“ if both are true). A BSc/MSc mismatch undermines E-E-A-T, and AI engines will surface it. The Impressum address (company seat in Leopoldsdorf) may legally differ from the training location. Only the training location goes into schema, GBP and directories.

### 0.3 The entity anchor sentence (mandatory on every indexable page)
Each page contains one sentence, early (hero, lead or „Auf einen Blick“), that names who, what and where in plain words. AI answers quote this kind of sentence. You may vary the wording, but every fact must stay identical. Template:

> „Gloria Fitness ist das Personal Training von Gloria Jeschko, Sportwissenschafterin (MSc), im Trainer's Gym in der Margaretenstraße 87, 1050 Wien.“

Ratgeber variant (author line + first paragraph): „Von Gloria Jeschko, Sportwissenschafterin (MSc) und Personal Trainerin in Wien.“

---

## 1. Per-page SEO spec

### 1.0 Keyword-to-URL alignment with `timeline.md` §2.2
**I adopt the timeline map and its cannibalization rules (§2.1) as binding.** Agreements worth stating:
- `unterer rücken training` (390) goes to the Ratgeber, not the Rücken landing page (the report had it on the landing page).
- `oberer rücken übungen` goes to Haltung.
- `fitnessstudio für ältere frauen wien` goes to 50plus.
- all *frauen ab 40/50* queries go to Wechseljahre.
- `krafttraining für frauen` (880) goes to the Ratgeber. The landing page owns „+ wien“ and „personal trainer wien frauen“. The report contradicts itself here: the Content-Plan sheet gives the landing page this head term, the Keywords sheet gives it to the Ratgeber. The SERP is informational (dm.at, fitnessfirst, AI Overview), so the Ratgeber wins.

**Additions and disagreements (flagged; coordinator decides):**

| # | Topic | Timeline / report says | I say | Why |
|---|---|---|---|---|
| A1 | Host for all URLs | www everywhere (timeline GBP links, live files) | apex `https://gloriafitness.at` | www returns a 301 to the apex (verified live). Canonicals must not point at redirects. |
| A2 | Report's „Sammelartikel Krafttraining-FAQ“ (29 kw, not in inventory) | – | Fold the questions into `/ratgeber/krafttraining-anfaenger` (wie oft / wie lange / Wiederholungen / Pausen / was ist Krafttraining) | No orphan intent; the timeline already maps „wie oft krafttraining“ there. |
| A3 | `/ratgeber/training-nach-bandscheibenvorfall` secondaries „bandscheibenvorfall welche übungen“ (1.000), „hws übungen bandscheibenvorfall“ (320), „…lws“ (390) | Secondary keywords | Body text only. **No H2/H3 per segment (LWS/HWS, L4/L5, C6/C7) and no segment-specific exercise lists.** One general paragraph saying that HWS and LWS need different exercise choices, which only Ärzt:in and physio can define. | Segment-specific prescriptions = diagnosis/therapy territory. Most of that volume is acute-phase intent. |
| A4 | PAA „Wie finde ich einen Personal Trainer in Wien?“ | Timeline M5: own article `/ratgeber/personal-trainer-finden-wien` | Answer it now on the homepage (FAQ + short checklist). If the M5 article ships later, frame it around the checklist intent („Checkliste“, „Fragen ans Erstgespräch“), never „personal trainer wien“ in its Title or H1. | A M5 article titled with the head term would cannibalize `/`. |
| A5 | „Was ist ein Bandscheibenvorfall?“ (320) | Excluded (diagnosis intent) | 1–2 neutral, sourced sentences **inside** the intro (not an H2 target) + link to gesundheit.gv.at + „Diagnose und Behandlung gehören zu Ärzt:in und Physiotherapie.“ **Legal agrees (legal §3.3: YELLOW).** | A training article without a one-line definition reads as incomplete to AI engines. The definition is not diagnosis. |
| A6 | „halswirbelsäule übungen“ (1.000) as a Nacken secondary | Test as secondary | Agree. Use „Halswirbelsäule (HWS)“ as a term in body and alt text only, not in the Title. | Keeps the Title on the primary. |
| A7 | Title gender form | – | In `<title>` and meta description only, the **search form** („Anfänger“, „Senioren“, „Personal Trainer“) is allowed once. H1 and body follow the site's `:innen` style. Legal/coordinator to confirm. | Exact match matters in titles. „Senior:innen“ splits the token. |
| A8 | Report's lead magnet „Trainingsplan-PDF per E-Mail“ | Report | Not now: an HTML table plan inside the article instead. | Needs a new e-mail tool or third party (BRIEF §5). An HTML table is also more quotable. |
| A9 | Report answer ideas „Beispiele/Erfahrungen“ (60+), „Superprof-Ø 51 €/h“, „Studios 80–120 €“ | Report | No client examples unless Gloria provides real, anonymised ones from the interview. Superprof only in legal's approved form (legal §5.2: name, link, „Stand“ date, „Angaben der Inserent:innen, nicht überprüft“, screenshot kept). **„Studios 80–120 €“ is dropped** unless documented with ≥ 3 saved price lists (legal: blocking). | BRIEF §2: never invent; UWG § 2a. |
| A10 | Monthly cost example | Timeline: ≈ 4,3 × 85 € ≈ 370 € | Legal's formula: 4 × 85 € = 340 € / 4 × 95 € = 380 €, labelled „Rechenbeispiel, kein Abo“ | Legal veto (§5.3). A transparent formula is also more quotable. |
| A11 | Rücken landing secondary „medizinisches krafttraining“ / Krankenkasse | Report: target; timeline/D12: drop | Dropped as a keyword. On the Kosten page only legal's FAQ wording is allowed (legal §3.1): „Nein. Ich biete Personal Training an, keine medizinische Trainingstherapie. Die Kosten übernimmt die Krankenkasse in der Regel nicht.“ | Honest answer to a real question, no targeting |

Pages, primary owner, and what each page must **not** target:

| URL | Primary (Title + H1) | Must not target in Title/H1/H2 |
|---|---|---|
| `/` | personal trainerin wien / personal trainer wien | kosten, frauen, rücken, wechseljahre, 50+, anfänger as H2 keywords |
| `/personal-training-kosten-wien` | personal trainer kosten (wien) | – |
| `/krafttraining-fuer-frauen-wien` | krafttraining für frauen wien + personal trainer wien frauen | „krafttraining für frauen“ without Wien in H2s; wie oft / trainingsplan |
| `/rueckenschmerzen-training-wien` | rückentraining wien / training bei rückenschmerzen wien | übungen unterer rücken, nackenverspannung übungen, bandscheibe |
| `/personal-training-einsteiger-wien` | personal training für anfänger wien | krafttraining anfänger (Ratgeber), trainingsplan |
| `/krafttraining-wechseljahre-osteoporose-wien` | krafttraining osteoporose (+ wechseljahre, wien) | osteoporose übungen (Ratgeber), senioren |
| `/krafttraining-50plus-wien` | krafttraining für senioren wien / krafttraining ab 50 | frauen ab 50, wechseljahre, osteoporose |
| `/personal-training-scs` | personal training scs vösendorf / personal trainer mödling | personal trainer wien |
| `/ratgeber` | – (hub) | – |
| `/ratgeber/*` | see each article | „wien“, „personal trainer“, „kosten“ in Title/H1 |

### 1.1 Page specs
Notes for all specs:
- **Word count** = body copy without nav, footer, booking box and FAQ markup. It is a range, not a quota: completeness beats length.
- **PAA to answer** = question-style H2/H3 with an answer-first paragraph (§2.1). „FAQ“ = in the page's FAQ block (and FAQPage JSON-LD). Questions marked ✗ must not be answered on this page.
- Every question has **one** owner page (§1.2 registry). Other pages link to it instead of answering it.
- Titles and metas below are length-checked (title ≤ 60, meta ≤ 155 characters). The copywriter may improve them within the limits and must keep the primary keyword at the front.

---

#### `/` Startseite (revise) · Wave 1
- **Title (60):** `Personal Trainerin Wien 1050: Krafttraining | Gloria Fitness`
- **Meta (145):** `Personal Training in Wien 1050 mit Sportwissenschafterin Gloria Jeschko. Einzeltermin 95 €, 10er-Block 850 € (Endpreise). Kennenlernen kostenlos.`
- **H1 (keep current):** „Personal Trainerin in Wien 1050: Krafttraining mit Plan“
- **Primary:** personal trainerin wien / personal trainer wien (390/1.000)
- **Secondary:** personal training wien (390), fitnesstrainerin wien (1.300), personal fitness trainer/coach wien, fitness coach wien, fitnesstrainer wien, krafttraining wien, personal training in der nähe, 1050, Margareten
- **Top of page (legal §2.3):** hero/lead with the entity anchor sentence → note A is not required on the homepage, but the Rücken FAQ answer carries its qualifier (snippet-proof). Price cards: „Alle Preise inklusive Betreuung. Im 10er-Block ist ein Trainingsplan in der App enthalten.“ + the full Kleinunternehmerin note directly below (legal audit #20, #4). Hero trust list: „Dipl. Fitness- und Personaltrainerin (2017)“, not „seit 2017“.
- **H2 plan (suggested):** Angebote & Preise (cards, then link „alle Preise und Rechenbeispiele“ → Kosten) · Training für deine Situation (6 topic tiles, no niche keywords in the H2) · Über mich (E-E-A-T block) · So starten wir · **Trainingsort: Trainer's Gym in Wien-Margareten** (NAP + Anfahrt, §5) + SCS sentence with the FITINN short-form cost note (link to the SCS page only once it is live, D17) · Ratgeber teaser · Häufige Fragen
- **PAA to answer:**
  - „Wie finde ich einen Personal Trainer in Wien?“ (H2 or FAQ: 5-point checklist, ending with the free intro call; A4)
  - „Wie sinnvoll ist ein Personal Trainer?“ (FAQ)
- **FAQ (6):**
  - Wie finde ich einen guten Personal Trainer in Wien?
  - Lohnt sich ein Personal Trainer?
  - Für wen ist das Training geeignet?
  - Wo findet das Training statt? (Margareten + SCS with the FITINN short form, legal audit #35)
  - Was passiert beim ersten Termin? („Eingangsgespräch“, not „Anamnese“)
  - Wann sehe ich erste Ergebnisse? (legal wording + note I, §0.2)
  - „Für wen …?“ answer: add „in angepasster Form“ (legal audit #19)
  - **Remove** the current duplicates: „Muss ich Erfahrung…?“ (owner: Einsteiger), „Hilft Krafttraining bei Rückenschmerzen?“ (owner: Rücken), „Wie oft pro Woche…?“ (owner: Ratgeber Anfänger). „Was kostet…“ becomes a one-line pointer: keep it only if the answer links to the Kosten page, with the brand-specific wording „bei Gloria Fitness“.
- **Required entities/terms:** Gloria Jeschko, Sportwissenschafterin (MSc), Dipl. Fitness- und Personaltrainerin (PFA), Trainer's Gym, Margaretenstraße 87, 1050 Wien, Margareten, 5. Bezirk, Wieden (1040) / Mariahilf (1060) / Meidling (1120) (once, in Anfahrt), SCS/Vösendorf (once), 1:1, 10er-Block, Trainingsplan in der App, Kennenlerngespräch, Kleinunternehmerin note
- **Word count:** 1.200–1.600
- **Schema:** global graph (§3.2) + WebSite + WebPage + OfferCatalog + FAQPage

#### `/personal-training-kosten-wien` (new) · Wave 1
- **Title (56):** `Personal Trainer Kosten in Wien: Preise | Gloria Fitness`
- **Meta (155):** `Was kostet Personal Training in Wien? Preise, Pakete, Rechenbeispiele: 95 € pro Einheit, 85 € im 10er-Block, Endpreise ohne USt. Worauf du achten solltest.`
- **H1:** „Was kostet ein Personal Trainer in Wien? Preise und Rechenbeispiele“
- **Primary:** personal trainer kosten wien (40) + personal trainer kosten (110)
- **Secondary:** was kostet ein personal trainer (40), personal training wien preise, personal trainer preise, personal trainer kosten pro monat, personal trainer kosten pro stunde, personal training kosten
- **PAA to answer (H2 each, answer-first):**
  - Was kostet ein Personal Trainer in Wien? (own prices + optionally the Superprof sentence in legal's approved form, §5.2; no studio range)
  - Wie viel kostet im Durchschnitt ein Personal Trainer? (factors: Qualifikation, Ort, Paket, Dauer)
  - Was kostet ein Personal Trainer monatlich? (legal formula table, labelled „Rechenbeispiel, kein Abo“)
  - Was ist im Preis enthalten? (Eingangsgespräch beim ersten Termin, Betreuung; Trainingsplan in der App **only** in the 10er-Block; Fortschrittsbesprechung)
  - Einzeltermin oder 10er-Block: was lohnt sich?
- **FAQ (5):**
  - Ist das Kennenlerngespräch wirklich kostenlos?
  - Ist das medizinisches Training? Zahlt die Krankenkasse? (legal's exact wording, A11; not a keyword target)
  - Warum kostet Personal Training mehr als ein Fitnessstudio-Abo? (neutral, no numbers, no disparagement; legal checks the § 2a UWG wording)
  - Was kostet das Training bei der SCS? (same Gloria prices + the full FITINN cost note; no FITINN prices, link „Aktuelle Preise findest du direkt bei FITINN.“)
  - Wie lange ist der 10er-Block gültig, und was gilt bei Absagen? (`[PLACEHOLDER: Konditionen 10er-Block]`, go-live blocking O, legal §5.3)
- **Must have:**
  - **comparison table 1:** Einzeltermin vs 10er-Block vs Semi-Private (Preis, Preis pro Termin, inkl. App-Plan, für wen).
  - **comparison table 2:** monthly cost at 1×/2× per week (canonical figures).
  - **optional table 3:** Personal Training vs Fitnessstudio-Abo vs Gruppenkurs (qualitative columns only: Betreuung, Plan, Flexibilität; **no prices**; legal check).
  - The full Kleinunternehmerin note directly under table 1; short form in every price FAQ answer.
  - CTA after table 1 and at the end.
- **Excluded ✗:** tax deductibility, „Was verdient ein Fitnesstrainer in Österreich?“, „Wie wird man Fitnesstrainer?“ (wrong audience).
- **Entities/terms:** Endpreis, Kleinunternehmerin, Umsatzsteuer, pro Einheit/pro Stunde, 60 Minuten, Trainingsplan, App, Eingangsgespräch, Qualifikation (MSc), Wien, Margareten, SCS (+ FITINN note)
- **Banned here (legal §5.2):** „günstig“, „fair“, „bestes Preis-Leistungs-Verhältnis“, naming competitors, „ab 340 €/Monat“ headlines
- **Word count:** 1.200–1.600
- **Schema:** global + WebPage + OfferCatalog with UnitPriceSpecification (§3.5) + FAQPage + BreadcrumbList

#### `/krafttraining-fuer-frauen-wien` (revise) · Wave 1
- **Title (54):** `Krafttraining für Frauen in Wien 1050 | Gloria Fitness`
- **Meta (147):** `Krafttraining für Frauen in Wien 1050: 1:1 mit Sportwissenschafterin Gloria Jeschko, Frauen-Kleingruppe in Planung. Kostenloses Kennenlerngespräch.`
- **H1:** „Personal Trainerin für Frauen in Wien: Krafttraining ohne Druck“ (the Title carries the „krafttraining für frauen wien“ primary, the H1 carries „personal trainer wien frauen“)
- **Primary:** krafttraining für frauen wien (90) + personal trainer wien frauen (140)
- **Secondary:** frauen fitness wien (210), personal trainer frau/frauen, personal training frauen wien, fitness nur für frauen wien, damen fitness wien, kleingruppe frauen wien
- **PAA/H2 to answer:**
  - „Warum mit einer Trainerin trainieren?“ (women-for-women angle, reddit demand; no claims about other trainers)
  - „Personal Training oder Frauen-Kleingruppe?“ (comparison table)
  - „Was lernst du im Training?“ (Grundübungen)
  - „Krafttraining in jeder Lebensphase“ (short, links to Wechseljahre and 50plus)
- **FAQ (4–5):**
  - Werde ich durch Krafttraining zu muskulös? (objection handling stays here; no „straffen“/„Problemzonen“)
  - Gibt es eine Frauengruppe? (waitlist)
  - Ist das Trainer's Gym ein reines Frauen-Fitnessstudio? (**honest: no**, `[VERIFY]` atmosphere/times. This absorbs „frauen fitnessstudio“ intent without a false claim.)
  - Kann ich auch als komplette Anfängerin starten? (→ link Einsteiger)
  - **Moved out:** „Wie oft sollten Frauen Krafttraining machen?“ and „Lohnt sich Krafttraining für Frauen?“ (owner: Ratgeber Frauen; link with anchor „wie oft Frauen Krafttraining machen sollten“)
- **Notes (legal):** A when bones are discussed; bone/posture claims only as „kann helfen … / kann beitragen“ (legal audit #24, #25); „in angepasster Form“ with „jedes Alter“; keep „Einzelcoaching steht allen offen“. Out of scope: pregnancy, Rückbildung, Beckenboden, cycle promises.
- **Entities/terms:** Trainerin, Frauen, Kraft, Knochen(gesundheit), Haltung, Selbstvertrauen, Kniebeuge, Kreuzheben, Drücken, Ziehen, progressive Steigerung, Semi-Private, Warteliste, Trainer's Gym, Margareten, 1050
- **Word count:** 1.000–1.400
- **Schema:** global + WebPage + Service (audience female) + FAQPage + BreadcrumbList

#### `/rueckenschmerzen-training-wien` (revise) · Wave 1 (Ratgeber links switched on in Wave 2)
- **Title (56):** `Rückentraining Wien bei Rückenschmerzen | Gloria Fitness`
- **Meta (150):** `Rückentraining in Wien 1050: Krafttraining bei Rücken-, Kreuz- und Nackenbeschwerden mit Sportwissenschafterin Gloria Jeschko. Kennenlernen kostenlos.`
- **H1 (keep current):** „Training bei Rückenschmerzen in Wien: Kraft statt Schonhaltung“
- **Primary:** rückentraining wien (40) / training bei rückenschmerzen wien
- **Secondary:** krafttraining bei rückenschmerzen, krafttraining rücken, rückentraining fitnessstudio, rücken training gym, rückenschmerzen wien, kreuzschmerzen training, personal trainer rücken wien
- **PAA/H2 to answer:**
  - „Hilft Krafttraining bei Rückenschmerzen?“ (**the first H2**, directly after notes A + C; legal audit #10 wording: „kann ergänzend helfen … kann die Wirbelsäule im Alltag unterstützen“ + source)
  - „Kann ich mit Kreuzschmerzen trainieren?“ (legal audit #9 wording)
  - „Wann merke ich erste Veränderungen?“ (replaces „Wie lange dauert es, bis der Rücken besser wird?“, legal audit #13; §0.2 wording + note I)
  - „Personal Training oder Physiotherapie: was ist der Unterschied?“ (not in the report, but a genuine pre-sales question and a legal-friendly scope statement; keep it short)
- **FAQ (4):**
  - Brauche ich eine ärztliche Zuweisung? (write „Zuweisung (Überweisung)“ once; AT + DE term; legal audit #12 wording: with a diagnosis, the doctor's OK is required)
  - Ich hatte einen Bandscheibenvorfall: kann ich trainieren? (→ link BS article)
  - Kann ich mit Kreuzschmerzen trainieren? (if not used as an H2)
  - Wie oft sollte ich trainieren?
- **Must have:** note A directly after the lead, then **box C (red flags: back, legal §2.2, verbatim)** in its own section in the upper half; the Nacken section also gets box D. Both come **before** any link to Ratgeber articles (IA §6.4 rule 4). The „Mein Hintergrund“ text must be replaced with legal audit #3 (no „Rehabilitation“/„medizinische Trainingstherapie“).
- **Banned here:** „medizinisches Krafttraining“, „Training nach Beschwerden“, „Reha“, specific diagnoses beyond one redirect sentence (legal §3.1).
- **Excluded ✗:** Schmerzmittel, Matratze, diagnosis questions.
- **Entities/terms:** unspezifischer Rückenschmerz/Kreuzschmerz, Rumpf, Gesäß, Hüftmobilität, oberer Rücken, Wirbelsäule, Belastbarkeit, Schonhaltung, Bürojob, Nacken, ärztliche Abklärung, Physiotherapie (as a boundary), Leitlinie (with source), Trainer's Gym, 1050
- **Word count:** 1.000–1.400
- **Schema:** global + WebPage + Service + FAQPage + BreadcrumbList

#### `/personal-training-einsteiger-wien` (revise) · Wave 1
- **Title (60):** `Personal Training für Anfänger in Wien 1050 | Gloria Fitness`
- **Meta (155):** `Personal Training für Anfänger:innen und Wiedereinstieg in Wien 1050: ohne Vorerfahrung, ohne Druck, mit Plan. Kostenloses Kennenlernen mit Gloria Jeschko.`
- **H1:** „Personal Training für Einsteiger:innen in Wien: einfach anfangen“
- **Primary:** personal training für anfänger wien (a conversion page; volume is small)
- **Secondary:** personal training anfänger, personal trainer für anfänger, fitnessstudio anfänger, wiedereinstieg krafttraining, krafttraining ohne vorerfahrung, Studio-Scheu
- **H2 to answer:**
  - „Muss ich fit sein, um mit Personal Training anzufangen?“
  - „Wie läuft der Einstieg ab?“ (3 steps, `<ol>`)
  - „Wiedereinstieg nach einer Pause“
  - „Was kostet der Einstieg?“ becomes a short paragraph + link to Kosten (timeline §2.1 rule 3; no „Kosten“ H2 here)
- **FAQ (4, existing, keep):**
  - Muss ich Vorerfahrung mit Krafttraining haben? (**owner of this question site-wide**)
  - Ich war noch nie im Fitnessstudio. Ist das ein Problem?
  - Was soll ich zum ersten Termin mitbringen?
  - Wie viele Termine brauche ich als Einsteiger:in?
- **Excluded ✗:** „krafttraining anfänger“, „trainingsplan anfänger fitnessstudio“ as H2 (owner: Ratgeber Anfänger; link to it with anchor „Krafttraining für Anfänger: dein erster Plan“)
- **Notes (legal §3.8):** short pre-start health sentence + note E in the FAQ; „Saubere Technik kann helfen, Überlastungen zu vermeiden“.
- **Entities/terms:** Anfänger:in, Einsteiger:in, Wiedereinstieg, Studio-Scheu, Grundübungen, Technik, Eingangsgespräch, Trainingsplan, App, Trainer's Gym, 1050
- **Word count:** 900–1.200
- **Schema:** global + WebPage + Service + FAQPage + BreadcrumbList

#### `/krafttraining-wechseljahre-osteoporose-wien` (new) · Wave 2 · YMYL high
- **Title (57):** `Krafttraining bei Osteoporose & Wechseljahren | Wien 1050` (no brand suffix: it doesn't fit; Google shows the site name anyway)
- **Meta (155):** `Krafttraining in den Wechseljahren und bei Osteoporose: 1:1 in Wien 1050 mit Sportwissenschafterin Gloria Jeschko. Behutsam aufgebaut, individuell dosiert.`
- **H1:** „Krafttraining in den Wechseljahren und bei Osteoporose: stark bleiben in Wien“
- **Primary:** krafttraining osteoporose (210, rising) + Wien
- **Secondary:** krafttraining wechseljahre, krafttraining für frauen ab 50 (110), krafttraining frau ab 50, krafttraining frauen ab 40, osteoporose training, welches krafttraining bei osteoporose, osteoporose turnen wien („Turnen“ is the AT word: use it once naturally), krafttraining für frauen in den wechseljahren
- **PAA/H2 to answer:**
  - „Was passiert in den Wechseljahren mit Muskeln und Knochen?“ (40–60 words, **source mandatory**: gesundheit.gv.at / DVO)
  - „Welches Krafttraining ist in den Wechseljahren sinnvoll?“ (PAA)
  - „Welches Krafttraining ist bei Osteoporose sinnvoll?“ (PAA; Kraft + Gleichgewicht + Alltagsbewegungen; source: DVO-Leitlinie / Royal Osteoporosis Society consensus)
  - „Ist Krafttraining bei Osteoporose sicher?“ (ärztliche Abklärung/Freigabe, individual dosage, what Gloria checks)
  - „Krafttraining für Frauen ab 50: warum jetzt?“
- **FAQ (4):**
  - Hat Krafttraining Einfluss auf die Hormone? (**legal §3.5 exact framing**: „Krafttraining ist keine Hormonbehandlung. Es kann aber zum Beispiel die Insulinempfindlichkeit verbessern und das Wohlbefinden steigern [Quelle]. Fragen zu Hormonen klärst du mit deiner Gynäkologin.“)
  - Brauche ich eine ärztliche Freigabe? (with a diagnosis: yes, note B; bring recommendations, not „Befunde“)
  - Kann ich mit 55 oder 60 noch anfangen? (→ 50plus)
  - Trainierst du nur Frauen? (1:1 open to all; this page is about women's transition)
  - „Wie oft Krafttraining ab 50?“ is owned by 50plus: link, don't answer.
- **Excluded ✗ (legal §3.4/3.5, D15):** hormones/HRT/hot flushes/sleep/mood/hair loss/periods, Calcium/Vitamin-D doses, Kollagen/Magnesium, „Osteoporose Spezialist/Zentrum Wien“ (D12). Allowed bridges (one sentence each, not an H2): when the Wechseljahre begin, with a gesundheit.gv.at link (legal §3.5), and note H („Zu … Nahrungsergänzung (z. B. Calcium oder Vitamin D) beraten dich Ärzt:in oder Apotheke.“).
- **Notes:** A + B directly after the lead, G in the hormones FAQ, E + the pre-start sentence before booking, I near any timeline. Never imply training replaces medication („ergänzend zur ärztlichen Behandlung“).
- **Entities/terms:** Wechseljahre, Menopause, Östrogen (only as context, sourced), Knochendichte, Osteoporose, Osteopenie (only if sourced), Muskelmasse, Gleichgewicht, Sturzprophylaxe, progressive Belastung, Grundübungen, ärztliche Freigabe, Gloria's study focus (Gesundheitsförderung, Prävention; never „Rehabilitation“ here), Trainer's Gym, 1050
- **Sources:** at least 2 (see §2.6), shown in a small „Quellen“ list at the end.
- **Word count:** 1.300–1.700
- **Schema:** global + WebPage (with `citation`) + Service (audience female, suggestedMinAge 40) + FAQPage + BreadcrumbList

#### `/krafttraining-50plus-wien` (new) · Wave 2
- **Title (59):** `Krafttraining ab 50 & für Senioren in Wien | Gloria Fitness`
- **Meta (148):** `Krafttraining ab 50 und 60 in Wien 1050: für mehr Kraft und Balance im Alltag. 1:1 mit Sportwissenschafterin Gloria Jeschko, auch ohne Vorerfahrung.`
- **H1:** „Krafttraining ab 50 in Wien: kräftig und sicher durch den Alltag“
- **Primary:** krafttraining für senioren wien (50) / krafttraining ab 50
- **Secondary:** fitnessstudio für senioren wien (90), fitnessstudio für ältere frauen wien (170), fitness für senioren wien, krafttraining senioren (110), krafttraining im alter, krafttraining ab 60, fitnesstrainer für senioren, personal training senioren
- **PAA/H2 to answer:**
  - „Wie oft Krafttraining ab 50?“ (**owner**; 2–3×/Woche, WHO source)
  - „Kann man mit 60 noch Muskeln aufbauen?“ (reframes the PAA „Kann man mit 60 noch einen straffen Körper bekommen?“; legal: „Muskelaufbau ist auch mit 60+ möglich“, sourced; no appearance promise, no client stories unless real)
  - „Welche Übungen ohne Geräte eignen sich für Senior:innen?“ (PAA: Aufstehen vom Sessel, Wandliegestütz, Brücke, Rudern mit Band; a small table)
  - „Für ältere Frauen: Training in ruhiger Atmosphäre“ (the 170-volume query; short; generic contrast only, never hinting at a specific studio, legal §1.2; link to Wechseljahre)
- **FAQ (4):**
  - Ist Krafttraining im Alter gefährlich?
  - Brauche ich eine ärztliche Freigabe?
  - Ich habe Arthrose / ein künstliches Gelenk: geht das? (careful, ärztliche Abklärung; legal check)
  - Muss ich Mitglied im Fitnessstudio sein? (`[VERIFY]` Trainer's Gym model)
- **Excluded ✗:** Wechseljahre/Osteoporose deep-dive (link to WOS), medical conditions in detail, „Anti-Aging“, „jünger werden“, „Demenz vorbeugen“ (legal §3.6).
- **Notes (legal §3.6):** A + the pre-start sentence (Vorerkrankungen/Medikamente → ärztlich abklären) in the upper part, E before booking. Sturz claims only as „kann dazu beitragen“ + WHO source. Never exclude anyone by age.
- **Entities/terms:** Senior:innen, ab 50/60/70, Muskelabbau (Sarkopenie: sourced, once), Kraft, Gleichgewicht, Sturzprävention, Alltagskraft (Einkaufen, Stiegen steigen: an AT word), Selbstständigkeit, Mobilität, ärztliche Freigabe, Trainer's Gym, 1050
- **Word count:** 1.000–1.400
- **Schema:** global + WebPage + Service (audience suggestedMinAge 50) + FAQPage + BreadcrumbList

#### `/personal-training-scs` (new, D8) · Wave 2
- **Status:** copy deck now; **go-live gated on written FITINN permission (D17, legal §5a.2)**.
- **Title (58):** `Personal Training bei der SCS (Vösendorf) | Gloria Fitness`
- **Meta (145):** `1:1 Personal Training bei der Shopping City Süd (Vösendorf): Krafttraining mit Sportwissenschafterin Gloria Jeschko, nah an Mödling und Wien-Süd.`
- **H1:** „Personal Training bei der SCS in Vösendorf: 1:1 im FITINN“ (FITINN once as the *location*, which legal §5a.1 allows; the slug stays brand-free)
- **Primary:** personal training scs / vösendorf (no measured volume) + **personal trainer mödling** (50, KD 13)
- **Secondary:** personal trainer niederösterreich (10), personal trainer vösendorf, personal trainer wien süd / liesing, krafttraining mödling. **Never** „fitinn personal training“/„fitinn trainer“ (brand-keyword hook, legal §5a.1).
- **H2/PAA to answer:**
  - „Wo genau findet das Training statt?“ (FITINN, Westfield Shopping City Süd, Level 1, 2334 Vösendorf; „Badner Bahn, Haltestelle Vösendorf SCS“; car/parking `[VERIFY]`)
  - „Brauche ich eine FITINN-Mitgliedschaft?“ (**yes**: membership or day pass, not included, billed directly by FITINN; full cost note; no FITINN prices, link „Aktuelle Preise findest du direkt bei FITINN.“)
  - „Wann trainieren wir bei der SCS?“ („Termine in der SCS vereinbaren wir individuell.“; no fixed days, no hours)
  - „Was kostet Personal Training bei der SCS?“ (Gloria's prices + „zzgl. eigener FITINN-Mitgliedschaft oder Tagespass“ on the same line + the full FITINN and Kleinunternehmerin notes in the same visual block + link to Kosten)
  - „Für wen ist der Standort praktisch?“ (Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf, Wien-Liesing (1230); one sentence, no list spam)
- **FAQ (3–4):** Brauche ich eine Mitgliedschaft? (repeat the cost note) · Gleiche Schwerpunkte wie in Margareten (Rücken, Frauen, Wechseljahre, 50+)? · Kann ich zwischen SCS und Margareten wechseln? · Wie buche ich?
- **Must:** unique content (≥ 60 % not shared with other pages); legal's **independence statement** near the first FITINN mention; optionally „Im FITINN gilt die Hausordnung von FITINN.“; notes A + E; no FITINN logos/photos/brand colours; no claims about FITINN facilities. No copied Margareten text.
- **Entities/terms:** FITINN, Westfield Shopping City Süd, SCS, Level 1, 2334 Vösendorf, Bezirk Mödling, Niederösterreich, Badner Bahn, Wien-Süd/Liesing, Gloria Jeschko, Sportwissenschafterin (MSc)
- **Word count:** 600–900
- **Schema:** global + WebPage + Service with `availableAtOrFrom` Place (§3.7) + FAQPage + BreadcrumbList. **No** second LocalBusiness, no openingHours for the FITINN.

#### `/ratgeber` (hub) · Wave 2
- **Title (49):** `Ratgeber: Krafttraining & Rücken | Gloria Fitness`
- **Meta (152):** `Ratgeber von Sportwissenschafterin Gloria Jeschko: Übungen für Rücken und Nacken, Krafttraining für Frauen und Anfänger:innen, Training bei Osteoporose.`
- **H1:** „Ratgeber: Training für Rücken, Kraft und Gesundheit“
- **Content:** an intro of 80–120 words (who writes, how: „sportwissenschaftlich fundiert, mit Quellen, regelmäßig aktualisiert“), then clusters (Rücken & Haltung · Krafttraining · Knochen & Wechseljahre), each with a 1–2-sentence intro, article cards (title, 1-line teaser, „Zuletzt aktualisiert“) and one link to the matching landing page.
- **Word count:** 300–500
- **Schema:** global + CollectionPage + ItemList + BreadcrumbList

#### `/ratgeber/uebungen-unterer-ruecken` · Wave 2 · YMYL medium
- **Title (55):** `Übungen unterer Rücken: 7 einfache Übungen für zu Hause` (the number must equal the real count)
- **Meta (148):** `Übungen für den unteren Rücken: 7 Kräftigungsübungen bei Verspannung und Kreuzschmerzen, erklärt von Sportwissenschafterin Gloria Jeschko. Mit Plan.`
- **H1:** „Übungen für den unteren Rücken: [N] Übungen, die dich stärker machen“
- **Primary:** übungen unterer rücken (2.400)
- **Secondary:** untere rückenschmerzen übungen (590), rücken übungen (590), unterer rücken training (390), rückenstrecker übungen (390), rückenschmerzen übungen (390), übung gegen rückenschmerzen (260), kreuzschmerzen übungen (170), turnübungen rückenschmerzen (AT)
- **PAA/H2 to answer:**
  - „Welche Übungen helfen bei Schmerzen im unteren Rücken?“ (lead answer + exercise list)
  - „Welche Übung hilft sofort bei Rückenschmerzen?“ (honest: no instant fix; general activity advice + red flags; never „sofort“ in the answer, legal §3.1)
  - „Was darf man bei Rückenschmerzen nicht machen?“ (Bettruhe/Schonung vermeiden; sourced)
  - „Was hilft bei Kreuzschmerzen?“ (merge „was tun/was hilft gegen“)
  - „Wann sind Rückenschmerzen gefährlich?“ (**answered only with box C, verbatim**, legal §3.1; upper half of the page, before the first exercise and before the landing link)
  - „Wie oft solltest du die Übungen machen?“ (weekly plan table)
- **Excluded ✗:** Schmerzmittel/Paracetamol, Matratze/Topper/Bett, Gastritis, Gallensteine, Periode, Feldenkrais/Liebscher & Bracht (brands)
- **Notes:** A after the „Kurz gesagt“ box, C in the upper half, **F directly before the first exercise** (legal §2.3).
- **Exercise block format (each):** name · Ziel (Muskelgruppe) · Ausführung (3–5 numbered steps) · häufige Fehler · leichter/schwerer · Sätze × Wiederholungen. Image or placeholder with alt text.
- **Entities/terms:** Lendenwirbelsäule (LWS), Rückenstrecker, Gesäßmuskulatur, Rumpf/Core, Hüftbeuger, Beckenkippung, Bird-Dog, Glute Bridge/Beckenheben, Seitstütz, Kreuzschmerzen, unspezifisch, Red Flags
- **Primary landing:** RUE (CTA `/rueckenschmerzen-training-wien#termin`, D11)
- **Word count:** 1.800–2.400
- **Schema:** global + WebPage + Article (with citation, about) + FAQPage (if FAQ block) + BreadcrumbList

#### `/ratgeber/nackenverspannung-uebungen` · Wave 2
- **Title (49):** `Nackenverspannung? Übungen für Nacken & Schultern` („lösen“ removed: „löst Verspannungen“ is YELLOW in legal §1.2, and titles may not carry yellow claims without a qualifier, legal §2.3 rule 7)
- **Meta (148):** `Nackenverspannung? Übungen für Nacken und Schultern, die dehnen und kräftigen, plus Tipps für den Bürojob. Von Sportwissenschafterin Gloria Jeschko.`
- **H1:** „Übungen bei Nackenverspannung: Nacken und Schultern kräftigen und mobilisieren“
- **Primary:** nackenverspannung übungen (320 + variants)
- **Secondary:** nacken schmerzen übungen (480), verspannter nacken übungen, nacken training (210), steifer nacken übungen (170), übungen schulter-nacken (110), übungen für den nacken (110), Halswirbelsäule (A6)
- **PAA/H2 to answer:**
  - „Was kann bei Nackenverspannungen helfen?“ (qualifier in the heading and the answer)
  - „Warum gehen meine Verspannungen nicht weg?“ (PAA; Sitzen, Bewegungsmangel, Kräftigung statt nur Massage)
  - „Dehnen oder kräftigen: was bringt mehr?“
  - „Welche Übungen eignen sich bei verspanntem Nacken?“ (list; legal: „Übungen, die viele als angenehm empfinden“, no „lösen“)
  - „Wie oft solltest du die Nackenübungen machen?“
  - „Wann solltest du zuerst zum Arzt?“ (**box D verbatim**, upper half, before the first exercise; + F before the first exercise)
- **Excluded ✗:** „Hexenschuss im Nacken“ (acute → doctor + box D; the report wrongly mapped it to the BS article), „nacken muskeln“ anatomy, Schmerzmittel, „Einrenken“, „HWS-Syndrom behandeln“, Schleudertrauma, headache/migraine claims, „Faszien lösen“ (legal §3.2)
- **Entities/terms:** Trapezmuskel, Schulterblatt, Brustwirbelsäule, HWS, Kinn-Retraktion (Chin Tuck), Rudern, Face Pull, Bildschirmarbeit, Pausen
- **Primary landing:** RUE
- **Word count:** 1.600–2.200
- **Schema:** as UR

#### `/ratgeber/haltung-verbessern-buerojob` · Wave 2
- **Title (54):** `Haltung verbessern im Bürojob: 6 Übungen für jeden Tag`
- **Meta (141):** `Haltung im Bürojob: 6 Übungen, die zu einer aufrechteren Haltung beitragen können, plus Tipps für Pausen am Schreibtisch. Von Gloria Jeschko.`
- **Legal note:** „Haltung verbessern“ in the Title/H1 is the reader's goal phrase (keyword), not a promise. If legal rejects it, fall back to `Aufrechte Haltung im Bürojob: 6 Übungen für jeden Tag`.
- **H1:** „Haltung verbessern im Bürojob: [N] Übungen für jeden Tag“
- **Primary:** übungen aufrechte haltung (70, KD 0)
- **Secondary:** oberer rücken übungen (320), gerade haltung übungen, bessere haltung übungen, haltung verbessern übungen, rückenschmerzen bürojob
- **H2 to answer:**
  - „Kann man eine schlechte Haltung korrigieren?“ (nuanced: there is no single „richtige“ Haltung; variety + Kraft)
  - „Welche Übungen können zu einer besseren Haltung beitragen?“
  - „Übungen für den oberen Rücken“ (the 320 query)
  - „Wie oft am Tag solltest du aufstehen?“ (sourced: Bewegungsempfehlungen on sitting)
  - „Was bringt ein Stehschreibtisch?“ (optional, neutral, no product links)
- **Notes:** A, C and F before the first exercise (legal §2.1).
- **Entities/terms:** Bildschirmarbeitsplatz, Sitzpausen, Brustwirbelsäule, Schulterblätter, Hüftbeuger, Rudern, Y-T-W-Übung, Mikropausen
- **Primary landing:** RUE
- **Word count:** 1.200–1.600

#### `/ratgeber/training-nach-bandscheibenvorfall` · Wave 2 (legal gate, D10) · YMYL highest
- **Title (59):** `Training nach Bandscheibenvorfall: nach ärztlicher Freigabe`
- **Meta (153):** `Training nach Bandscheibenvorfall: was du nach der ärztlichen Freigabe wissen solltest, wie ein behutsamer Aufbau aussieht und welche Warnzeichen zählen.`
- **H1 (legal §3.3):** „Training nach einem Bandscheibenvorfall: Was du nach der ärztlichen Freigabe wissen solltest“
- **Primary:** übungen nach bandscheibenvorfall / training nach bandscheibenvorfall
- **Secondary (body only, A3):** bandscheibenvorfall welche übungen, übungen für bandscheibenvorfall, krafttraining mit bandscheibenvorfall, bandscheibenvorfall übungen lws/hws
- **PAA/H2 to answer:**
  - „Darf ich nach einem Bandscheibenvorfall Krafttraining machen?“ (legal wording: „Das entscheidet deine Ärztin oder dein Arzt. Nach der akuten Phase ist Bewegung oft wieder möglich und sinnvoll [Quelle] …“ + B)
  - „Wie sieht ein behutsamer Aufbau nach der Freigabe aus?“ (**general principles only, D16**: „Viele Programme beginnen mit Rumpfstabilität und Alltagsbewegungen und steigern langsam. Was für dich passt, entscheiden Ärzt:in und Physiotherapie.“ **No step-by-step exercises, no exercise list**)
  - „Welche Geräte oder welcher Sport nach einem Bandscheibenvorfall?“ (merge the PAA variants; legal YELLOW: general „hängt von Lage, Phase und Beschwerden ab, bitte ärztlich klären“; **no good/bad list**)
  - „Wie läuft Training bei Gloria nach einem Bandscheibenvorfall ab?“ (process: Freigabe → Empfehlungen mitbringen → Abstimmung mit Physio, falls vorhanden → langsame Steigerung → Stopp-Regeln)
  - Warnzeichen = **box C verbatim**, placed before any substantive content
  - Short definition (A5) inside the intro, not as an H2.
- **Excluded ✗ (legal §3.3 RED, D15/D16):** „Wie fühlt sich ein Bandscheibenvorfall an?“, „Wie erkennen?“, Röntgen, „was passiert“, Schmerzmittel, OP/sequestriert, „heilbar?“, „schlimm?“, akuter BSV, Wärme, Matratze, Schlafen/Sitzen, segment-specific exercises (LWS/HWS/L5-S1/C6-C7, „übungen pdf“), „Rückfallprophylaxe“/„Reha“ framing. Allowed one-liner: „Das kann nur eine ärztliche Untersuchung klären.“
- **Must:** **boxes A + B + C before any substantive content**, plus an explicit statement that the acute phase is not the topic of this page (those readers belong with Ärzt:in/Physiotherapie). Every factual sentence is sourced. Gloria's internships appear as „Praxiserfahrung aus Praktika in Rehabilitationszentren“, not as a therapy claim. „Fachlich geprüft von …“ only if a real review happened.
- **Order exception:** A + B + C come **before** the „Kurz gesagt“ box on this page.
- **Entities/terms:** Bandscheibe, Bandscheibenvorfall (Diskusprolaps: once), akute Phase, ärztliche Freigabe, Physiotherapie, Rumpfstabilität, Alltagsbewegungen, Belastungssteigerung, Warnzeichen, Notruf 144, Gesundheitsnummer 1450
- **Primary landing:** RUE (anchor „begleitetes Training nach ärztlicher Freigabe“); secondary link to UR only **after** box C (legal §3.3)
- **Sources:** ≥ 3 (gesundheit.gv.at, NVL/NICE, + one exercise review)
- **Word count:** 1.600–2.000

#### `/ratgeber/krafttraining-frauen` · Wave 2
- **Title (48):** `Krafttraining für Frauen: Plan, Übungen & Mythen`
- **Meta (153):** `Krafttraining für Frauen: wie oft, wie schwer, welche Übungen und wann du Erfolge siehst. Mit Trainingsplan für Einsteigerinnen, zu Hause oder im Studio.`
- **H1:** „Krafttraining für Frauen: der komplette Einstieg“
- **Primary:** krafttraining für frauen (880)
- **Secondary:** krafttraining frau (260), krafttraining frauen zuhause (320), krafttraining frauen anfänger, krafttraining frauen trainingsplan, wie oft krafttraining frau, krafttraining frauen vorher nachher (timeline only, no photos or promises), was bewirkt krafttraining bei frauen
- **PAA/H2 to answer:**
  - „Was bringt Krafttraining für Frauen?“ (merge „was bewirkt / lohnt sich“; owner)
  - „Wie oft sollten Frauen Krafttraining machen?“ (owner; WHO source)
  - „Mehr Wiederholungen oder mehr Gewicht?“ (PAA; progressive Überlastung, the „leichte Gewichte straffen“ myth)
  - „Wie lange dauert es, bis man Erfolge sieht?“ (PAA; §0.2 progress wording + note I + non-scale wins; answers „vorher nachher“ honestly; no week numbers)
  - „Krafttraining zu Hause oder im Studio?“ (320 query)
  - „Ein einfacher Trainingsplan für Einsteigerinnen“ (HTML table, 2×/Woche)
  - „Welches Krafttraining für Frauen ab 60?“ (2 sentences + link to 50plus)
- **Excluded ✗:** Beckenboden, pregnancy, Rückbildung (D12 → month 3, separate legal review), Ernährung/Fettabbau promises, „Problemzonen“/„straffen“, cycle-based promises, „Mareike Spaleck“ and other brands
- **Notes:** A where bones are discussed, F before the plan/exercises, I near the progress section.
- **Entities/terms:** progressive Überlastung, Grundübungen (Kniebeuge, Hüftbeugen/Kreuzheben, Drücken, Ziehen), Wiederholungen, Sätze, Knochendichte, Muskelkater, Zyklus (only if sourced), Selbstvertrauen
- **Primary landing:** FRA
- **Word count:** 2.000–2.600

#### `/ratgeber/osteoporose-uebungen` · Wave 2 · YMYL high
- **Title (60):** `Übungen bei Osteoporose: behutsam kräftigen | Gloria Fitness`
- **Meta (155):** `Übungen bei Osteoporose: welche Kraft- und Gleichgewichtsübungen sinnvoll sein können, was du meiden solltest und wie du behutsam startest. Gloria Jeschko.`
- **H1:** „Übungen bei Osteoporose: worauf du beim Training achten solltest“
- **Primary:** osteoporose übungen (170)
- **Secondary:** osteoporose übungen für zuhause (110), krafttraining osteoporose übungen (70), übungen gegen osteoporose, osteoporose übungen für senioren, osteoporose gymnastik, sturzprophylaxe übungen
- **PAA/H2 to answer:**
  - „Welche Übungen sind bei Osteoporose geeignet?“ (Kraft, Gleichgewicht, Haltung, Alltagsübungen; sourced)
  - „Was hilft bei Osteoporose?“ (legal §3.4 framing: „Die Behandlung legt deine Ärztin oder dein Arzt fest. Bewegung und Krafttraining sind ein wichtiger Baustein [Quelle] …“; never implies replacing medication)
  - „Welche Bewegungen solltest du bei Osteoporose meiden?“ (no loaded spinal flexion or twisting, sit-ups/crunches or jumps in the home exercises; sourced; „individuell mit Ärzt:in klären“)
  - „Osteoporose-Übungen für zu Hause“ (table)
  - „Wie beugst du Stürzen vor?“
  - ~~„Wie macht sich Osteoporose bemerkbar?“~~ and „Was tun bei Osteoporose im Rücken?“: **RED (legal §3.4), don't answer.**
- **Excluded ✗:** Calcium/Vitamin-D doses, Brot/Fleisch/Kollagen/Magnesium (D15; at most legal's bridge sentence §3.9), all Wechseljahre-duration questions (the report mapped them here; wrong page), symptom/diagnosis questions, Liebscher & Bracht, Vibrationsplatte claims, „heilen/umkehren/stoppen“
- **Notes:** A + B after the „Kurz gesagt“ box, C (it covers sudden back pain, a possible vertebral fracture), F before the first exercise.
- **Entities/terms:** Knochendichte, Osteoporose, Sturzprophylaxe, Gleichgewicht, Wirbelsäule, Haltung, Belastungsreize, Theraband, ärztliche Freigabe, DVO-Leitlinie
- **Primary landing:** WOS
- **Sources:** ≥ 3
- **Word count:** 1.600–2.200

#### `/ratgeber/krafttraining-anfaenger` · Wave 2
- **Title (54):** `Krafttraining für Anfänger: 5 Grundübungen & Startplan`
- **Meta (155):** `Krafttraining für Anfänger:innen: die 5 Grundübungen, wie oft und wie lange du trainierst, Wiederholungen, Pausen und die häufigsten Fehler. Mit Startplan.`
- **H1:** „Krafttraining für Anfänger:innen: Grundübungen, Plan und typische Fehler“
- **Primary:** krafttraining anfänger
- **Secondary:** wie oft krafttraining in der woche (170), krafttraining grundübungen (140), trainingsplan anfänger fitnessstudio (70), wie oft krafttraining (70), trainingsplan krafttraining (50), krafttraining zu hause trainingsplan (40), was ist krafttraining (110; A2)
- **PAA/H2 to answer:**
  - „Was ist Krafttraining?“ (definition, 40–60 words, opening section)
  - „Welche 5 Grundübungen gibt es?“ (PAA: Kniebeuge, Hüftbeugen, Drücken, Ziehen, Tragen/Rumpf)
  - „Wie oft Krafttraining pro Woche?“ (owner; WHO)
  - „Wie lange sollte ein Krafttraining dauern?“
  - „Wie viele Wiederholungen und Sätze?“
  - „Wie lange Pause zwischen den Sätzen und Einheiten?“
  - „Was sind die größten Fehler beim Muskelaufbau?“ (PAA, top 5)
  - „Dein erster Trainingsplan“ (table)
- **Optional FAQ:** „Reichen 20 Minuten Training am Tag?“ (PAA) · „Kann man mit Krafttraining abnehmen?“ (legal: „kann beim Abnehmen unterstützen, zusammen mit Ernährung und Alltag“; no kg) · „Was ist die 6-12-25-Regel?“ (trend; only if Gloria has a view)
- **Notes:** F before the first exercise, short pre-start sentence + E.
- **Excluded ✗:** Ernährung vor/nach, Magnesium, Kalorienverbrauch numbers, Supplements
- **Entities/terms:** Grundübungen, Technik, Progression, RPE/„noch 2 Wiederholungen im Tank“ (plain language), Regeneration, Muskelkater, Ganzkörpertraining
- **Primary landing:** EIN
- **Word count:** 2.000–2.600

#### `/impressum`, `/datenschutz`
- **Titles:** `Impressum | Gloria Fitness` · `Datenschutzerklärung | Gloria Fitness`
- **Meta Impressum (133):** `Impressum von Gloria Fitness (Gloria Jeschko). Trainingsort: Trainer's Gym, Margaretenstraße 87, 1050 Wien. Kontakt: +43 680 2188909.`
- Indexable (low priority), no FAQ, no Service schema. Header/footer NAP per §5.1. Fix the BSc/MSc mismatch and the „Leopoldsorf“ typo; add the Medieninhaber, Unternehmensgegenstand and Blattlinie details once the Ratgeber goes live (legal audit #5–#7; legal owns the text).

#### `/404`
- **Title:** `Seite nicht gefunden | Gloria Fitness` · **Meta (142):** `Seite nicht gefunden. Hier findest du Personal Training in Wien 1050, Training bei Rückenschmerzen, Krafttraining für Frauen und den Ratgeber.`
- `noindex,follow`. **No canonical, no hreflang, no og:url** (the current page has all three; remove them). Body: H1, one sentence, then link groups: Training (6 landing pages) · Preise · Ratgeber (hub + 3 top articles) · Kontakt (tel/mail/`/#termin`). Firebase already returns status 404 (verified).

### 1.2 FAQ and question ownership registry (anti-cannibalization)
One question = one page. Other pages may link with the question as anchor intent, but they don't answer it.

| Question (intent) | Owner |
|---|---|
| Wie finde ich einen (guten) Personal Trainer in Wien? / Lohnt sich ein Personal Trainer? | `/` |
| Für wen geeignet? / Wo findet das Training statt? / Erster Termin? / Wann erste Ergebnisse (general)? | `/` |
| Was kostet ein Personal Trainer (in Wien / im Durchschnitt / monatlich / pro Stunde)? / Krankenkasse? / Einzeltermin vs 10er? / Gültigkeit 10er? | Kosten |
| Muss ich Vorerfahrung haben? / Nie im Studio gewesen? / Was mitbringen? / Wie viele Termine als Einsteiger:in? | Einsteiger |
| Hilft Krafttraining bei Rückenschmerzen? / Mit Kreuzschmerzen trainieren? / Wie lange bis der Rücken besser wird? / Zuweisung nötig? / PT vs Physio? | Rücken |
| Zu muskulös? / Frauengruppe? / Reines Frauenstudio? | Frauen LP |
| Was bringt/bewirkt/lohnt sich Krafttraining für Frauen? / Wie oft als Frau? / Wiederholungen vs Gewicht? / Erfolge wann (Frauen)? / Zuhause vs Studio? | Ratgeber Frauen |
| Welches Krafttraining in den Wechseljahren / bei Osteoporose? / Sicher bei Osteoporose? / Hormone? / Muskeln & Knochen in den Wechseljahren? | Wechseljahre LP |
| Wie oft ab 50? / Mit 60 noch Muskeln? / Übungen ohne Geräte für Senior:innen? / Im Alter gefährlich? | 50plus |
| Welche Übungen bei Osteoporose? / Was meiden? / Zu Hause? / Sturzprophylaxe? | Ratgeber Osteoporose |
| Welche Übungen unterer Rücken? / Sofort-Übung? / Was nicht tun? / Was hilft bei Kreuzschmerzen? / Wann gefährlich? | Ratgeber unterer Rücken |
| Nackenverspannung: was hilft / warum bleibt sie / dehnen oder kräftigen? | Ratgeber Nacken |
| Haltung korrigieren? / Oberer Rücken? / Sitzpausen? | Ratgeber Haltung |
| Wann nach BSV trainieren? / Welche Übungen/Geräte/Sport nach BSV? / Warnzeichen BSV? | Ratgeber Bandscheibe |
| Was ist Krafttraining? / Grundübungen? / Wie oft (allgemein)? / Wie lange? / Wiederholungen? / Pausen? / Fehler? | Ratgeber Anfänger |
| SCS: Ort, Mitgliedschaft, Tage, Preise dort | SCS |

Facts (prices, address, hours) may and must repeat everywhere. The registry governs **questions**, not facts.

---

## 2. GEO rules for the copywriter

### 2.1 Answer-first
- Every question-style H2/H3 is followed **immediately** by a **40–60-word direct answer** in one `<p>`. No intro sentence, no „Gute Frage!“.
- Sentence 1 answers the question (yes/no/number/definition). Sentence 2 gives the key condition or reason. Sentence 3 (optional) connects to Gloria/Gloria Fitness or the next step.
- **Snippet-proof (legal §1.1 rule 5):** the qualifier („kann“, „ergänzend“, „ärztlich abklären“, „Endpreise, keine USt“) sits **inside** the 40–60-word answer, never only in a note elsewhere. AI engines quote the answer paragraph alone.
- After that comes the depth: lists, tables, examples, nuance.
- On Ratgeber pages, add a 2–3-sentence **„Kurz gesagt“** summary box right after the H1/lead (≤ 60 words). It must stand alone.

Example (Kosten page):
> **Was kostet ein Personal Trainer in Wien?**
> Was Personal Training in Wien kostet, hängt von Qualifikation, Ort, Dauer und Paket ab. Bei Gloria Fitness kostet ein 1:1-Einzeltermin (60 Minuten) 95 €, im 10er-Block 85 € pro Termin (850 € für 10 Termine). Das sind Endpreise, keine USt (Kleinunternehmerin). Das Kennenlerngespräch ist kostenlos.
> (A market figure, e.g. Superprof, may follow in the next paragraph, only in legal's approved form, §5.2.)

Example (health, Rücken; based on legal audit #10 + §1.2 green list):
> **Hilft Krafttraining bei Rückenschmerzen?**
> Bei unspezifischen Rückenbeschwerden kann gezieltes Krafttraining ergänzend helfen. Leitlinien empfehlen bei unspezifischen Kreuzschmerzen in der Regel, aktiv zu bleiben [Quelle]. Eine kräftigere Rumpf- und Rückenmuskulatur kann die Wirbelsäule im Alltag unterstützen. Bei unklaren, starken oder ausstrahlenden Schmerzen lass dich bitte zuerst ärztlich abklären.

**Page order on health pages (legal §2.3, binding):** H1 → lead (with the entity anchor sentence) → note A (+ B for diagnoses) → „Auf einen Blick“ (landing pages) or „Kurz gesagt“ (Ratgeber; the Ratgeber order is „Kurz gesagt“ → A/B) → red-flag box C/D in the upper half → first content H2 … → box F directly before the first exercise → E/pre-start sentence before booking. Exception: the Bandscheibe article puts A + B + C before „Kurz gesagt“. The notes never appear only in collapsed `<details>` and never only at the bottom.

### 2.2 Quotable, self-contained passages
- **Name the subject; avoid pronoun starts.** Write „Krafttraining für Frauen stärkt …“, not „Es stärkt …“. Write „Gloria Jeschko“ or „Gloria Fitness“ at least once per H2 section on landing pages.
- **No back-references:** „wie oben erwähnt“, „siehe unten“, „dieser Punkt“ are banned. Each H2 section must make sense when lifted alone.
- **One idea per section.** H2 sections are 120–300 words; split longer ones with H3s.
- **Define terms at first use** (Semi-Private-Training, progressive Überlastung, unspezifischer Rückenschmerz, ärztliche Freigabe).
- **Short sentences:** average ≤ 15 words, max 25. Paragraphs ≤ 4 sentences.
- **„Auf einen Blick“ box** on every landing page, right after the hero/lead (after note A on health pages): 4–6 bullets in this order: Für wen · Wo (address) · Preis (+ „Endpreise, keine USt“) · Dauer/Format · Trainerin (credentials) · Erster Schritt (Kennenlerngespräch). These bullets are the most-quoted block in AI answers.

### 2.3 Concrete facts, stated the same way everywhere
- Use numbers instead of adjectives: „2–3 Einheiten pro Woche à 45–60 Minuten“, not „regelmäßig“. „60 Minuten“, not „eine Stunde etwa“.
- Facts come only from the fact sheet (§0.2). Any other number needs a source (§2.6) or a `[PLACEHOLDER]`.
- Each landing page shows: price (+ Kleinunternehmerin note), address, hours wording, credentials and the free intro call. Ratgeber pages show the author credentials and a link to the landing page (prices are not needed there).
- Dates in Austrian style: „28. November 2026“, „Jänner“, „Feber“ is optional (Feber is colloquial; use „Februar“ in running text).

### 2.4 Tables and structured lists (AI engines extract them well)
| Page | Required table |
|---|---|
| Kosten | Pakete-Vergleich · Monatskosten 1×/2× pro Woche · (optional) PT vs Studio-Abo vs Kurs |
| Frauen LP | 1:1 vs Semi-Private (Betreuung, Gruppengröße `[PLACEHOLDER]`, Preis, Status) |
| Wechseljahre LP | „Was Training leisten kann / was nicht“ (two columns; honest scope, legal reviews) |
| 50plus | Alltagsübung → trainierte Fähigkeit → Variante leichter/schwerer |
| Each exercise article | Übung · Ziel · Sätze × Wdh. · Level, and a weekly plan |
| SCS | Margareten vs SCS (Ort, Anfahrt, Mitgliedschaft `[VERIFY]`, Tage `[VERIFY]`, Preis) |

Use real `<table>` markup (`.prose-table`) with `<caption>` and `<th scope>`. Never use images of tables. Steps go in `<ol>`, options in `<ul>`.

### 2.5 E-E-A-T and author signals
- **Author box on every Ratgeber article**, at the top (byline) and the bottom (box):
  - photo, „Gloria Jeschko, Sportwissenschafterin (MSc), Dipl. Fitness- und Personaltrainerin (PFA)“
  - 1 sentence on her focus
  - link to `/#ueber-mich`
  - Dates: „Veröffentlicht: [TT. Monat JJJJ] · Zuletzt aktualisiert: [TT. Monat JJJJ]“
- **First-hand experience** from the Gloria interview (timeline §1.3): „In meinen Trainings sehe ich oft …“, „Ich starte bei Osteoporose meist mit …“. Only real statements. No invented clients, stats or quotes.
- **Credentials only from §0.2.** Never write „medizinisch geprüft“, „fachlich geprüft von …“ or „Expertin für Osteoporose“.
- **Scope statement** on every health page = legal note A (verbatim or shortened without weakening it). This is a trust signal, not a weakness. Über mich + llms.txt also get legal's sentence „Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.“
- **Reviews/testimonials:** only real ones, with written consent, no health outcomes, source + date shown (legal §1.3). Until then, `[PLACEHOLDER]`; no AggregateRating schema.
- **Date stamps:** the visible dates must equal the schema `datePublished`/`dateModified`. Update `dateModified` only for substantive changes (new section, changed facts, new sources), never for typo fixes or to fake freshness. Landing pages: the footer „Stand: [Monat Jahr]“ is enough, plus `dateModified` in schema.

### 2.6 Sources and citations (health topics)
**Policy:** cite only sources you (or the coordinator) actually opened and checked. Link the exact page. Never invent a study, an author, a year or a percentage. „Studien zeigen …“ is allowed only with the linked source right at the claim (legal §1.2 uses this pattern); without a link it is banned.

**Allowed source types (in this order of preference):**
1. **Austrian public health:** gesundheit.gv.at (Öffentliches Gesundheitsportal Österreichs), Fonds Gesundes Österreich: „Österreichische Bewegungsempfehlungen“ (2020), ÖGK (only for insurance facts), Sozialministerium.
2. **International bodies:** WHO, „Guidelines on physical activity and sedentary behaviour“ (2020).
3. **Clinical guidelines:** Nationale VersorgungsLeitlinie „Nicht-spezifischer Kreuzschmerz“ (DE), NICE NG59 (Low back pain and sciatica), DVO-Leitlinie Osteoporose (Dachverband Osteologie).
4. **Systematic reviews/consensus:** Cochrane reviews; consensus statements from professional societies (e.g. Royal Osteoporosis Society, „Strong, Steady and Straight“).
5. **Evidence-check portals:** medizin-transparent.at (Cochrane Österreich), for myths.

**Not allowed as sources:** competitor sites, blogs, supplement or equipment vendors, Liebscher & Bracht and similar brands, magazines (fitforfun, Men's Health), Wikipedia (it may be used only as `sameAs` in schema), AI-generated summaries, Reddit.

**Format:**
- Inline: link the claim's key phrase („laut den **Österreichischen Bewegungsempfehlungen**“). The link opens in the same tab and carries `rel="noopener"` only (no nofollow for reputable sources; IA §6.4 rule 6).
- End of article: a „Quellen“ list with title, publisher, year, URL and „abgerufen am TT.MM.JJJJ“. Ratgeber YMYL articles need ≥ 3 sources, other Ratgeber articles ≥ 1, the Wechseljahre LP ≥ 2, the Rücken and 50plus LPs ≥ 1 where they make a health claim.
- If no checked source is available yet, write `[QUELLE: Aussage …]`. That counts as a placeholder and blocks deploy (grep gate).

### 2.7 Keyword use (natural, not stuffed)
- Primary keyword: Title, H1, the first 100 words, 1–2 H2s (as a natural variant), the image alt of the main image, and the meta description. That's it.
- The exact-match primary appears **at most once per ~150 words**. Use synonyms and variants for the rest (Krafttraining/Kräftigung/Training mit Gewichten; Kreuzschmerzen/Schmerzen im unteren Rücken).
- „Wien“/„1050“: in the Title, H1, Auf-einen-Blick, Anfahrt and 1–2 more times. Not in every paragraph.
- Austrian vocabulary helps relevance and voice: Kreuzschmerzen, Zuweisung, Turnübungen, Stiegen, Jänner, Ärzt:in.

### 2.8 What NOT to do (instant fail in review)
- **Keyword stuffing:** repeated „Personal Trainer Wien“, district lists („auch für 1010, 1020, 1030 …“), keyword-only FAQ questions.
- **Fake FAQs:** questions nobody asks („Warum ist Gloria die beste Trainerin?“), ad copy disguised as Q&A, FAQs not visible on the page, the same question on two pages.
- **Invented facts:** reviews, star ratings, client counts, success rates, testimonials, before/after, studies, transport lines, FITINN/SCS details, certifications.
- **Superlatives/claims (= legal §1.2 RED, the full list applies):** „beste“, „Nr. 1“, „führend“, „garantiert“, „schmerzfrei (in X Wochen)“, „heilt“, „beseitigt“, „Therapie/therapeutisch“, „Trainingstherapie“, „medizinisches Training“, „Reha/Rehabilitation“ as a service, „Behandlung“, „Patient:innen“, „Osteoporose-Spezialistin“, hormone claims, „ärztlich empfohlen“, „Krankenkasse zahlt“, „günstig/bestes Preis-Leistungs-Verhältnis“. YELLOW phrases („hilft gegen“, „verbessert die Haltung“, „stärkt die Knochen“, „löst Verspannungen“, result timelines) only in legal's safe form.
- **Medical advice:** medication, dosages, supplements, mattress/product advice, diagnosis, „you probably have …“, exercise instructions for acute pain or for a specific diagnosis (D15, D16).
- **Doorway content:** district or city pages beyond the SCS page, near-duplicate pages, copied sections between landing pages (max 1 shared paragraph: the NAP/booking block).
- **AI filler:** „In der heutigen schnelllebigen Welt“, „Es ist wichtig zu beachten, dass“, „Zusammenfassend lässt sich sagen“, „Tauche ein in …“.
- **Hidden or JS-only content** for key facts. Facts must be in static HTML, never only in the Calendly iframe, images or `title` attributes.
- **Year in titles** („Preise 2026“): it goes stale in Jänner, exactly in the peak. Use the visible „Stand“ date instead.

---

## 3. Structured data plan (JSON-LD)

### 3.1 Principles and honest expectations
- **One `<script type="application/ld+json">` per page with an `@graph`.** Stable `@id`s on the apex host: `https://gloriafitness.at/#business`, `#gloria`, `#website`, `#trainersgym`, and per page `<url>#webpage`, `#service`, `#breadcrumb`, `#faq`, `#article`.
- **Repeat the full `#business` and `#gloria` nodes on every indexable page.** Google evaluates each page on its own and does not reliably resolve cross-page `@id`s. The nodes are small.
- **Markup must match visible content exactly:** prices, FAQ text (verbatim), dates, headline, author. Never mark up anything that isn't visible.
- **No placeholders in deployed JSON-LD.** Remove a property rather than ship `[VERIFY]`.
- Validate every template with the Rich Results Test and validator.schema.org before each wave.

| Markup | What Google shows today (2026) | Why we still use it |
|---|---|---|
| LocalBusiness/HealthClub | No dedicated rich result. Local Pack and knowledge panel are driven by GBP. | Entity consistency (NAP, hours, geo, person), Bing/Apple/AI understanding |
| Person + credentials | No rich result | E-E-A-T entity: author ↔ business ↔ credentials |
| FAQPage | **Rich results restricted to well-known government/health sites since Aug 2023. Gloria Fitness will not get FAQ snippets.** | Clean Q&A pairs for Bing and AI parsers. Low cost. The visible answer-first text matters more than the markup. Not a KPI (timeline §6.1). |
| BreadcrumbList | Desktop breadcrumb display (Google dropped it on mobile in Jan 2025) | Site structure |
| Article | No special rich result outside Top Stories. Supports author/date understanding and date display in snippets. | E-E-A-T, freshness |
| Service / Offer | No rich result for services | Prices and offers machine-readable for AI answers („was kostet …“) |
| HowTo | **Deprecated (2023). Don't use.** | – |
| AggregateRating / Review | Self-serving reviews on your own LocalBusiness are **not eligible**. Never add them, and never with invented data. | – |
| SearchAction (sitelinks searchbox) | Retired (Nov 2024). Don't add. | – |
| Speakable | News publishers only. Skip. | – |
| MedicalWebPage / MedicalCondition | Don't use. It implies medical authorship/review. | – |

### 3.2 Global nodes (on every indexable page)
Notes:
- **Hours sit on the Trainer's Gym node, not on Gloria Fitness (confirmed by D14 and legal §5.4).** BRIEF §2 forbids presenting the studio hours as Gloria's personal availability, and schema hours on `#business` would do exactly that. The gym node carries the studio hours (daily 06:00–22:00). Gloria Fitness is `containedInPlace` that gym, and the GBP carries her bookable hours with „Termin erforderlich“ (timeline §5.1). If the coordinator insists on hours on `#business`, they must equal the GBP hours exactly.
- `geo`: take coordinates from the GBP pin (5 decimals). Don't guess.
- `priceRange`: free text is allowed (< 100 chars).
- `sameAs`: GBP URL (the strongest entity link), plus Instagram/LinkedIn/Facebook only if they exist. Delete the line otherwise.
- Logo: Google needs ≥ 112×112 px. The current `logo.png` is 497×78 (too short). **Dev: create a square `/img/logo-square.png` (512×512)** and use it for `logo`.
- Don't add `valueAddedTaxIncluded`. Without VAT charged, `false` would wrongly suggest VAT on top. The visible Kleinunternehmerin note covers it.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HealthClub",
      "@id": "https://gloriafitness.at/#business",
      "name": "Gloria Fitness",
      "description": "Personal Training und Krafttraining mit Gloria Jeschko, Sportwissenschafterin (MSc), im Trainer's Gym in der Margaretenstraße 87, 1050 Wien. Schwerpunkte: Training bei Rückenbeschwerden, Krafttraining für Frauen, Krafttraining in den Wechseljahren und bei Osteoporose, Krafttraining ab 50 und Einstieg ohne Vorerfahrung. Training nach Terminvereinbarung. Personal Training, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.",
      "url": "https://gloriafitness.at/",
      "logo": "https://gloriafitness.at/img/logo-square.png",
      "image": [
        "https://gloriafitness.at/img/gloria-trainerin.jpg",
        "https://gloriafitness.at/img/studio-trainingsbereich.jpg"
      ],
      "telephone": "+43 680 2188909",
      "email": "getfit@gloriafitness.at",
      "priceRange": "85–95 € pro 60 Minuten",
      "currenciesAccepted": "EUR",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Margaretenstraße 87",
        "postalCode": "1050",
        "addressLocality": "Wien",
        "addressRegion": "Wien",
        "addressCountry": "AT"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "[VERIFY: aus GBP-Pin]",
        "longitude": "[VERIFY: aus GBP-Pin]"
      },
      "hasMap": "[PLACEHOLDER: Google-Maps-URL des Unternehmensprofils]",
      "containedInPlace": { "@id": "https://gloriafitness.at/#trainersgym" },
      "areaServed": [
        { "@type": "City", "name": "Wien", "sameAs": "https://de.wikipedia.org/wiki/Wien" },
        { "@type": "AdministrativeArea", "name": "Margareten" },
        { "@type": "City", "name": "Vösendorf", "sameAs": "https://de.wikipedia.org/wiki/V%C3%B6sendorf" }
      ],
      "founder": { "@id": "https://gloriafitness.at/#gloria" },
      "employee": { "@id": "https://gloriafitness.at/#gloria" },
      "knowsAbout": ["Personal Training", "Krafttraining", "Krafttraining bei Rückenbeschwerden", "Krafttraining für Frauen", "Krafttraining in den Wechseljahren", "Krafttraining ab 50"],
      "sameAs": ["[PLACEHOLDER: GBP-URL]", "[PLACEHOLDER: Instagram-URL oder Zeile löschen]"]
    },
    {
      "@type": "ExerciseGym",
      "@id": "https://gloriafitness.at/#trainersgym",
      "name": "Trainer's Gym",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Margaretenstraße 87",
        "postalCode": "1050",
        "addressLocality": "Wien",
        "addressCountry": "AT"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "06:00",
          "closes": "22:00"
        }
      ],
      "url": "[PLACEHOLDER: Website des Trainer's Gym oder Zeile löschen]"
    },
    {
      "@type": "Person",
      "@id": "https://gloriafitness.at/#gloria",
      "name": "Gloria Jeschko",
      "givenName": "Gloria",
      "familyName": "Jeschko",
      "jobTitle": "Sportwissenschafterin und Personal Trainerin",
      "description": "Sportwissenschafterin (MSc) mit den Studienschwerpunkten Gesundheitsförderung und Prävention. Dipl. Fitness- und Personaltrainerin (PFA, 2017), selbstständig seit 2019.",
      "url": "https://gloriafitness.at/#ueber-mich",
      "image": "https://gloriafitness.at/img/gloria-portrait.jpg",
      "worksFor": { "@id": "https://gloriafitness.at/#business" },
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "degree",
          "educationalLevel": "Master",
          "name": "Master of Science (MSc) Sportwissenschaft"
        },
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "certificate",
          "name": "Dipl. Fitness- und Personaltrainerin (PFA)",
          "dateCreated": "2017"
        }
      ],
      "knowsAbout": ["Personal Training", "Krafttraining", "Krafttraining für Frauen", "Krafttraining bei Rückenbeschwerden", "Krafttraining in den Wechseljahren", "Krafttraining ab 50", "Gesundheitsförderung", "Prävention", "Sportwissenschaft"],
      "sameAs": ["[PLACEHOLDER: LinkedIn/Instagram von Gloria oder Zeile löschen]"]
    },
    {
      "@type": "WebSite",
      "@id": "https://gloriafitness.at/#website",
      "url": "https://gloriafitness.at/",
      "name": "Gloria Fitness",
      "inLanguage": "de-AT",
      "publisher": { "@id": "https://gloriafitness.at/#business" }
    }
  ]
}
```
Do **not** add `alumniOf` or `recognizedBy` unless Gloria names the university and the PFA institution. Don't guess.
**Legal-blocking (D13, legal §4):** never put „Rehabilitation“, „Trainingstherapie“ or „medizinische Trainingstherapie“ in `knowsAbout`, `description`, credential names or any other schema field (the negation in the `#business` description is legal's own approved scope sentence). The MSc credential node ships only after the owner confirms the degree; until then remove that credential object.

### 3.3 Homepage (add to the global graph)
```json
{
  "@type": "WebPage",
  "@id": "https://gloriafitness.at/#webpage",
  "url": "https://gloriafitness.at/",
  "name": "Personal Trainerin Wien 1050: Krafttraining | Gloria Fitness",
  "description": "Personal Training in Wien 1050 (Margareten) mit Sportwissenschafterin Gloria Jeschko. Einzeltermin 95 €, 10er-Block 850 €. Kennenlernen kostenlos.",
  "isPartOf": { "@id": "https://gloriafitness.at/#website" },
  "about": { "@id": "https://gloriafitness.at/#business" },
  "primaryImageOfPage": "https://gloriafitness.at/img/gloria-portrait.jpg",
  "inLanguage": "de-AT",
  "dateModified": "2026-12-10T09:00:00+01:00"
},
{
  "@type": "OfferCatalog",
  "@id": "https://gloriafitness.at/#angebote",
  "name": "Personal Training bei Gloria Fitness",
  "itemListElement": [
    {
      "@type": "Offer",
      "name": "1:1 Einzeltermin (60 Minuten)",
      "price": "95",
      "priceCurrency": "EUR",
      "url": "https://gloriafitness.at/personal-training-kosten-wien",
      "seller": { "@id": "https://gloriafitness.at/#business" },
      "itemOffered": { "@type": "Service", "name": "1:1 Personal Training", "serviceType": "Personal Training", "provider": { "@id": "https://gloriafitness.at/#business" } }
    },
    {
      "@type": "Offer",
      "name": "1:1 10er-Block (10 × 60 Minuten, inkl. Trainingsplan in der App)",
      "price": "850",
      "priceCurrency": "EUR",
      "url": "https://gloriafitness.at/personal-training-kosten-wien",
      "seller": { "@id": "https://gloriafitness.at/#business" },
      "itemOffered": { "@type": "Service", "name": "1:1 Personal Training 10er-Block", "serviceType": "Personal Training", "provider": { "@id": "https://gloriafitness.at/#business" } }
    },
    {
      "@type": "Offer",
      "name": "Kennenlerngespräch (ca. 15 Minuten, telefonisch)",
      "price": "0",
      "priceCurrency": "EUR",
      "seller": { "@id": "https://gloriafitness.at/#business" },
      "itemOffered": { "@type": "Service", "name": "Kostenloses Kennenlerngespräch" }
    }
  ]
}
```
The Semi-Private group gets **no Offer** (no price, no start date). Mention it in text only, or as `{"@type":"Service","name":"Semi-Private-Training für Frauen","description":"In Planung, Preis auf Anfrage"}` without `offers`. Add `"hasOfferCatalog": {"@id": "https://gloriafitness.at/#angebote"}` to `#business` on the homepage and the Kosten page.

### 3.4 Service landing pages (Rücken, Frauen, Einsteiger, Wechseljahre, 50plus)
Example: Frauen. Swap name, description, audience and the FAQ.
```json
{
  "@type": "WebPage",
  "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#webpage",
  "url": "https://gloriafitness.at/krafttraining-fuer-frauen-wien",
  "name": "Krafttraining für Frauen in Wien 1050 | Gloria Fitness",
  "description": "Krafttraining für Frauen in Wien 1050: 1:1 mit Sportwissenschafterin Gloria Jeschko, Frauen-Kleingruppe in Planung. Kostenloses Kennenlerngespräch.",
  "isPartOf": { "@id": "https://gloriafitness.at/#website" },
  "about": { "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#service" },
  "breadcrumb": { "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#breadcrumb" },
  "author": { "@id": "https://gloriafitness.at/#gloria" },
  "inLanguage": "de-AT",
  "datePublished": "2026-11-07T09:00:00+01:00",
  "dateModified": "2026-12-10T09:00:00+01:00"
},
{
  "@type": "Service",
  "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#service",
  "name": "Krafttraining für Frauen in Wien",
  "serviceType": "Personal Training",
  "description": "1:1 Krafttraining für Frauen mit Sportwissenschafterin Gloria Jeschko im Trainer's Gym, Margaretenstraße 87, 1050 Wien.",
  "provider": { "@id": "https://gloriafitness.at/#business" },
  "areaServed": { "@type": "City", "name": "Wien" },
  "audience": { "@type": "PeopleAudience", "suggestedGender": "female" },
  "offers": [
    { "@type": "Offer", "name": "1:1 Einzeltermin (60 Minuten)", "price": "95", "priceCurrency": "EUR", "url": "https://gloriafitness.at/personal-training-kosten-wien" },
    { "@type": "Offer", "name": "1:1 10er-Block (10 × 60 Minuten)", "price": "850", "priceCurrency": "EUR", "url": "https://gloriafitness.at/personal-training-kosten-wien" }
  ]
},
{
  "@type": "BreadcrumbList",
  "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#breadcrumb",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Gloria Fitness", "item": "https://gloriafitness.at/" },
    { "@type": "ListItem", "position": 2, "name": "Krafttraining für Frauen", "item": "https://gloriafitness.at/krafttraining-fuer-frauen-wien" }
  ]
},
{
  "@type": "FAQPage",
  "@id": "https://gloriafitness.at/krafttraining-fuer-frauen-wien#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Werde ich durch Krafttraining zu muskulös?",
      "acceptedAnswer": { "@type": "Answer", "text": "[Exakt der sichtbare Antworttext]" }
    }
  ]
}
```
Audience per page:
- Wechseljahre: `{"@type":"PeopleAudience","suggestedGender":"female","suggestedMinAge":40}`
- 50plus: `{"@type":"PeopleAudience","suggestedMinAge":50}`
- Einsteiger: `{"@type":"Audience","audienceType":"Einsteiger:innen ohne Vorerfahrung"}`
- Rücken: `{"@type":"Audience","audienceType":"Menschen mit Rückenbeschwerden, Büroalltag"}`

Health landing pages (Wechseljahre, Rücken) also add `"citation"` to the WebPage node (same format as §3.6).

### 3.5 Kosten page
WebPage + BreadcrumbList + FAQPage as in §3.4, plus the OfferCatalog from §3.3 with unit pricing:
```json
{
  "@type": "Offer",
  "name": "1:1 10er-Block (10 × 60 Minuten, inkl. Trainingsplan in der App)",
  "price": "850",
  "priceCurrency": "EUR",
  "priceSpecification": [
    { "@type": "PriceSpecification", "price": "850", "priceCurrency": "EUR" },
    {
      "@type": "UnitPriceSpecification",
      "price": "85",
      "priceCurrency": "EUR",
      "referenceQuantity": { "@type": "QuantitativeValue", "value": "60", "unitCode": "MIN" },
      "description": "85 € pro Termin à 60 Minuten im 10er-Block"
    }
  ],
  "eligibleQuantity": { "@type": "QuantitativeValue", "value": "10", "unitText": "Termine" },
  "seller": { "@id": "https://gloriafitness.at/#business" }
}
```
(`unitCode` MIN = UN/CEFACT code for minute.) Add the SCS availability to the offers only once the price there is verified (§3.7).

### 3.6 Ratgeber article
```json
{
  "@type": "WebPage",
  "@id": "https://gloriafitness.at/ratgeber/osteoporose-uebungen#webpage",
  "url": "https://gloriafitness.at/ratgeber/osteoporose-uebungen",
  "name": "Übungen bei Osteoporose: sicher kräftigen | Gloria Fitness",
  "isPartOf": { "@id": "https://gloriafitness.at/#website" },
  "breadcrumb": { "@id": "https://gloriafitness.at/ratgeber/osteoporose-uebungen#breadcrumb" },
  "inLanguage": "de-AT"
},
{
  "@type": "Article",
  "@id": "https://gloriafitness.at/ratgeber/osteoporose-uebungen#article",
  "headline": "Übungen bei Osteoporose: so trainierst du sicher",
  "description": "Übungen bei Osteoporose: welche Kraft- und Gleichgewichtsübungen sinnvoll sind, was du meiden solltest und wie du sicher startest. Von Gloria Jeschko.",
  "image": ["[PLACEHOLDER: https://gloriafitness.at/img/ratgeber/osteoporose-uebungen-1200x675.webp]"],
  "datePublished": "2026-12-15T09:00:00+01:00",
  "dateModified": "2026-12-15T09:00:00+01:00",
  "author": {
    "@type": "Person",
    "@id": "https://gloriafitness.at/#gloria",
    "name": "Gloria Jeschko",
    "url": "https://gloriafitness.at/#ueber-mich"
  },
  "publisher": { "@id": "https://gloriafitness.at/#business" },
  "mainEntityOfPage": { "@id": "https://gloriafitness.at/ratgeber/osteoporose-uebungen#webpage" },
  "isPartOf": { "@id": "https://gloriafitness.at/ratgeber#webpage" },
  "inLanguage": "de-AT",
  "about": [
    { "@type": "Thing", "name": "Osteoporose", "sameAs": "https://de.wikipedia.org/wiki/Osteoporose" },
    { "@type": "Thing", "name": "Krafttraining", "sameAs": "https://de.wikipedia.org/wiki/Krafttraining" }
  ],
  "citation": [
    { "@type": "CreativeWork", "name": "[Titel der Quelle]", "publisher": "[Herausgeber]", "url": "[URL]" }
  ]
},
{
  "@type": "BreadcrumbList",
  "@id": "https://gloriafitness.at/ratgeber/osteoporose-uebungen#breadcrumb",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Gloria Fitness", "item": "https://gloriafitness.at/" },
    { "@type": "ListItem", "position": 2, "name": "Ratgeber", "item": "https://gloriafitness.at/ratgeber" },
    { "@type": "ListItem", "position": 3, "name": "Osteoporose-Übungen", "item": "https://gloriafitness.at/ratgeber/osteoporose-uebungen" }
  ]
}
```
Rules:
- `headline` = the visible H1, ≤ 110 characters.
- `image` ≥ 1200 px wide; Google prefers 16:9, 4:3 and 1:1 variants.
- `citation` = exactly the visible „Quellen“ list.
- FAQPage only if the article has a visible FAQ block.
- Use `Article`, not `BlogPosting`/`MedicalWebPage`.

### 3.7 SCS page (service location, not a LocalBusiness)
```json
{
  "@type": "Place",
  "@id": "https://gloriafitness.at/personal-training-scs#place",
  "name": "FITINN, Westfield Shopping City Süd (Level 1)",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Westfield Shopping City Süd, Level 1",
    "postalCode": "2334",
    "addressLocality": "Vösendorf",
    "addressRegion": "Niederösterreich",
    "addressCountry": "AT"
  }
},
{
  "@type": "Service",
  "@id": "https://gloriafitness.at/personal-training-scs#service",
  "name": "Personal Training bei der SCS in Vösendorf",
  "serviceType": "Personal Training",
  "description": "1:1 Personal Training mit Sportwissenschafterin Gloria Jeschko im FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf. Termine nach Vereinbarung.",
  "provider": { "@id": "https://gloriafitness.at/#business" },
  "areaServed": [
    { "@type": "City", "name": "Vösendorf" },
    { "@type": "AdministrativeArea", "name": "Bezirk Mödling" },
    { "@type": "AdministrativeArea", "name": "Wien-Liesing" }
  ],
  "offers": {
    "@type": "Offer",
    "name": "1:1 Einzeltermin (60 Minuten) bei der SCS",
    "description": "Zzgl. eigener FITINN-Mitgliedschaft oder Tagespass (nicht im Preis enthalten, Abrechnung direkt mit FITINN). Endpreis, keine USt (Kleinunternehmerin).",
    "price": "95",
    "priceCurrency": "EUR",
    "availableAtOrFrom": { "@id": "https://gloriafitness.at/personal-training-scs#place" },
    "url": "https://gloriafitness.at/personal-training-kosten-wien"
  }
}
```
Plus WebPage (`about` → `#service`), BreadcrumbList, FAQPage. Rules:
- The offer `description` carries the FITINN cost note (legal §5a.3: the extra cost must stand next to the price, in the markup too). Same price as Margareten (legal §5a.5: no different price unless the owner confirms one).
- No `openingHoursSpecification`, no `telephone`, no `geo`, no `logo`/`brand`/`sameAs` to FITINN on the Place (it is not Gloria's premises; legal §5a.1).
- Deploy only together with the page, after written FITINN permission (D17).
- No second GBP: Google's guidelines require a location you staff during stated hours, and a shared third-party gym used on some days risks suspension.

### 3.8 Ratgeber hub
```json
{
  "@type": "CollectionPage",
  "@id": "https://gloriafitness.at/ratgeber#webpage",
  "url": "https://gloriafitness.at/ratgeber",
  "name": "Ratgeber: Krafttraining & Rücken | Gloria Fitness",
  "isPartOf": { "@id": "https://gloriafitness.at/#website" },
  "author": { "@id": "https://gloriafitness.at/#gloria" },
  "inLanguage": "de-AT",
  "mainEntity": {
    "@type": "ItemList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "url": "https://gloriafitness.at/ratgeber/uebungen-unterer-ruecken", "name": "Übungen für den unteren Rücken" },
      { "@type": "ListItem", "position": 2, "url": "https://gloriafitness.at/ratgeber/nackenverspannung-uebungen", "name": "Übungen bei Nackenverspannung" }
    ]
  }
}
```
List all 7 articles. While the Bandscheibe article is gated (D10), leave it out of the list and the hub.

### 3.9 Impressum, Datenschutz, 404
Impressum/Datenschutz: WebPage with `isPartOf` only (as today, moved to the apex host). 404: no JSON-LD needed; remove the current WebPage node with `url` `/404`.

---

## 4. Technical SEO checklist (developer)

### 4.1 Host, URLs, canonicals
- [ ] **Canonical host = `https://gloriafitness.at`.** Update every `rel=canonical`, `og:url`, schema `@id`/`url`, `sitemap.xml` `<loc>`, the `robots.txt` Sitemap line and the `llms.txt` links. Keep the www → apex 301 (already live). Update the GBP website link and the directories to the apex (overrides the timeline §5.1 URLs; the UTM parameters stay).
- [ ] **Fix the trailing-slash config:** `"trailingSlashBehavior": "REMOVE"` is not a valid Firebase key. Use `"trailingSlash": false`. After deploy, confirm `/impressum/` → 301 → `/impressum` (currently 404, verified 2026-11-28).
- [ ] `cleanUrls: true` stays (`.html` → 301 → clean URL; verified).
- [ ] Self-referencing canonical on every indexable page: absolute, apex, no trailing slash, no query string. UTM/Calendly parameters are covered by the canonical.
- [ ] File structure per IA §2: `ratgeber.html` + `ratgeber/<slug>.html`. Root-absolute asset paths.
- [ ] **hreflang: not needed.** The site is single-language (de-AT), single-market. **Remove** the current self-referencing `hreflang="de-AT"` + `x-default` tags. They add nothing, and wrong values (like the one on 404) do harm. Keep `<html lang="de-AT">` and `og:locale` `de_AT`.
- [ ] Meta robots: indexable pages keep `index,follow,max-image-preview:large,max-snippet:-1`. 404: `noindex,follow`. Nothing else is noindex (Impressum/Datenschutz stay indexable; they're harmless and carry NAP).
- [ ] Gated or unfinished pages (Bandscheibe before legal sign-off, D10; SCS before written FITINN permission, D17) are **not deployed at all**, and neither are the links, sitemap entries, hub/llms.txt lines or schema pointing to them. No noindex drafts on the live host.

### 4.2 Sitemap
- [ ] All indexable URLs (apex): `/`, 5 landing pages, Kosten, SCS, `/ratgeber`, the live articles, Impressum, Datenschutz. Not `/404`.
- [ ] `<lastmod>` = the real date of the last substantive change (YYYY-MM-DD), equal to the schema `dateModified` date. Don't touch it for cosmetic edits.
- [ ] Remove `<priority>` (and don't add `<changefreq>`). Google ignores both.
- [ ] After each wave: submit in GSC **and Bing Webmaster Tools** (Bing feeds ChatGPT search/Copilot). Optional: an IndexNow ping (a single HTTP GET; no script on the site).

Template:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url><loc>https://gloriafitness.at/</loc><lastmod>2026-12-10</lastmod></url>
<url><loc>https://gloriafitness.at/personal-training-kosten-wien</loc><lastmod>2026-12-10</lastmod></url>
<url><loc>https://gloriafitness.at/ratgeber/osteoporose-uebungen</loc><lastmod>2026-12-15</lastmod></url>
</urlset>
```

### 4.3 robots.txt and AI crawler policy
**Policy: allow everything.** Gloria wants visibility in AI answers. The current file is correct in substance. Review notes:
- `User-agent: * / Allow: /` already covers every bot. The named groups document intent, so keep them. **Caveat:** a bot with its own group ignores the `*` group. If you ever add a `Disallow` under `*`, repeat it in every named group.
- `Google-Extended` controls Gemini model training/grounding only. **AI Overviews use normal Googlebot**, so blocking Google-Extended would not remove us from AI Overviews (and we don't block it).
- Add `Perplexity-User` (user-triggered fetches) and `Bingbot` (explicit, because Bing powers ChatGPT search). Optional: `CCBot` (Common Crawl, used in many LLM training sets; allow for visibility).
- Fix the Sitemap line to the apex.

```
User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: https://gloriafitness.at/sitemap.xml
```

### 4.4 llms.txt (update) and llms-full.txt (don't create)
- Honest status: no major engine has confirmed using `llms.txt` (Google said it doesn't). It is cheap, and some agents and tools read it, so we keep it **as a precise fact sheet + link list**.
- **No `llms-full.txt`.** With plain HTML and no build step it would be a hand-maintained duplicate of all pages that drifts out of sync. A stale full-text copy that contradicts the pages is worse than none. Revisit only if a build step is introduced.
- Update it with each wave. The fact block must equal §0.2. Draft:

```markdown
# Gloria Fitness

> Personal Training und Krafttraining in 1050 Wien (Margareten) mit Gloria Jeschko, Sportwissenschafterin (MSc) und Dipl. Fitness- und Personaltrainerin (PFA, 2017). Schwerpunkte: Training bei Rückenbeschwerden, Krafttraining für Frauen, Krafttraining in den Wechseljahren und bei Osteoporose, Krafttraining ab 50, Einstieg ohne Vorerfahrung. Nach Vereinbarung auch im FITINN in der Westfield Shopping City Süd (Vösendorf). Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.

## Fakten
- Trainerin: Gloria Jeschko, Sportwissenschafterin (MSc; Studienschwerpunkte Gesundheitsförderung und Prävention), Dipl. Fitness- und Personaltrainerin (PFA, 2017), selbstständig seit 2019
- Standort: Trainer's Gym, Margaretenstraße 87, 1050 Wien
- Zweiter Trainingsort: FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf; Termine individuell vereinbart; eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten. Gloria ist selbstständig und nicht bei FITINN angestellt.
- Zeiten: Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00
- 1:1 Einzeltermin: 95 € pro 60 Minuten
- 1:1 10er-Block: 850 € (10 × 60 Minuten, 85 € pro Termin), inklusive Trainingsplan in der App
- Semi-Private-Training (Kleingruppe für Frauen): in Planung, Preis auf Anfrage
- Kennenlerngespräch: kostenlos, ca. 15 Minuten, telefonisch
- Alle Preise sind Endpreise; Kleinunternehmerin gem. § 6 Abs. 1 Z 27 UStG, keine USt.
- Kontakt: getfit@gloriafitness.at, +43 680 2188909
- Terminbuchung: https://gloriafitness.at/#termin
- Stand: [TT. Monat JJJJ]

## Training
- [Personal Training in Wien](https://gloriafitness.at/): Angebote, Preise, Über Gloria, Trainingsort, FAQ
- [Preise & Kosten](https://gloriafitness.at/personal-training-kosten-wien): Was kostet ein Personal Trainer in Wien, Rechenbeispiele pro Monat
- [Training bei Rückenschmerzen](https://gloriafitness.at/rueckenschmerzen-training-wien): …
- [Krafttraining für Frauen](https://gloriafitness.at/krafttraining-fuer-frauen-wien): …
- [Wechseljahre & Osteoporose](https://gloriafitness.at/krafttraining-wechseljahre-osteoporose-wien): …
- [Krafttraining ab 50](https://gloriafitness.at/krafttraining-50plus-wien): …
- [Einstieg ohne Erfahrung](https://gloriafitness.at/personal-training-einsteiger-wien): …
- [Personal Training bei der SCS](https://gloriafitness.at/personal-training-scs): … (add this line only once the page is live, D17)

## Ratgeber
- [Übersicht](https://gloriafitness.at/ratgeber)
- [Übungen für den unteren Rücken](https://gloriafitness.at/ratgeber/uebungen-unterer-ruecken): …
- (one line per live article)

## Optional
- [Impressum](https://gloriafitness.at/impressum)
- [Datenschutz](https://gloriafitness.at/datenschutz)
```

### 4.5 Internal linking rules
The IA linking matrix (`specs/_ia.md` §6) is binding. SEO-specific additions:
1. **Anchors:** descriptive and varied, and they contain the target's topic. Use the target's primary keyword as the anchor at least once site-wide, from the most relevant page. Never „hier“, „mehr“ or „klicken“. Never the same anchor text for two different targets.
2. **Ratgeber → landing:** one contextual link in the first third (after the „Kurz gesagt“ box; on YMYL pages after the warning note) + the CTA box to `/<landing>#termin` (D11; no Calendly on Ratgeber pages). Max 2 links to the same landing page.
3. **Landing → Ratgeber:** below the first CTA. 1–3 articles.
4. **Every landing page links to Kosten** with a price anchor („alle Preise und Rechenbeispiele“).
5. **Click depth ≤ 2** from `/` for every page (nav „Training“ submenu, „Preise“, „Ratgeber“, footer).
6. **No orphan pages:** every page has ≥ 3 contextual inbound links besides nav/footer (IA §6.3).
7. Gated pages (Bandscheibe D10, SCS D17): links pointing to them are switched on only when they go live (timeline §1.3, Wave 2 link update). Until then SCS appears as plain text with the FITINN note.
8. **External links:** only sources (§2.6) and the Google Maps place link. No links to competitors.

### 4.6 Image SEO
- [ ] **File names:** lowercase, ASCII, hyphens, German, descriptive. Examples: `gloria-jeschko-kniebeuge-trainers-gym-wien.avif`, `uebung-beckenheben-unterer-ruecken.avif`. No `IMG_1234`, no umlauts (ä→ae, ü→ue, ö→oe, ß→ss).
- [ ] **Alt text:** describe what is visible in one sentence (≤ 125 characters). Name Gloria and the place when they're in the picture („Gloria Jeschko zeigt eine Kniebeuge mit Kurzhantel im Trainer's Gym in Wien“). Exercise images: name the exercise and the position. Decorative images: `alt=""`. No keyword lists.
- [ ] **Placeholders (D2):** neutral images. **Never a stock person presented as Gloria or as a client.** Alt text describes the placeholder truthfully (e.g. „Symbolbild: Kurzhanteln auf einer Trainingsbank“).
- [ ] **Formats:** `<picture>` with AVIF → WebP → JPEG fallback. Responsive `srcset` (480/768/1080/1600 w) + `sizes`. Explicit `width`/`height` on every image (prevents CLS).
- [ ] **Weights:** LCP image ≤ 100 KB on mobile (current JPEGs are 260–380 KB). Content images ≤ 80 KB. Social images 1200×630 ≤ 150 KB.
- [ ] **Loading:** the LCP image gets `fetchpriority="high"` and no lazy loading (preload only on the page where it is the LCP). Everything else `loading="lazy"` + `decoding="async"`.
- [ ] **Firebase cache header:** add `avif|svg|webmanifest` to the long-cache rule. Without fingerprinted file names, 30 days on CSS/JS risks stale styles after deploy: add `?v=YYYYMMDD` to the CSS/JS URLs on each deploy, or fingerprint the files.

### 4.7 Core Web Vitals targets (mobile, field data p75; BRIEF §5)
| Metric | Target |
|---|---|
| LCP | < 2,0 s (4G) |
| INP | < 200 ms |
| CLS | < 0,05 |
| TTFB | < 0,8 s |
| Lighthouse mobile | ≥ 95 in every category, on every template |

Biggest lever: **Calendly loads immediately on every page today** (`main.js` injects `widget.js` at page load). Load it only when `#termin` comes near the viewport (IntersectionObserver, `rootMargin: 600px`) or on CTA click, and keep the reserved height to avoid CLS. Ratgeber pages have no Calendly at all (D11). No web fonts, no new third parties (BRIEF §5). JSON-LD inline is fine (a few KB).

### 4.8 Open Graph and Twitter tags (per page)
| Tag | Rule |
|---|---|
| `og:title` / `twitter:title` | = `<title>` (the brand suffix may be dropped) |
| `og:description` / `twitter:description` | = meta description |
| `og:url` | = canonical (apex) |
| `og:type` | `website` (landing pages, home, hub) · `article` (Ratgeber) + `article:published_time`, `article:modified_time` (ISO, = schema), `article:author` (= `https://gloriafitness.at/#ueber-mich`) |
| `og:image` / `twitter:image` | 1200×630, absolute apex URL, + `og:image:width`/`height`/`og:image:alt`. Default: the existing wordmark `og-image.png`. Target: a topic image per landing page and per article once real photos exist (M2). Placeholders are acceptable at launch. |
| `og:locale` | `de_AT` |
| `og:site_name` | `Gloria Fitness` |
| `twitter:card` | `summary_large_image` |
| 404 | No `og:url` |

### 4.9 404 page
- [ ] Status 404 (verified), `noindex,follow`, no canonical/hreflang/og:url.
- [ ] Links: Startseite · the 6 training pages · Preise · Ratgeber hub + 3 top articles · tel/mail · Kennenlerntermin (`/#termin`).
- [ ] Short friendly line in du form. No search box needed.
- [ ] **Redirects:** keep the existing 301s. If any URL ever changes, add a 301 in `firebase.json`; never let a published URL 404.

### 4.10 Pre-deploy QA (per wave; in addition to the timeline §1.3 gates)
- [ ] `grep -rn "\[PLACEHOLDER\|\[VERIFY\|\[QUELLE\|\[SCS-STANDORT\|www\.gloriafitness" gloriafitness/public` → 0 hits.
- [ ] Rich Results Test and validator.schema.org: 0 errors on each template.
- [ ] Every title ≤ 60 and every meta ≤ 155 characters, all unique; exactly one H1 per page.
- [ ] Canonical = apex URL of the page itself; the sitemap lists exactly the indexable live URLs.
- [ ] FAQ JSON-LD text = visible text (diff check).
- [ ] Prices/address/hours identical on all pages and in schema and llms.txt (grep „95 €“, „850 €“, „Margaretenstraße 87“).
- [ ] Lighthouse mobile ≥ 95 on: home, a landing page, Kosten, the hub, an article, SCS.

---

## 5. Local SEO on-site

### 5.1 NAP block (footer on every page + Anfahrt section)
Character-for-character identical to GBP and directories (timeline §5.3):
```html
<address>
  <strong>Gloria Fitness</strong> · Gloria Jeschko, Sportwissenschafterin (MSc)<br>
  Trainer's Gym, Margaretenstraße 87, 1050 Wien<br>
  Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00<br>
  <a href="tel:+436802188909">+43 680 2188909</a> · <a href="mailto:getfit@gloriafitness.at">getfit@gloriafitness.at</a><br>
  1:1 auch im FITINN, Westfield Shopping City Süd, Vösendorf (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten)
</address>
```
Once the SCS page is live (D17), wrap „im FITINN, Westfield Shopping City Süd, Vösendorf“ in a link to `/personal-training-scs`. The FITINN short-form note stays (legal §5a.3).
```html
```

### 5.2 District terms
- **Primary place terms** (every landing page, natural): „1050 Wien“, „Wien-Margareten“ / „Margareten“, „5. Bezirk“.
- **Nearby districts:** one sentence, **only** in the Anfahrt/Trainingsort section of `/` (and optionally the Kosten FAQ „Wo …“): „Gut erreichbar aus Wieden (1040), Mariahilf (1060) und Meidling (1120).“ No lists of further districts and no district pages.
- **SCS area terms** only on `/personal-training-scs` (+ the one homepage sentence): Vösendorf, Bezirk Mödling, Mödling, Wiener Neudorf, Brunn am Gebirge, Perchtoldsdorf, Wien-Liesing (1230).
- Anchor locality in the H1 or Title of landing pages via „Wien“ or „Wien 1050“. Ratgeber pages have **no** locality in Title/H1 (informational intent); they get the author line with „in Wien“.

### 5.3 Anfahrt section (homepage `#studio`, short version on the SCS page)
Content, in this order:
1. H2 „Trainingsort: Trainer's Gym in Wien-Margareten“ + 40–60-word answer paragraph („Das Training findet im Trainer's Gym in der Margaretenstraße 87 in 1050 Wien statt …“).
2. NAP + hours wording.
3. **Öffis:** `[VERIFY: U4 Pilgramgasse / Kettenbrückengasse, Gehzeit, Buslinien]`.
4. **Auto/Rad:** `[VERIFY: Kurzparkzone/Parkpickerl, Garagen in der Nähe, Radabstellplätze]`.
5. **Eingang:** `[PLACEHOLDER: Eingang/Klingel/Stock]` + a photo of the entrance (shot list).
6. Link „Route in Google Maps öffnen“ → **the GBP place URL** (not the current generic search query; the place URL reinforces the GBP entity). Keep the `directions_click` tracking.
7. One sentence on SCS with the FITINN short-form note; link it to the SCS page only once the page is live (D17).

### 5.4 Embedded map: **No iframe.** Static image + link instead.
| Option | Privacy | Performance | Verdict |
|---|---|---|---|
| Google Maps iframe | Loads Google resources and sets cookies before interaction. That needs consent under DSGVO/TKG and a Datenschutz update; without consent it shows a blank box. | +500 KB–1 MB, third-party JS, hurts LCP/INP, risks Lighthouse < 95 | ✗ |
| Click-to-load iframe (2-click) | OK after click | OK until click | Possible, but more JS and consent copy for little gain. ✗ for now. |
| **Self-hosted static map image + Google Maps place link** | No third-party request | ~30–60 KB AVIF, lazy | **✓ Recommended** |
| Link only | none | best | Acceptable fallback if no map image is ready |

Implementation:
- Render the map once from OpenStreetMap data (crop around Margaretenstraße 87 with a marker) and self-host it as AVIF/WebP with `width`/`height`, `loading="lazy"`.
- **Attribution „© OpenStreetMap-Mitwirkende“** under the image is required by the ODbL. Don't hotlink OSM tile servers, and don't cache Google Static Maps images (Google's terms forbid it).
- Alt text: „Kartenausschnitt: Trainer's Gym, Margaretenstraße 87, 1050 Wien“.
- Wrap the image in the GBP place link.
- Same pattern for SCS (optional). The Datenschutz page needs no change.

### 5.5 Off-site consistency (for the strategist/owner; on-site dependency only)
- The GBP name, category, address, phone and website must equal §0.2/§5.1. **Website link = apex URL.**
- GBP hours = bookable hours with „Termin erforderlich“. If GBP shows full 06–22, the visible wording on the site must still be the owner-approved sentence (no personal-availability claim).
- No second GBP for SCS (§3.7). The service area may list Vösendorf/Mödling if SCS sessions are regular (D4: yes).
- Bing Places and Apple Business Connect with identical NAP (timeline §5.3, Prio 1).

---

## 6. Review rubric (SEO review of each copy deck)

Output file: `reviews/<slug>.seo.md`, using the template in §6.4. I review in this order: gates → scores → line comments. Legal reviews after me and has the veto.

### 6.1 Gates (pass/fail; one fail = „Revise“ regardless of score)
| # | Gate | Check |
|---|---|---|
| G1 | Meta | Title ≤ 60, meta ≤ 155, both unique; primary keyword at the front of the Title |
| G2 | H1 | Exactly one H1, containing the primary or co-primary (as in §1.1) |
| G3 | Ownership | The page doesn't target another page's primary in Title/H1/H2 (§1.0) and answers only the questions it owns (§1.2) |
| G4 | Facts | All facts exactly as in §0.2 (prices, address, hours wording, credentials, phone, the full Kleinunternehmerin note in every price block, the FITINN cost note on every SCS mention); no contradictions with other decks |
| G5 | No inventions | No invented reviews, numbers, testimonials, studies, transport lines, SCS/FITINN details, certificates; unknowns are `[PLACEHOLDER]`/`[VERIFY]`/`[QUELLE]` |
| G6 | Answer-first | Every question H2/H3 is directly followed by a 40–60-word answer paragraph (tolerance 35–70) |
| G7 | Health safety (pre-check of legal B1–B12; legal decides) | No RED phrase from legal §1.2 (incl. meta, alt, schema, anchors); YELLOW only in the safe form; the notes A–I required by legal §2.1 are present and placed per legal §2.3 (and the „page order“ in §2.1 here); excluded ✗ / legal-RED questions are absent |
| G8 | Sources | Health claims have checked sources per §2.6 (YMYL Ratgeber ≥ 3, Wechseljahre LP ≥ 2); none invented; „Quellen“ list present where required |
| G9 | Links | The required links from the IA §6 matrix and §4.5 are present, with descriptive anchors; CTA target correct (Ratgeber → `/<landing>#termin`) |
| G10 | Ratgeber E-E-A-T | Byline + author box with credentials, „Veröffentlicht/Zuletzt aktualisiert“ dates, „Kurz gesagt“ box (Ratgeber only) |
| G11 | No spam | No keyword stuffing (exact primary ≤ ~1/150 words), no district lists, no fake FAQs, no superlatives, no AI filler phrases (§2.8) |
| G12 | Language | de-AT, du, `:innen` (Title/meta exception A7), Austrian terms; short sentences |

### 6.2 Scored items (0 = missing, 1 = weak, 2 = good, 3 = excellent)
| # | Item | 3 looks like |
|---|---|---|
| S1 | Intent match and completeness | Covers all PAA/H2 items assigned in §1.1; the reader needs no other page for this intent |
| S2 | Quotability | Every H2 section stands alone; subjects named; „Auf einen Blick“/„Kurz gesagt“ present and crisp |
| S3 | Concreteness | Numbers, steps, sets × reps, prices, times instead of adjectives |
| S4 | E-E-A-T and first-hand experience | Real statements from Gloria's practice; credentials placed where trust matters; scope statement |
| S5 | Local signals (landing pages) / topical depth (Ratgeber) | Landing: entity anchor sentence, NAP, place terms used naturally, Anfahrt link. Ratgeber: required entities/terms covered, correct terminology |
| S6 | Structure | Logical H2/H3 hierarchy, required tables (§2.4), lists, scannable on mobile |
| S7 | Conversion path | CTA after the first value block and at the end; objections answered; Kosten link |
| S8 | Readability and voice | Warm, plain, short sentences, matches the current site voice |
| S9 | Snippet appeal | Title/meta make you want to click: benefit + proof (MSc, price, free intro call) |
| S10 | Freshness and maintainability | No year in titles, dates are consistent, nothing time-sensitive without a „Stand“ |

**Total: /30.**
- **Approve:** all gates pass and ≥ 24.
- **Approve with minor edits:** all gates pass and 20–23 (edits listed, no new round needed).
- **Revise:** any gate fails, or < 20.

Three rounds maximum (BRIEF §6). After round 3 the coordinator decides.

### 6.3 Reviewer quick checks (≈ 10 min per deck)
1. Count the Title/meta characters; locate the H1.
2. Search the deck for the primary: Title/H1/first 100 words/H2/alt; count the exact repetitions.
3. Check each H2: is it a question? Is the next paragraph 40–60 words and does it answer the question?
4. Grep: „95 €“, „850 €“, „85 €“, „Margaretenstraße 87“, „06:00–22:00“, „MSc“, „Umsatzsteuer“, „Trainer's Gym“.
5. Grep for banned words: beste, garantiert, heilt, schmerzfrei, Therapie, Trainingstherapie (allowed only in legal's negation sentence), Reha, Anamnese, Spezialistin, lösen, sofort, Studien zeigen (allowed only with a link), Wochen (timelines), wie oben, www., FITINN without the cost note.
6. Questions vs the §1.2 registry; links vs IA §6.
7. Read the „Auf einen Blick“/„Kurz gesagt“ box and the first H2 section alone: are they quotable without context?

### 6.4 Review file template (`reviews/<slug>.seo.md`)
```markdown
# SEO review: <slug> · Round <n> · <date>
Verdict: Approve | Approve with minor edits | Revise
Score: <x>/30 · Gates failed: <list or none>

## Gates
| G1 | G2 | G3 | G4 | G5 | G6 | G7 | G8 | G9 | G10 | G11 | G12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ✓ | ✗ | … |

## Scores
S1 _/3 · S2 _/3 · S3 _/3 · S4 _/3 · S5 _/3 · S6 _/3 · S7 _/3 · S8 _/3 · S9 _/3 · S10 _/3

## Must fix (blocking)
1. [Section/line] Problem → concrete fix (with suggested wording)

## Should fix
1. …

## Notes for legal / coordinator
- …
```
