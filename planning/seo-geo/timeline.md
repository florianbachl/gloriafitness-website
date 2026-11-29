# Marketing Strategy & Timeline – gloriafitness.at SEO/GEO Rollout

Author: marketing strategist · Date: 2026-11-28 · Status: recommendation (coordinator decides)
Sources: `BRIEF.md` (facts), `report-full-dump.txt` (all volumes = AT/month), current `gloriafitness/public/*.html`.

---

## 0. Decisions at a glance

| Topic | Recommendation |
|---|---|
| Publishing | Everything in BRIEF §4 ships by **Tue 15.12.2026**. I suggest **two deploys**: Wave 1 on Thu 10.12. (5 money pages), Wave 2 on Tue 15.12. (all the rest). Buffer until Fri 18.12. |
| 3(a) `/personal-training-wien` | **Don't build it.** The homepage stays the head-term page. Review this at day 90 (see §3). |
| 3(b) SCS page | **Don't build it now.** Mention SCS on the homepage (location/FAQ), in GBP and in llms.txt. Build `/personal-training-scs` once the facility name and address are verified (target month 2). |
| Delays | **None for the inventory.** One conditional gate: if Legal has not signed off the Bandscheibe Ratgeber by Fri 18.12., it slips to Mon 11.01.2027. No other page waits on it. |
| Keyword overrides vs. report | Do **not** target „osteoporose spezialist wien“ (390), „osteoporose zentrum/wien“, „medizinisches krafttraining (krankenkasse) wien“, „bodenbeckentraining für frauen“ (1.900, own article later), „schulter übungen“ (880), „trainingsplan muskelaufbau“ (720). Reasons are in §2. |

---

## 1. Production order & timeline (Sat 28.11. – Fri 18.12.2026)

### 1.1 Priority logic
Score = business value (commercial intent × volume × fit with Gloria's offer) × risk (YMYL/legal exposure, fact dependencies).
- **High-value, low-risk** pages go first and ship in Wave 1.
- **High-risk** pages (Wechseljahre/Osteoporose, Osteoporose-Übungen, Bandscheibe) **start drafting on day 1–2**, so they get the most review rounds. They ship in Wave 2.
- Low-value or low-risk pages fill capacity late.

### 1.2 Page order

| # | Page | Value | Risk | Copy start | Copy v1 | SEO → Legal rounds | Owner review | Live |
|---|---|---|---|---|---|---|---|---|
| 1 | `/` Startseite (revise) | A (head terms, GBP target) | low | Mo 30.11. | Di 1.12. | 2.–4.12. (≤2) | Mo 7.12. | **W1 Do 10.12.** |
| 2 | `/personal-training-kosten-wien` (new) | A (weak SERP, CPC 1,5–2,6 €) | low–med (market price comparison → `market-prices.md`) | Mo 30.11. | Di 1.12. | 2.–4.12. | Mo 7.12. | **W1** |
| 3 | `/krafttraining-fuer-frauen-wien` (revise + waitlist) | A (140+210+90, CPC 2,40, reddit demand) | low–med | Mo 30.11. | Mi 2.12. | 3.–5.12. | Mo 7.12. | **W1** |
| 4 | `/krafttraining-wechseljahre-osteoporose-wien` (new) | A (cluster 2.420, rising) | **HIGH (YMYL)** | Mo 30.11. | Mi 2.12. | 3.–10.12. (3) | Fr 11.12. | W2 Di 15.12. |
| 5 | `/ratgeber/training-nach-bandscheibenvorfall` | B (5.270 volume, low conversion) | **HIGHEST (YMYL)** | Di 1.12. | Do 3.12. | 4.–11.12. (3) + Gloria fact check | Fr 11.12. | W2 (gate) |
| 6 | `/ratgeber/osteoporose-uebungen` | B (feeds #4) | **HIGH** | Di 1.12. | Do 3.12. | 4.–10.12. (3) | Fr 11.12. | W2 |
| 7 | `/rueckenschmerzen-training-wien` (revise) | A– | med | Mi 2.12. | Do 3.12. | 4.–5.12. (≤2) | Mo 7.12. | **W1** (Ratgeber links switched on in W2) |
| 8 | `/personal-training-einsteiger-wien` (revise) | B | low | Mi 2.12. | Do 3.12. | 4.–5.12. | Mo 7.12. | **W1** |
| 9 | `/ratgeber/uebungen-unterer-ruecken` | B+ (2.400 head) | med | Mi 2.12. | Fr 4.12. | 5.–9.12. | Fr 11.12. | W2 |
| 10 | `/ratgeber/krafttraining-frauen` | B+ (880 head) | low–med | Mi 2.12. | Fr 4.12. | 5.–9.12. | Fr 11.12. | W2 |
| 11 | `/krafttraining-50plus-wien` (new) | B | med | Do 3.12. | Fr 4.12. | 5.–9.12. | Fr 11.12. | W2 |
| 12 | `/ratgeber/nackenverspannung-uebungen` | B (cluster 5.930) | low–med | Do 3.12. | Mo 7.12. | 8.–10.12. | Fr 11.12. | W2 |
| 13 | `/ratgeber/haltung-verbessern-buerojob` | C (small, KD 0) | low | Mo 7.12. | Mi 9.12. | 9.–10.12. | Fr 11.12. | W2 |
| 14 | `/ratgeber/krafttraining-anfaenger` | C | low | Mo 7.12. | Mi 9.12. | 9.–10.12. | Fr 11.12. | W2 |
| 15 | `/ratgeber` (hub) | infra | low | Mi 9.12. | Do 10.12. | 10.12. | Fr 11.12. | W2 |
| 16 | impressum/datenschutz (NAP), 404, sitemap.xml, llms.txt, schema | infra | low | Dev, from 28.11. | – | Legal: datenschutz | – | W1 + W2 |

### 1.3 Calendar

| Dates | Milestones |
|---|---|
| **Sa 28.11. – Mo 30.11.** | Phase 1 deliverables (timeline, specs, SEO and legal guidelines, legal audit of live copy). Dev builds the foundation: shared header/footer/NAP, schema graph, Ratgeber article template, hub template. **Gloria interview (30 min, by Di 1.12.)**: her real approach for Osteoporose, Wechseljahre, Bandscheibe and 50+, plus anonymised typical client situations. This is first-hand experience for E-E-A-T. It is the most important input for pages #4, #5, #6 and #11. |
| Mo 30.11. – Fr 4.12. | Copy v1 for #1–#11. SEO review, then Legal review, round 1 for Wave 1 pages. |
| Sa 5.12. | Wave 1 copy final (round 2 done). |
| **Mo 7.12.** | **Owner review slot 1**: Wave 1 pages (#1, #2, #3, #7, #8). |
| Di 8.12. | **Feiertag (Mariä Empfängnis).** Plan no owner or Gloria tasks for this day. |
| Mi 9.12. – Do 10.12. | Dev implements Wave 1, then coordinator QA. **Deploy Wave 1 on Thu 10.12.** Submit the sitemap in GSC and request indexing for 5 URLs. Gloria updates the GBP website link and services. |
| Mo 7.12. – Do 10.12. | Copy for #12–#15. Round 3 for the YMYL pages (#4, #5, #6). |
| **Fr 11.12.** | **Owner review slot 2**: all Wave 2 pages. **Legal sign-off gate for #5 Bandscheibe.** |
| Mo 14.12. | Dev implements Wave 2, then QA. |
| **Di 15.12.** | **Deploy Wave 2.** Request indexing at about 10 URLs per day over 2 days (GSC quota). Update llms.txt and the internal links in Wave 1 pages. |
| Mi 16.12. – Fr 18.12. | Buffer and fixes. **Hard deadline Fr 18.12.** If #5 has no legal sign-off by then, it moves to Mo 11.01.2027 and goes live alone. |

**Why two waves and not one big bang:** the money pages get indexed about 5 days earlier, ahead of the January peak. Wave 1 also tests the shared template and schema on 5 pages before 10 more reuse them. The risky pages are not rushed to match the easy ones. If the coordinator wants a single deploy, use Tue 15.12. Nothing else changes.

**QA gates before each deploy (non-negotiable):**
- `grep -r "\[PLACEHOLDER\|\[VERIFY\|\[SCS-STANDORT" gloriafitness/public` returns 0 hits. No visible placeholder text goes live. Image placeholders must be real neutral images with proper alt text.
- Legal sign-off is recorded in `reviews/<slug>.legal.md`.
- Lighthouse mobile ≥ 95 on every new template.

### 1.4 Delay assessment
- **Bandscheibe Ratgeber:** no delay by default, but it has the worst risk/return in the set. Most of its volume is diagnosis or symptom intent („was ist…“, „wie fühlt sich…“, Schmerzmittel, Matratze), which Gloria must not answer. The scope must stay narrow: training **after** medical clearance. The gate is above. Shipping it late costs little because it barely drives bookings.
- **Everything else:** I found no compelling reason to delay anything.

---

## 2. Final keyword-to-URL mapping

### 2.1 Cannibalization rules (binding for copy & SEO review)
1. **Modifier rule.** Queries with *wien / trainer(in) / kosten / preis / district / in der nähe* belong to **landing pages**. Queries with *übungen / trainingsplan / wie oft / zuhause / was ist* belong to the **Ratgeber**.
2. **One primary per URL.** Each primary keyword appears in the Title and H1 of exactly one URL. Other pages may mention it in body text, and their link to the owner page should use that primary (or close to it) as anchor text.
3. **Homepage vs. landing pages.** The homepage gets one teaser card per focus topic plus a link. It has no H2 that uses a niche primary (e.g. no H2 „Krafttraining für Frauen in Wien“). Prices stay on the homepage, but the word „Kosten“ stays out of the homepage Title, H1 and H2s. The pricing block links to the Kosten page. The Einsteiger H2 „Was kostet der Einstieg?“ should become a short paragraph that links to the Kosten page.
4. **Frauen vs. Wechseljahre vs. 50plus.**
   - Frauen = women of any age, the female-trainer angle, the semi-private group.
   - Wechseljahre/Osteoporose = hormonal transition and bone health. This includes all *„frauen ab 40/50“* queries.
   - 50plus = age-driven and gender-neutral: *senioren, im alter, ab 60/70, ältere*. „fitnessstudio für ältere frauen wien“ goes here.
5. **Rücken cluster split.**
   - Landing = training *service* in Wien.
   - unterer Rücken = lower back / LWS exercises.
   - Haltung = upper back and office posture („oberer rücken übungen“ moves here).
   - Nacken = neck / HWS.
   - Bandscheibe = after diagnosis and medical clearance only.
6. **Ratgeber → landing.** Every Ratgeber article links to exactly one *primary* landing page (contextual link plus CTA box), and optionally to one sibling article.

### 2.2 Mapping

| URL | Primary keyword | Secondary keywords (volume) | Intent |
|---|---|---|---|
| `/` | **personal trainerin wien** / personal trainer wien (390 / 1.000 – one target; Google treats them as near-identical) | personal training wien (390), fitnesstrainerin wien (1.300, KD 29), personal fitness trainer wien / personal fitness coach wien (synonyms of the 1.000), fitness coach wien (70), fitnesstrainer wien (70), krafttraining wien (70), personal training in der nähe (30), + local modifiers: *1050, Margareten, nähe 1040/1060/1120* | Commercial-local (transactional) |
| `/personal-training-kosten-wien` | **personal trainer kosten wien** (40) + head „personal trainer kosten“ (110) | was kostet ein personal trainer (40), personal training wien preise (20), personal trainer preise (20), personal trainer kosten pro monat (20), personal trainer kosten pro stunde (10), personal training kosten (10) | Commercial investigation |
| `/krafttraining-fuer-frauen-wien` | **krafttraining für frauen wien** (90) + co-primary **personal trainer wien frauen** (140, CPC 2,40) | frauen fitness wien (210), personal trainer frau / frauen (30), personal training frauen wien (10, CPC 3,26), fitness nur für frauen wien (20), damen fitness wien (10), semi personal training / kleingruppe frauen wien (10) | Commercial-local |
| `/rueckenschmerzen-training-wien` | **rückentraining wien** (40, CPC 2,03) + „training bei rückenschmerzen wien“ | krafttraining bei rückenschmerzen, krafttraining rücken (50), rückentraining fitnessstudio (90), rücken training gym (90), rückenschmerzen wien (50), kreuzschmerzen training (10), personal trainer rücken wien | Commercial, problem-aware |
| `/personal-training-einsteiger-wien` | **personal training für anfänger wien** (low volume; conversion page) | personal training anfänger, personal trainer für anfänger, fitnessstudio anfänger (10), wiedereinstieg krafttraining, krafttraining ohne vorerfahrung | Commercial |
| `/krafttraining-wechseljahre-osteoporose-wien` | **krafttraining osteoporose** (210, rising) + Wien | krafttraining wechseljahre (20), krafttraining für frauen ab 50 (110), krafttraining frau ab 50 (40), krafttraining frauen ab 40 (50), osteoporose training (70), welches krafttraining bei osteoporose (20), osteoporose turnen wien (30), krafttraining für frauen in den wechseljahren (10) | Mixed: informational-first, then commercial |
| `/krafttraining-50plus-wien` | **krafttraining für senioren wien** (50) | fitnessstudio für senioren wien (90), fitnessstudio für ältere frauen wien (170), fitness für senioren wien (30), krafttraining senioren (110), krafttraining im alter (90), krafttraining ab 50 (30), krafttraining ab 60 (trainingsplan 70), fitnesstrainer für senioren (20), personal training senioren (10) | Commercial-local |
| `/ratgeber` | – (hub; no target keyword) | brand + „ratgeber krafttraining rücken“ | Navigational/internal |
| `/ratgeber/uebungen-unterer-ruecken` | **übungen unterer rücken** (2.400, KD 0) | untere rückenschmerzen übungen (590), rücken übungen (590), unterer rücken training (390), rückenstrecker übungen (390), rückenschmerzen übungen (390), übung gegen rückenschmerzen (260), kreuzschmerzen übungen (170) | Informational |
| `/ratgeber/nackenverspannung-uebungen` | **nackenverspannung übungen** (320 + variants à 260) | nacken schmerzen übungen (480), verspannter nacken übungen (260), nacken training (210), steifer nacken übungen (170), übungen schulter-nacken (110), übungen für den nacken (110), halswirbelsäule übungen (1.000 – test as secondary; gets its own article if GSC shows no traction by month 3) | Informational |
| `/ratgeber/krafttraining-frauen` | **krafttraining für frauen** (880) | krafttraining frau (260), krafttraining frauen zuhause (320), krafttraining frauen anfänger (40), krafttraining frauen trainingsplan (50), wie oft krafttraining frau (30), krafttraining frauen vorher nachher (30–50; answer with a realistic timeline, no photos or promises), was bewirkt krafttraining bei frauen (20) | Informational |
| `/ratgeber/osteoporose-uebungen` | **osteoporose übungen** (170) | osteoporose übungen für zuhause (110), krafttraining osteoporose übungen (70), übungen gegen osteoporose (30), osteoporose übungen für senioren (30), osteoporose gymnastik (30), sturzprophylaxe übungen (10) | Informational (YMYL) |
| `/ratgeber/krafttraining-anfaenger` | **krafttraining anfänger** (volume sits in the secondaries) | wie oft krafttraining in der woche (170), krafttraining grundübungen (140), trainingsplan anfänger fitnessstudio (70), wie oft krafttraining (70), trainingsplan krafttraining (50), krafttraining zu hause trainingsplan (40) | Informational |
| `/ratgeber/haltung-verbessern-buerojob` | **übungen aufrechte haltung** (70, KD 0) | oberer rücken übungen (320, moved here from the unterer-Rücken article), gerade haltung übungen (40), bessere haltung übungen (40), haltung verbessern übungen (20), rückenschmerzen bürojob | Informational |
| `/ratgeber/training-nach-bandscheibenvorfall` | **übungen nach bandscheibenvorfall** / training nach bandscheibenvorfall (40 each) | bandscheibenvorfall welche übungen (1.000), übungen für bandscheibenvorfall (1.000), bandscheibenvorfall übungen lws (390), hws übungen bandscheibenvorfall (320), krafttraining mit bandscheibenvorfall, welche geräte im fitnessstudio bei bandscheibenvorfall (PAA) | Informational (YMYL) |

### 2.3 Deliberately excluded (with reason)
- **„osteoporose spezialist wien“ (390), „osteoporose zentrum wien“, „osteoporose wien“:** searchers want a doctor or clinic. Targeting them implies a medical-specialist claim. Legal risk and wrong intent.
- **„medizinisches krafttraining (krankenkasse) wien“:** Medizinische Trainingstherapie is a regulated health service in AT. Gloria studied MTT content but must not imply she provides it, or that health insurance reimburses her. Legal to confirm.
- **„bodenbeckentraining für frauen“ (1.900):** a distinct intent (pelvic floor, often postpartum, physio-adjacent) that would dilute the Frauen article. It becomes its own article in month 3 (§7).
- **„schulter übungen“ (880), „nacken muskeln“ (480), „trainingsplan muskelaufbau“ (720):** gym, anatomy or bodybuilding intent. Low conversion.
- **Wechseljahre medical FAQs** („wie lange dauern wechseljahre“, Calcium, Haarausfall) and **Bandscheibe diagnosis, symptom, Schmerzmittel and Matratze questions:** outside a trainer's competence.
- **„Fitness / Studio Wien“ cluster (19.990):** navigational searches for gyms. Gloria is not a gym. The only exceptions are the senioren and frauen terms mapped above.
- **„frauen-fitnessstudio“ (210):** do not claim a women-only studio.

---

## 3. Open decisions

### 3(a) `/personal-training-wien` vs. homepage as head-term page → **Homepage. No separate page.**
Rationale:
1. **Authority and local signals are concentrated on `/`.** It is the GBP website link, the target of all NAP citations, and the URL that collects whatever backlinks exist. For „personal trainer wien“ the Local Pack (rank 1–3) carries the most value, and the Local Pack is driven by GBP plus the linked URL.
2. **Same intent means cannibalization.** „personal trainer wien“, „personal training wien“ and „personal trainerin wien“ have one intent. On a small domain, two URLs for them split signals and Google rotates between them.
3. **The homepage already fits.** Title „Personal Trainerin Wien 1050“ and H1 „Personal Trainerin in Wien 1050“ are aligned. The report says „nur nachschärfen“. A new page would be a near-duplicate.
4. **Saves capacity** in a 3-week sprint for pages with unique intent.

**Revisit at day 90:** consider a dedicated page only if (i) `/` ranks top 10 for niche and brand queries but stays below position 20 for „personal trainer(in) wien“, **and** (ii) the SERP shows competitors' dedicated service pages beating homepages. If both hold, A/B-test by moving the service detail to `/personal-training-wien` and slimming the homepage.

### 3(b) SCS location page → **Not now. Build `/personal-training-scs` once facts are verified (target: month 2).**
Rationale:
1. **No verifiable address** (`[SCS-STANDORT]`). A location page without a real facility name and address is a thin or doorway page. It cannot carry LocalBusiness schema and cannot get its own GBP. Placeholders may not go live.
2. **Small demand:** „personal trainer mödling“ is 50/Mo (KD 13). The report shows no measurable volume for „SCS“ or „Vösendorf“.
3. **We can capture most of the value without a page.** Add one honest sentence on the homepage location section and in the FAQ: *„1:1-Termine sind regelmäßig auch bei der Shopping City Süd (Vösendorf) möglich – praktisch aus Mödling und dem Süden Wiens. Frag mich im Kennenlerngespräch.“* Also mention it on the Kosten page (verified 29.11.: same prices as in Wien, plus the client's own FITINN pass) and in llms.txt (already there).

**Trigger to build:** Gloria confirms the facility name, address, regular days and any price difference. If she confirms **by Sat 5.12.**, the page can still join Wave 2 as a lean page (primary „personal trainer mödling“ / „personal training scs vösendorf“). Otherwise it ships in January.

---

## 4. Positioning & messaging

### 4.1 Pillars
| # | Pillar | Core message (de-AT, du) | Where it leads |
|---|---|---|---|
| 1 | **Fachlich fundiert** | „Training mit Plan und Begründung – von einer Sportwissenschafterin mit Schwerpunkt Prävention und Rehabilitation.“ | Rücken, Wechseljahre/Osteoporose, 50+, Bandscheibe |
| 2 | **Von einer Frau, für Frauen – in jeder Lebensphase** | „Kraft, starke Knochen und Selbstvertrauen – von 25 bis 75.“ | Frauen, Wechseljahre/Osteoporose, Semi-Private |
| 3 | **Ohne Druck, ab null** | „Du musst nicht fit sein, um anzufangen. Wir starten dort, wo du stehst.“ (Studio-Scheu, Wiedereinstieg, Beschwerden: „Kraft statt Schonhaltung“) | Einsteiger, 50+, Rücken |
| 4 | **Transparent & nah** | „Klare Preise, 1050 Margareten (und SCS), täglich 6–22 Uhr nach Vereinbarung, erstes Gespräch kostenlos.“ | Startseite, Kosten |

### 4.2 Proof-point inventory
| ✅ May claim (verified) | ❌ Must not claim / placeholder only |
|---|---|
| Sportwissenschafterin (MSc). Study focus: Gesundheitsförderung, Prävention, Rehabilitation. Medizinische Trainingstherapie was **part of the studies** (wording: „im Studium“). | „Trainingstherapeutin“, „Physiotherapie“, „Therapie“, „medizinisches Training“, „Osteoporose-Spezialistin“ |
| Dipl. Fitness- und Personaltrainerin (PFA), 2017 | Other certifications or memberships |
| Selbstständig seit 2019 | „Über X Kund:innen“, success rates, before/after results |
| Erfahrung Therme Wien Fitness 2022–2023; Praktika in Reha-Zentren | Testimonials, review counts, star ratings → `[PLACEHOLDER]` until real |
| Weibliche Trainerin (relevant for women-for-women) | „Schmerzfrei“, „heilt“, „Knochendichte steigt garantiert“, hormonal effects stated as fact |
| Prices: 95 €/60 min; 10er-Block 850 € (85 €/Termin) incl. Trainingsplan in der App, valid 1 year, free cancellation up to 48 h, no refunds. No USt (Kleinunternehmerin), so these are final prices. SCS: same prices, plus the client's own FITINN pass. Rechenbeispiel 1×/Woche ≈ 4,3 × 85 € ≈ 370 €/Monat. | Krankenkassen-Zuschuss (unknown) |
| Trainer's Gym, Margaretenstraße 87, 1050. Studio open daily 06–22; training by appointment. | Public transport lines (`[VERIFY]` until the coordinator confirms) |
| SCS 1:1 offered regularly | SCS facility name and address |
| Kennenlerngespräch: free, approx. 15 min, by phone | Semi-Private start date or price („in Planung, Preis auf Anfrage“) |
| Market context **only as in `market-prices.md` §4**: own survey of 9 Vienna providers' published prices (Einzeltermin approx. 80–180 €, median approx. 110 €; 10er approx. 60–130 €/Termin) plus the Superprof Ø of approx. 50 €/h (re-verify). Add „Stand: November 2026“ and a source note. Legal approves the wording. The old „Studios 80–120 €“ had no source and is withdrawn. | Naming or disparaging competitors |

### 4.3 CTAs per page type
| Page type | Primary CTA | Secondary CTA | Note |
|---|---|---|---|
| Startseite | „Kostenloses Kennenlerngespräch buchen (15 min)“ → `#termin` (Calendly) | Anrufen / E-Mail; Semi-Private „Auf die Warteliste“ | Topic cards link to the landing pages |
| Service landing (Frauen, Rücken, Einsteiger, W/O, 50+) | Same, with a topic-specific label (e.g. „Kennenlernen: Training in den Wechseljahren“) → on-page `#termin` | Link to the Kosten page; phone | Frauen page: Semi-Private waitlist as a **co-CTA** block |
| Kosten | „Kostenlos klären, welches Paket passt“ → `#termin` | „Einzeltermin vs. 10er-Block“ anchor; phone | Highest buying intent. Put the CTA after the price table and at the end. |
| Ratgeber article | CTA box: „Unsicher, welche Übungen für dich passen? Kostenloses Kennenlerngespräch“ → **`/<matching-landing>#termin`** | Contextual link to the matching landing page | **Recommendation: no Calendly embed on Ratgeber pages.** It saves performance budget and passes link equity to the landing pages. |
| Ratgeber hub | Links to articles | Kennenlerngespräch | – |

**Semi-Private waitlist (women).** Keep the honest status: „in Planung, Preis auf Anfrage“. The mechanism must not add a new third party:
1. Preferred: Gloria creates a separate Calendly event type, „Warteliste Frauen-Kleingruppe (kurzes Telefonat)“. This reuses the existing Calendly embed and consent.
2. Fallback: `mailto:getfit@gloriafitness.at?subject=Warteliste%20Frauen-Kleingruppe`.

Track it as `cta_click` with `position: "waitlist-semi"`. Copy hook: „Trag dich unverbindlich ein – du erfährst als Erste, wann die Gruppe startet.“ Reuse the reddit insight: women actively look for a female trainer.

---

## 5. Off-site-Checkliste für Gloria (sie setzt um)

### 5.1 Google-Unternehmensprofil (GBP)
- [ ] **Name:** exakt „Gloria Fitness“. Keine Keywords anhängen (z. B. *nicht* „Gloria Fitness Personal Trainerin Wien“). Das verstößt gegen die Google-Richtlinien und riskiert eine Sperre.
- [ ] **Hauptkategorie:** „Personal Trainer“. **Weitere:** nur passende, z. B. „Fitnessprogramm“ bzw. „Fitnesstrainer“ (genaue Bezeichnung im GBP prüfen). **Nicht** „Fitnessstudio“ oder „Physiotherapeut“.
- [ ] **Adresse:** Trainer's Gym, Margaretenstraße 87, 1050 Wien, identisch mit der Website. Optional Einzugsgebiet ergänzen (Vösendorf/Mödling), aber nur, wenn SCS-Termine wirklich regelmäßig stattfinden.
- [ ] **Öffnungszeiten:** die Zeiten, in denen du tatsächlich Termine anbietest (max. täglich 06–22). Attribut „Termin erforderlich“ bzw. „Nur nach Vereinbarung“ setzen.
- [ ] **Website-Link mit UTM:** `https://www.gloriafitness.at/?utm_source=google&utm_medium=organic&utm_campaign=gbp`. **Termin-Link:** `https://www.gloriafitness.at/?utm_source=google&utm_medium=organic&utm_campaign=gbp-termin#termin`
- [ ] **Telefon:** +43 680 2188909 (identisch überall).
- [ ] **Beschreibung** (keine Preise, keine Links, max. 750 Zeichen). Vorschlag:
  > Gloria Fitness ist Personal Training mit Gloria Jeschko, Sportwissenschafterin (MSc) und Dipl. Fitness- und Personaltrainerin. Ich trainiere mit dir 1:1 im Trainer's Gym in Wien Margareten (1050) und regelmäßig auch bei der Shopping City Süd. Meine Schwerpunkte: Krafttraining für Frauen, Training bei Rückenschmerzen, Krafttraining in den Wechseljahren und bei Osteoporose, Krafttraining ab 50 und der Einstieg ohne Vorerfahrung. Du bekommst einen Plan, der zu deinem Alltag passt, und Betreuung ohne Druck. Das erste Kennenlerngespräch (ca. 15 Minuten, telefonisch) ist kostenlos.
- [ ] **Leistungen** (je mit Kurzbeschreibung und Preis, wo bekannt): 1:1 Personal Training (95 €/60 min) · 10er-Block (850 €, inkl. Trainingsplan in der App) · Kostenloses Kennenlerngespräch · Krafttraining für Frauen · Training bei Rückenschmerzen · Krafttraining in den Wechseljahren & bei Osteoporose · Krafttraining ab 50 / für Senior:innen · Personal Training für Einsteiger:innen · Frauen-Kleingruppe (Warteliste, Preis auf Anfrage).
- [ ] **Attribute:** „Von Frauen geführt“ (wenn du das möchtest), „Termin erforderlich“, „Online-Terminvereinbarung“. Barrierefreiheit nur angeben, wenn sie im Trainer's Gym geprüft ist.
- [ ] **Fotos** (keine Stockfotos):
  - Start: Logo, Titelbild, 2–3 Porträts, 3–5 Trainingsfotos im Studio (nur mit schriftlicher Einwilligung der Kund:innen), Eingang Margaretenstraße 87 von außen (hilft beim Finden), Studio innen.
  - Danach: 2 neue Fotos/Kurzvideos pro Monat.
- [ ] **Beiträge:** **wöchentlich Dez.–März** (Saisonpeak), danach alle 2 Wochen. Themenplan:
  - jede neue Seite = 1 Beitrag mit Link (Dez.)
  - „Jänner-Start ohne Druck“ (Ende Dez./Anfang Jän.)
  - Warteliste Frauen-Kleingruppe
  - je 1 Tipp aus einem Ratgeber-Artikel
  - Frühjahrsstart (Ende Feb.)
  - Welt-Menopause-Tag (18.10.), Weltosteoporosetag (20.10.)
- [ ] **Fragen & Antworten:** Wenn die Funktion in deinem Profil noch verfügbar ist, 5 echte Häufig-gefragt-Fragen transparent als Inhaberin stellen und beantworten:
  - Brauche ich Vorerfahrung?
  - Was kostet ein Termin?
  - Trainierst du auch bei der SCS?
  - Ist das Kennenlernen kostenlos?
  - Trainierst du auch Frauen in den Wechseljahren?

  Wenn Google Q&A ersetzt hat: dieselben Inhalte in Beiträge und Leistungen übernehmen.
- [ ] **Monatlich:** Statistiken notieren (Anrufe, Website-Klicks, Routenanfragen, Suchbegriffe) → an Florian.

### 5.2 Bewertungen sammeln (Ziel: 20+ in 6 Monaten ≈ 1 pro Woche)
**Ablauf:**
1. **Startaktion (Dez.):** Alle aktuellen und ehemaligen Kund:innen der letzten 2 Jahre persönlich anschreiben. **Alle, nicht nur die zufriedensten.** Selektives Fragen („Review Gating“) ist laut Google verboten.
2. **Laufend:** Nach dem 4. Termin bzw. am Ende eines 10er-Blocks erst persönlich im Training fragen, dann am selben Tag den Link schicken (WhatsApp/SMS/E-Mail).
3. Link: im GBP unter „Rezensionen anfordern“ den Kurzlink kopieren und als `[GBP-BEWERTUNGSLINK]` einsetzen.
4. **Maximal 1 Erinnerung** nach 5–7 Tagen. Danach nicht mehr nachfragen.
5. **Keine Gegenleistung** (kein Rabatt, keine Gratiseinheit). Das ist bei Google verboten.
6. **Jede Bewertung binnen 48 h beantworten.** In der Antwort **nie Gesundheitsdetails** nennen oder bestätigen (Datenschutz, Gesundheitsdaten). Auf negative Bewertungen sachlich und kurz antworten und das Gespräch anbieten.

**Vorlage – Bitte (nach dem Training):**
> Hallo [Vorname], danke dir für die letzten Wochen – es macht mir richtig Freude, mit dir zu trainieren!
> Ich hätte eine kleine Bitte: Magst du mir eine kurze Google-Bewertung schreiben? Das dauert 1–2 Minuten und hilft anderen, die gerade eine Trainerin suchen, sehr bei der Entscheidung.
> Hier ist der direkte Link: [GBP-BEWERTUNGSLINK]
> Schreib einfach ehrlich, wie das Training für dich ist – zum Beispiel, wie du gestartet bist oder was dir gefällt. Gesundheitliche Details musst du natürlich nicht erwähnen.
> Danke dir und bis [Tag]!
> Gloria

**Vorlage – Erinnerung (einmalig, nach 5–7 Tagen):**
> Hallo [Vorname], nur eine kurze Erinnerung an die Google-Bewertung – falls du Zeit und Lust hast: [GBP-BEWERTUNGSLINK]. Wenn nicht, ist das natürlich völlig okay. Liebe Grüße, Gloria

**Vorlage – Antwort auf eine Bewertung:**
> Danke dir, [Vorname]! Es freut mich sehr, dass dir das Training Spaß macht. Ich freue mich auf die nächsten Einheiten mit dir. Gloria

### 5.3 NAP-Einträge (überall exakt gleich)
**NAP-Block:** Gloria Fitness · Gloria Jeschko · Trainer's Gym, Margaretenstraße 87, 1050 Wien · +43 680 2188909 · getfit@gloriafitness.at · https://www.gloriafitness.at

| Prio | Plattform | Warum |
|---|---|---|
| 1 | Google-Unternehmensprofil | Local Pack |
| 1 | **Apple Business Connect** (Apple Maps) | iPhone-/Siri-Suchen |
| 1 | **Bing Places** | Bing speist ChatGPT-/Copilot-Suche (GEO) |
| 1 | Trainer's Gym Website (Trainer:innen-Liste mit Link) | Relevanter lokaler Backlink |
| 2 | herold.at | Größtes AT-Verzeichnis, rankt bei „personal training kosten“ |
| 2 | stadtbranche.at | Rankt bei Kostenfragen |
| 2 | superprof.at | Rankt bei „personal trainer wien“, Preisvergleich |
| 2 | starofservice.at | Im Report genannt |
| 3 | firmenabc.at, cylex.at, tupalo.at | Zusätzliche Zitierungen |
| 3 | WKO Firmen A–Z | Nur falls WKO-Mitgliedschaft besteht |
| 3 | Instagram/Facebook/LinkedIn-Bio | Gleiche Schreibweise, Link zur Website |

Bestehende Einträge mit alter oder abweichender Adresse oder Telefonnummer korrigieren.

### 5.4 Reddit r/wien (ehrlich, kein Astroturfing)
Warum: Der r/wien-Thread „Trainerin speziell für Frauen“ steht organisch auf Platz 3 bei „personal trainer wien“. Reddit-Threads werden außerdem von KI-Antworten stark zitiert.

**Regeln:**
- Nur **eigener Account** unter eigenem Namen bzw. als Gloria Fitness erkennbar. **Immer offenlegen**, dass du Trainerin bist.
- **Keine** Zweitaccounts, keine Freund:innen oder Kund:innen bitten, dich zu empfehlen oder hochzuvoten, keine bezahlten Posts.
- Subreddit-Regeln zu Eigenwerbung vorher lesen.
- Faustregel: 9 von 10 Beiträgen nur hilfreich, ohne Link. Einen Link nur, wenn jemand ausdrücklich eine Empfehlung sucht.
- Passende Threads: Trainerin gesucht, Rückenschmerzen und Bürojob, Studio-Angst, Krafttraining in den Wechseljahren.
- Den bestehenden Thread nur beantworten, wenn er noch offen und nicht archiviert ist. Kritik nicht löschen lassen und nicht wegdiskutieren.

**Beispielantwort:**
> Offenlegung: Ich bin selbst Personal Trainerin (Sportwissenschafterin) in 1050 – nimm meinen Tipp also mit diesem Hintergrund.
> Worauf ich bei der Suche achten würde, egal bei wem: 1) Ausbildung (Studium oder anerkanntes Diplom), 2) Erfahrung mit deinem Thema (z. B. Einstieg, Rücken, Wechseljahre), 3) ein kostenloses Erstgespräch, in dem du merkst, ob die Chemie passt, 4) ein klarer Plan statt zufälliger Workouts, 5) transparente Preise.
> Wenn du magst, kannst du mir auch gern schreiben – sonst viel Erfolg bei der Suche!

### 5.5 Optional (ethische Verlinkung, ab Jänner)
- Kooperationen mit Physiotherapie- oder Arztpraxen in 1050 und Umgebung: gegenseitige Empfehlung, Eintrag auf deren Website.
- Lokale Presse (meinbezirk.at Margareten): Thema „Krafttraining in den Wechseljahren“.
- Wiener Frauen- und Menopause-Events (z. B. MenoDay Wien, laut Report).

---

## 6. KPIs & measurement

### 6.1 Setup (coordinator/dev; day 0 = Thu 10.12.)
- **GSC:** domain property. Submit sitemap at W1 and W2. Request indexing per URL (quota approx. 10/day). Create **page groups via regex filters**: `Startseite`, `Landing` (`-wien$`), `Kosten`, `Ratgeber` (`/ratgeber/`). Create **query groups**:
  - Head: `personal trainer(in)? wien|personal training wien|fitnesstrainerin`
  - Frauen
  - Rücken
  - Osteo/Wechseljahre
  - 50+
  - Kosten
  - Brand: `gloria`
- **Record a baseline on 10.12.** (last 28 days: clicks, impressions, position per group) in `decisions.md`.
- **PostHog** (consent-gated; existing events: `cta_click{position}`, `calendly_loaded`, `calendly_event_scheduled`, `phone_click`, `mail_click`, `directions_click`, `faq_open`, UTM capture):
  - **Funnel:** `$pageview` (entry page) → `cta_click` → `calendly_loaded` → `calendly_event_scheduled`, broken down by entry pathname and `utm_campaign`/`$referring_domain`.
  - **Positions:** a consistent `data-pos` scheme on all new pages (`hero`, `book`, `ratgeber-cta`, `kosten-table`, `waitlist-semi`).
  - **AI referrals:** a trend of pageviews where `$referring_domain` is in chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com, claude.ai.
  - **GBP traffic:** `utm_campaign = gbp | gbp-termin`.
- **Consent-independent ground truth (important):** add a required Calendly invitee question, „Wie bist du auf mich aufmerksam geworden?“, with options Google-Suche / Google Maps / ChatGPT o. ä. / Empfehlung / Instagram / Reddit / Sonstiges. PostHog will undercount because of consent. Calendly answers plus Gloria's own notes are the booking KPI of record.
- **GEO panel (monthly, 15 min):** run 8 fixed prompts in ChatGPT, Perplexity, Gemini and Google AI Overviews and record whether Gloria Fitness is mentioned or cited. Prompts:
  - „Personal Trainerin Wien für Frauen“
  - „Krafttraining Osteoporose Wien“
  - „Was kostet ein Personal Trainer in Wien“
  - „Rückentraining Wien Personal Trainer“
  - „Krafttraining ab 50 Wien“
  - „Personal Trainer 1050“
  - „Personal Trainer Mödling SCS“
  - „Trainerin Wechseljahre Wien“
- Note: FAQPage rich results are limited to authoritative government and health sites since 2023, so they are **not** a KPI. FAQ schema is kept for clarity and GEO.

### 6.2 Targets (KD 0–20 market, small domain, solo trainer)
| KPI | Day 30 (~10.01.) | Day 90 (~10.03., before March peak) | Day 180 (~10.06.) |
|---|---|---|---|
| Indexed URLs (of 15) | 15/15 | 15/15 | 15/15 (+ new) |
| GSC impressions (site, 28 days) | ≥ 2× baseline | ≥ 5× baseline | ≥ 10× baseline |
| Organic clicks / month | 50–150 | 150–400 | 600–1.500 (Ratgeber-driven) |
| Top-10 rankings | Brand + long-tail with district / „kosten wien“ | „personal trainer wien frauen“, „krafttraining für frauen wien“, „rückentraining wien“, „personal trainer kosten wien“, „krafttraining osteoporose (wien)“ | + „personal trainerin wien“ organic top 10; „übungen unterer rücken“ and „krafttraining für frauen“ top 20 |
| Local Pack (searcher in 1050/1040/1060) | Visible for „personal trainerin 1050“ | Top 3 for „personal trainerin wien“ near 1050 | Top 3 for „personal trainer wien“ near 1050; stretch: city-wide top 3 (competitors have 13–112 reviews) |
| Google reviews (new) | ≥ 5 | ≥ 12 | ≥ 20 (avg ≥ 4,8) |
| GBP: website clicks + calls / month | Baseline × 1,5 | Baseline × 2,5 | Baseline × 4 |
| Kennenlerngespräche from organic + GBP + AI / month (Calendly question) | 2–4 | 4–8 | 8–15 |
| Landing session → `calendly_event_scheduled` (consented users) | measure | ≥ 2 % | ≥ 3 % |
| Semi-Private waitlist sign-ups (cumulative) | ≥ 3 | ≥ 8 (enough to schedule a first group) | Group launched |
| GEO panel: prompts mentioning Gloria | 0–1/8 | 2/8 | 4/8 |

**Review cadence:** weekly 15-min check (GSC + PostHog + reviews) in Dec–Mar, then every 2 weeks. A monthly 1-page report goes to Florian and Gloria.

---

## 7. Post-launch roadmap (months 2–6)

| Month | Content & on-site | Off-site / measurement |
|---|---|---|
| **M2 – Jänner 2027** | Ship Bandscheibe if it was gated (11.01.). **SCS page** if facts are confirmed. Replace placeholder images with real photos (shot list). Fix CTR: rewrite titles and meta descriptions for pages with impressions but CTR < 2 %. Add testimonials only with written consent and no health details. | Daily GBP check in the January peak, weekly posts, review push. First monthly report. |
| **M3 – Feber** | **New articles before the March peak:** `/ratgeber/beckenbodentraining-frauen` („bodenbeckentraining für frauen“ 1.900; framed as „Beckenboden im Krafttraining“, legal review), `/ratgeber/krafttraining-zuhause` („zuhause krafttraining“ 1.300, feeds Einsteiger and Frauen). | GBP post: Frühjahrsstart. Start the physio/practice partnership outreach. |
| **M4 – März** | **Refresh all 15 pages** using GSC queries: add the queries pages already get impressions for as H2/FAQ, and update the „Zuletzt aktualisiert“ date. `/ratgeber/ischias-uebungen` (880, YMYL, same gate process as Bandscheibe). Decide on a separate `/ratgeber/halswirbelsaeule-uebungen` (1.000) if the Nacken article doesn't rank for it. | 90-day KPI review. Run the revisit check for decision 3(a). |
| **M5 – April** | `/ratgeber/personal-trainer-finden-wien` (PAA „Wie finde ich einen Personal Trainer in Wien?“; a checklist, which is strong for GEO and the reddit angle). `/ratgeber/krafttraining-ab-60-uebungen` („krafttraining ab 60 jahren trainingsplan“ ~200 cluster; feeds 50plus). | Second NAP audit. Check reviews against the target of 15+. |
| **M6 – Mai** | **Semi-Private launch page** (`/semi-private-training-frauen-wien`) once a start date and price exist; move the waitlist people over. `/ratgeber/krafttraining-abnehmen` (cluster ~900; careful wording, no weight-loss promises). Plan for the summer dip and prepare the September „Back to routine“ content (Aug/Sep volume spike). | 180-day KPI review. Plan the H2 calendar: **Welt-Menopause-Tag 18.10.** and **Weltosteoporosetag 20.10.** (refresh the W/O page plus GBP posts), and the next January campaign from November. |

**Seasonal rhythm going forward:**
- Publish or refresh in **Nov–Dez** (for the January peak) and **Feb** (for the March peak).
- Late **Aug** for the September restart.
- **Oct** awareness days for the Osteoporose/Wechseljahre cluster.

---

## 8. Top risks & mitigations
1. **YMYL and legal exposure** (W/O, Osteoporose-Übungen, Bandscheibe, Rücken).
   - Copy must avoid therapy, diagnosis and healing language and implied MTT or Krankenkasse claims.
   - Mitigation: narrow scopes (§2.3), Legal veto plus 3 rounds, „ärztliche Abklärung“ notes, a real author box (credentials only from §4.2), the Gloria interview for genuine experience, and the Bandscheibe gate.
2. **Local Pack gap through reviews.** Competitors in the pack have 13–112 five-star reviews. Without Gloria running GBP and reviews (§5), the money keywords won't move, however good the content is. Off-site work is the real bottleneck. Mitigation: start the review drive in December and track it weekly.
3. **Sprint capacity and placeholder leakage.** There are 15 pages in about 2.5 weeks, plus two owner review slots and the 8.12. holiday. Risks are thin or overlapping copy, and `[VERIFY]`/`[SCS-STANDORT]` text going live. Mitigation: the cannibalization rules in §2.1 are enforced in SEO review, the grep gate runs before each deploy, and the Wave 1/Wave 2 split.
