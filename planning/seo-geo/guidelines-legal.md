# Legal Guidelines: Health Advertising, Claims & Compliance (Gloria Fitness)

Owner of this document: legal reviewer (veto on health and legal issues, see BRIEF §5).
Status: v2, 2026-11-29 (v1 2026-11-28; v2 adds owner answers: Kleinunternehmerin, MSc Uni Wien, FITINN/SCS, 10er-Block terms, waitlist, Calendly lazy load). Applies to every copy deck in `copy/`, every FAQ/JSON-LD text, meta titles/descriptions, `llms.txt`, alt texts and GBP texts.

> **Limit of this review.** I am an AI reviewer, not an Austrian lawyer (Rechtsanwält:in). This document reflects my reading of Austrian/EU law as of late 2026. Where I am not sure about a section number or how it applies, I mark it **[prüfen]**. Section 8 lists the points a human lawyer should confirm before go-live. Most of the rules below are conservative drafting practice. Following them keeps the site defensible even where the exact legal line is unclear.

---

## 0. Legal frame (short, for orientation)

| Area | What matters for this site | Confidence |
|---|---|---|
| **UWG §§ 1, 2** (unfair/misleading practices), **UGP-RL 2005/29/EG** | Health-related advertising is judged by strict standards. A claim that can't be proven (e.g. "hilft gegen Rückenschmerzen") is misleading. The advertiser must be able to substantiate factual claims. | high |
| **UWG Anhang Z 17** (black list; UGP-RL Anh. I Nr. 17) | Falsely claiming that a product or service can **heal illnesses, dysfunctions or malformations** is *always* unfair. No balancing test applies. | high |
| **UWG § 2a** (comparative advertising) | Applies as soon as competitors are identifiable, even as a group (e.g. "Studios in Wien"). Comparisons must be objective, verifiable, like-for-like and must not disparage. | high |
| **UWG Anhang Z 23b/23c, Omnibus-RL (EU) 2019/2161** | No fake or bought reviews. If reviews are shown, say whether and how they are checked. | high (exact Z numbers **[prüfen]**) |
| **ÄrzteG § 2 Abs 2, § 3; StGB § 184 (Kurpfuscherei)** | Diagnosing and treating illness is reserved to doctors. Doing it commercially without being a doctor can be a criminal offence. | high |
| **MTD-Gesetz 2024** (BGBl. I Nr. 100/2024, in force 1 Sep 2024) | Physiotherapy is a regulated profession. The title "Physiotherapeut:in", and titles that can be confused with it, are protected. | high |
| **MABG (Trainingstherapie, §§ 27 ff, Trainingstherapieliste § 32a)** | "Trainingstherapie" is a regulated activity for sports scientists. It requires an accredited degree, **registration in the Trainingstherapieliste** before starting, and **ärztliche Anordnung**. Practising without registration is an administrative offence. Freelance practice has been allowed since a recent amendment. | high on the core rule; details **[prüfen]** |
| **GewO** | The usual free trade is "Erstellung von Trainingskonzepten für gesundheitsbewusste Personen" (Fachgruppe Freizeit- und Sportbetriebe, consistent with the current Impressum). The wording suggests clients who are *health-conscious*, not *patients*. | medium (Gloria's exact Gewerbewortlaut is unknown) |
| **ECG § 5** (Impressum), **§ 5 Abs 2 ECG** (prices) | Mandatory provider information. On websites it must be **clearly recognisable whether prices include USt** and all other charges. | high |
| **MedienG §§ 24, 25** | Medieninhaber, Unternehmensgegenstand, Sitz. Once the site has editorial content beyond self-presentation (the Ratgeber), add a **Blattlinie** ("grundlegende Richtung"). | medium-high |
| **UWG § 2 Abs 6 / PrAG** | When an ad states a price for a concrete service, the price must be the total price including taxes. | medium on section numbers **[prüfen]** |
| **FAGG / KSchG** | 10er-Block contracts made at a distance (phone, online) trigger information duties and possibly a 14-day withdrawal right. Check expiry and cancellation clauses. | medium → escalate |
| **DSGVO Art. 9** | Anything about pain, diagnoses or Befunde is health data. Calendly free-text fields, Anamnese and the training app all count. | high |
| **Health Claims VO (EG) 1924/2006** | Covers **food only** (incl. supplements), not services. Relevant only if we ever say anything about calcium, vitamin D, protein, collagen or magnesium products. | high |

---

## 1. Claims guideline for the copywriter (traffic light)

### 1.1 Five rules to remember
1. **Training, not treatment.** Gloria trains people. She does not diagnose, treat, heal or do therapy. Each sentence must make sense if a doctor reads it.
2. **"Kann" + qualifier + source.** Any effect on a health condition is phrased as possible, not certain ("kann helfen", "kann dazu beitragen"). It should be complementary ("ergänzend") and carry a source in Ratgeber texts.
3. **Effects on muscles are fine; effects on diseases are not.** "Krafttraining kräftigt deine Muskulatur" is fine. "Krafttraining beseitigt deine Rückenschmerzen" is not.
4. **No promises about results or timelines.** No guaranteed outcome, no "in X Wochen".
5. **Snippet-proof.** Every FAQ answer, intro paragraph and JSON-LD text must stand on its own legally, because Google and AI engines quote it out of context. Put the qualifier *in the same answer*, not only in a note somewhere else on the page.

### 1.2 Traffic-light list

**GREEN: allowed as written (subject to truth)**

| Phrasing | Note |
|---|---|
| „Krafttraining kräftigt deine Muskulatur.“ / „Du wirst stärker.“ | Direct training effect, uncontroversial. |
| „Training bei Rückenbeschwerden“, „Krafttraining mit Rücksicht auf deinen Rücken“ | "bei" = in the presence of, not "gegen". |
| „Gezieltes Krafttraining kann ergänzend helfen, den Rücken zu stabilisieren und Alltagsbelastungen besser zu tragen.“ | Model sentence; already live on the Rücken page. |
| „Ich passe Übungen, Gewicht und Tempo an dich an.“ | |
| „Ich arbeite als Trainerin, nicht therapeutisch.“ / „Ich bin keine Ärztin und keine Physiotherapeutin.“ | Encouraged. It builds trust and limits risk. |
| „Bei unspezifischen Kreuzschmerzen empfehlen Leitlinien in der Regel, aktiv zu bleiben.“ + source | General guideline statement, sourced. |
| „mit ärztlicher Freigabe“, „ärztlich abgeklärt“, „in Absprache mit deiner Ärztin / deinem Physiotherapeuten“ | |
| „Krafttraining ist in jedem Alter möglich, in angepasster Form.“ | Keep the qualifier. |
| „Kostenloses Kennenlerngespräch“ | Only while it really is free and without obligation. |
| „im schmerzfreien Bereich üben“ | Allowed as an *instruction*. It is not a promise. |

**YELLOW: only with qualifier, source and/or the right context**

| Risky phrasing | Safe alternative |
|---|---|
| „hilft gegen Rückenschmerzen“ | „kann bei unspezifischen Rückenbeschwerden ergänzend helfen“ or „kann helfen, Beschwerden vorzubeugen“. Add the red-flag note nearby. |
| „Kräftigere Muskeln entlasten die Wirbelsäule.“ (absolute, causal) | „Eine kräftigere Rumpf- und Rückenmuskulatur kann die Wirbelsäule im Alltag unterstützen.“ |
| „verbessert die Haltung“ | „kann zu einer aufrechteren Haltung beitragen“ |
| „stärkt die Knochen“ | „Knochen reagieren auf Belastung. Studien zeigen, dass gezieltes Krafttraining helfen kann, die Knochendichte zu erhalten.“ + source |
| „senkt das Sturzrisiko“ | „Kraft- und Gleichgewichtstraining kann dazu beitragen, das Sturzrisiko zu senken.“ + source (WHO 2020) |
| „lindert Schmerzen“ (in a Ratgeber evidence context only) | „Studien zeigen, dass Bewegungsprogramme Schmerzen bei chronischen unspezifischen Kreuzschmerzen im Schnitt etwas verringern können.“ + source. **Never** as a service promise ("mein Training lindert …"). |
| „löst Verspannungen“ | „Übungen, die viele bei Nackenverspannung als angenehm empfinden“ / „kann helfen, Verspannungen vorzubeugen“ |
| Result timelines („nach 3–4 Wochen mehr Kraft“) | „Viele merken nach einigen Wochen regelmäßigen Trainings, dass Alltagsbewegungen leichter fallen. Wie schnell es geht, ist individuell. Versprechen kann ich es nicht.“ Never present "die meisten" as if it were own client statistics. |
| „Prävention“, „Gesundheitsförderung“ | Fine as general terms. „Vorbeugung von Osteoporose“ is yellow (needs „kann beitragen“ + source). |
| „nach Bandscheibenvorfall trainieren“ | Only as „Training nach einem Bandscheibenvorfall, wenn die akute Phase vorbei ist und deine Ärztin / dein Arzt grünes Licht gibt“. See §3.3. |
| „Anamnese“ | „Eingangsgespräch“ / „Trainings-Check: Ziele, Vorerfahrung, Beschwerden“. "Anamnese" sounds medical. |
| „spezialisiert auf …“, „Schwerpunkt …“ | Only if factually true and part of the current offer. |
| „Reha-Hintergrund“ | „Praxiserfahrung aus Praktika in Rehabilitationszentren“ |
| „Training nach Beschwerden“ | „Training, das Rücksicht auf Beschwerden nimmt“ / „gesundheitsorientiertes Krafttraining“ |
| „Verletzungsprävention“ | „Saubere Technik kann helfen, Überlastungen zu vermeiden.“ |
| „straffer Körper“, „Muskelaufbau mit 60“ | „Muskelaufbau ist auch mit 60+ möglich.“ No promise about appearance. |
| „abnehmen mit Krafttraining“ | Allowed as a topic. Write „kann beim Abnehmen unterstützen, zusammen mit Ernährung und Alltag“. No kg numbers. |
| „nicht im überfüllten Fitnessstudio“ | OK as a generic contrast. Never name or hint at a specific studio. |

**RED: forbidden (blocking finding in every review)**

| Forbidden | Why | Use instead |
|---|---|---|
| „heilt“, „Heilung“, „kuriert“, „beseitigt“, „Rückenschmerzen loswerden“, „nie wieder Rückenschmerzen“ | UWG Anhang Z 17 / § 2; ÄrzteG | „kann ergänzend helfen“, „besser mit Alltagsbelastungen umgehen“ |
| „schmerzfrei in X Wochen“, „in 6 Wochen ohne Rückenschmerzen“, „garantiert“, „Erfolgsgarantie“ | Unprovable result promise | Process language: „Schritt für Schritt“, „wir prüfen gemeinsam, was sich verändert“ |
| „Therapie“, „therapeutisch“, „Trainingstherapie“, „Trainingstherapeutin“, „medizinische Trainingstherapie“, „MTT“, „medizinisches (Kraft-)Training“, „Physio(therapie)“, „Behandlung“, „behandeln“, „Patient:innen“ | MTD-G 2024, MABG, ÄrzteG; title protection. (The single exception, a degree-content mention, is defined in §4.) | „Training“, „Krafttraining“, „gesundheitsorientiertes Training“, „Kund:innen“ |
| „Reha“, „Rehabilitation“, „Reha-Training“, „Aufbautraining nach OP/Verletzung“, „Rückfallprophylaxe“ **as a service** | Medical rehabilitation = medical/MTD/MABG domain | „Training nach abgeschlossener Behandlung und mit ärztlicher Freigabe“ |
| „Osteoporose umkehren/heilen/stoppen“, „Knochendichte um X % erhöhen“, „statt Medikamenten“ | Anhang Z 17; dangerous if people skip medication | „kann helfen, Knochen und Muskeln zu erhalten, ergänzend zur ärztlichen Behandlung“ |
| „Hormone regulieren/ausgleichen/ins Gleichgewicht bringen“, „natürliche Alternative zur Hormontherapie“, „gegen Hitzewallungen“, „Testosteron/Östrogen steigern“ | Unprovable; medical | „In den Wechseljahren verändert sich der Körper. Krafttraining kann helfen, Muskelkraft zu erhalten.“ |
| „Diagnose“, „Befund auswerten“, „ich erkenne, ob du einen Bandscheibenvorfall hast“, symptom checkers | ÄrzteG / § 184 StGB | „Das klärt deine Ärztin oder dein Arzt.“ |
| Segment-specific exercise programmes („Übungen bei Bandscheibenvorfall L5/S1“, „HWS C6/C7“) | Individual medical prescription | General principles + referral (see §3.3) |
| Medicines, painkillers, active ingredients, supplement products or dosages | Medical/pharmaceutical advice; AMG advertising rules; Health Claims VO | Redirect sentence (§2.2 H) |
| „ärztlich empfohlen“, „von Physios empfohlen“, „in Zusammenarbeit mit Ärzt:innen“ | Unless real and documented | Nothing, or the true fact |
| „Kassenleistung“, „Krankenkasse zahlt/bezuschusst“ | Unless verified in writing | Nothing |
| „beste Personal Trainerin Wiens“, „Nr. 1“, „führend“, „bestes Preis-Leistungs-Verhältnis“ | Unprovable claim to be the best | Concrete facts (degree, years, focus) |
| „10 kg in 8 Wochen“, „Bauchfett gezielt weg“ | Misleading | No numbers |
| „Nur noch 2 Plätze frei“, countdowns | Only if literally true (Anhang Z 7) | „Die Kleingruppe ist klein, Voranmeldung möglich.“ |
| „ersetzt den Arzt-/Physiobesuch“ | Dangerous | „ergänzt, ersetzt aber keine Behandlung“ |
| Invented facts: reviews, star counts, client numbers, success rates, testimonials, before/after pictures, certifications | UWG § 2, Anhang Z 23b/c; BRIEF | `[PLACEHOLDER: …]` |

### 1.3 Testimonials, reviews, before/after
- **Only real statements** from real clients, with **written consent** (name format, photo, channel), kept on file. Never edit the meaning.
- **No health-outcome testimonials** ("Seit dem Training bin ich schmerzfrei", "Mein Bandscheibenvorfall ist weg"). Gloria would be adopting a healing claim. Allowed: subjective, non-medical experiences ("Ich fühle mich im Alltag kräftiger", "Ich traue mich jetzt ins Gym").
- **Google reviews:** show the source and date. No cherry-picking that suggests a better overall rating than reality. If reviews or a star rating are shown, add a line on how they were collected, e.g. „Bewertungen aus dem Google-Unternehmensprofil, ungeprüft übernommen“. No incentives for reviews. Do not ask only happy clients and then present the result as representative.
- **No self-serving AggregateRating** schema on our own LocalBusiness (Google policy plus risk of misleading).
- **Before/after:** real, unedited, same light/pose, with consent. State the time and conditions, plus „Ergebnisse sind individuell“. No before/after of health conditions (posture photos with a diagnosis, X-rays, etc.).

---

## 2. Mandatory disclaimers and notes

### 2.1 When a note is required

| Page type | Required |
|---|---|
| All pages with a health topic (Rücken, Nacken, Bandscheibe, Osteoporose/Wechseljahre, 50+, Frauen when bones/hormones are discussed) | **A** (standard note) |
| Pages naming a diagnosis (Bandscheibenvorfall, Osteoporose, after surgery, known conditions) | **A + B** (diagnosis note) |
| Rücken, Bandscheibe, Ratgeber unterer Rücken / Haltung | **C** (red flags: back) |
| Nacken Ratgeber, Rücken page section on the neck | **D** (red flags: neck) |
| 50+, Wechseljahre/Osteoporose, Einsteiger (short form) | **E** (stop rules during training) + pre-start check sentence (§3.6) |
| Every Ratgeber with exercise instructions | **F** (exercise safety), directly **before the first exercise** |
| Wechseljahre content | **G** |
| Any page that touches medicines, painkillers, supplements, mattresses or nutrition for a disease | **H** |
| Any page with timelines or results | **I** |
| Price pages / any price | **P** (USt note), see §5 |

### 2.2 Approved texts (de-AT, du). Wording may be shortened, but the meaning must not be weakened.

**A, standard note**
> **Wichtig:** Ich bin Sportwissenschafterin und Trainerin, keine Ärztin und keine Physiotherapeutin. Mein Training ersetzt keine Diagnose und keine Behandlung. Bei akuten, starken oder unklaren Beschwerden lass dich bitte zuerst ärztlich abklären.

**B, diagnosis note**
> Mit einer Diagnose wie Bandscheibenvorfall oder Osteoporose trainieren wir nur, wenn deine Ärztin oder dein Arzt grünes Licht gibt. Bring Empfehlungen von Ärzt:in oder Physiotherapie gern mit, dann stimme ich das Training darauf ab.

**C, red flags: back** (careful wording: list, not diagnosis)
> **Bitte nicht trainieren, sondern sofort den Notruf 144 wählen oder in die Notaufnahme gehen, wenn** zu Rückenschmerzen eines davon dazukommt: Taubheit im Genital- oder Gesäßbereich, neue Probleme beim Wasserlassen oder Stuhlgang, rasch zunehmende Schwäche oder Lähmung in einem Bein.
> **Rasch ärztlich abklären** (Hausärzt:in oder Gesundheitsnummer **1450**), wenn die Schmerzen nach einem Sturz oder Unfall begonnen haben, ins Bein ausstrahlen und mit Kribbeln oder Taubheit einhergehen, nachts oder in Ruhe stark sind, mit Fieber oder ungewolltem Gewichtsverlust auftreten, du eine Krebserkrankung oder Osteoporose hast oder die Schmerzen trotz Schonung über Wochen nicht besser werden.
> *Diese Liste ist nicht vollständig und ersetzt keine ärztliche Einschätzung.*

**D, red flags: neck**
> **Sofort Notruf 144**, wenn zu Nackenschmerzen plötzlich stärkster Kopfschmerz, Sprach-, Seh- oder Schluckstörungen, Taubheit im Gesicht, Lähmungen oder starker Schwindel kommen.
> **Rasch ärztlich abklären**, wenn die Beschwerden nach einem Unfall (z. B. Auffahrunfall) begonnen haben, in Arm oder Hand ausstrahlen, mit Kribbeln, Taubheit oder Kraftverlust einhergehen oder mit Fieber auftreten.
> *Diese Liste ist nicht vollständig und ersetzt keine ärztliche Einschätzung.*

**E, stop rules during training**
> Brich das Training ab und lass dich ärztlich abklären, wenn du Brustschmerzen, Atemnot, Herzrasen, Schwindel oder neue, stechende Schmerzen spürst. Im Notfall: 144.

**F, exercise safety (Ratgeber)**
> Diese Übungen sind allgemeine Beispiele für gesunde Erwachsene ohne akute Beschwerden. Sie sind keine individuelle Empfehlung. Übe langsam, kontrolliert und im schmerzfreien Bereich. Werden Schmerzen stärker oder strahlen sie aus, hör auf und lass dich ärztlich abklären. Bei Diagnosen, nach Operationen oder in der Schwangerschaft klär bitte vorher mit deiner Ärztin oder deinem Arzt, ob die Übungen für dich passen.

**G, hormones**
> Fragen zu Hormonen, Hormontherapie oder Wechseljahresbeschwerden besprichst du bitte mit deiner Gynäkologin oder deinem Gynäkologen. Ich unterstütze dich beim Training.

**H, medicines, supplements, products**
> Zu Schmerzmitteln, Medikamenten und Nahrungsergänzung (z. B. Calcium oder Vitamin D) beraten dich Ärzt:in oder Apotheke. Ich gebe dazu keine Empfehlungen.

**I, results**
> Wie schnell sich etwas verändert, ist individuell. Das hängt unter anderem von deiner Ausgangslage, Regelmäßigkeit, Schlaf und Ernährung ab. Bestimmte Ergebnisse kann ich nicht versprechen.

### 2.3 Placement rules
1. **A/B appear in the visible upper part of the page:** directly after the intro/hero text and before the first content H2, using the existing `.note` component. A shortened repeat near the booking section is welcome. **Footer-only or bottom-of-page placement is not enough.** The current pages place the note *after* the FAQ, which is too late (see audit).
2. **C/D** go in their own section („Wann solltest du zuerst zum Arzt?“) in the **upper half** of the page, and always **before the first exercise**.
3. **F** goes immediately before the first exercise, not in a sidebar or accordion.
4. **Not only inside a collapsed `<details>`.** FAQ answers may contain the note, but the page-level note must be visible without interaction (mobile included).
5. **Same typography as body text**, WCAG AA contrast, no grey fine print, no `font-size` below body size.
6. **JSON-LD FAQ text must match the visible answer word for word, including qualifiers.** No shortened versions in schema that drop "kann" or the referral.
7. Meta descriptions and titles must not contain anything that would be yellow/red without its qualifier. Prefer neutral meta copy ("Training bei Rückenbeschwerden in Wien 1050 …").

---

## 3. Topic-specific rules

### 3.1 Rückenschmerzen (medium risk)
- Focus on **unspezifische** back pain and everyday strain ("Bürojob", "viel Sitzen"). Do not discuss specific diagnoses (Skoliose, Arthrose, Spondylolisthese, Ischias) beyond one sentence that redirects to a doctor.
- Allowed core claim: „kann ergänzend helfen“ + source (e.g. Nationale VersorgungsLeitlinie Nicht-spezifischer Kreuzschmerz, gesundheit.gv.at).
- Required: **A + C** in the upper half.
- „Was hilft gegen Rückenschmerzen?“ / „Welche Übung hilft sofort?“: answer with general activity advice (stay active, gradual training) + red flags. Never „sofort“.
- „Wann sind Rückenschmerzen gefährlich?“: **answer only with box C** (no own clinical explanations).
- Off-topic medical questions (Gastritis, Gallensteine, Periode): **do not answer**. They are diagnosis-related and outside training.
- Keyword „medizinisches Krafttraining (Krankenkasse)“: **do not target**, either in copy or meta. If unavoidable, use an FAQ like „Ist das medizinisches Training?“ → „Nein. Ich biete Personal Training an, keine medizinische Trainingstherapie. Die Kosten übernimmt die Krankenkasse in der Regel nicht.“ („in der Regel nicht“ is a factual statement; gesundheit.gv.at confirms that Trainingstherapie as a standalone service is not reimbursed.)

### 3.2 Nacken (medium risk)
- Required: **A + D**. If the article has exercises, also **F**.
- No manipulation, "Einrenken", "HWS-Syndrom behandeln", "Schleudertrauma", headache or migraine claims, "Faszien lösen".
- Prefer strengthening and mobility for people at desks („Kräftigung statt nur Dehnen“ is fine as an approach, not as a superiority claim against physiotherapy).

### 3.3 Bandscheibenvorfall (HIGHEST risk)
Positioning: **general strength training for people whose acute phase is over and who have medical clearance, adapted to them.** This is not treatment of the disc, not rehab and not prevention of recurrence. That last point matters because preventing the return of an illness sits inside the Trainingstherapie job profile.

**Mandatory:**
- Title/H1 framing, e.g. „Training nach einem Bandscheibenvorfall: Was du nach der ärztlichen Freigabe wissen solltest“.
- **A + B + C** boxes **before** any substantive content.
- An explicit statement that the **acute phase is not the topic** of the page, and that people in it belong with a doctor or physiotherapist.
- Sources for every factual sentence (gesundheit.gv.at, NVL, Cochrane).
- **No step-by-step exercise instructions on this page.** General principles are allowed, e.g. „Viele Programme beginnen mit Rumpfstabilität und Alltagsbewegungen und steigern langsam. Was für dich passt, entscheiden Ärzt:in und Physiotherapie.“ Link to the general Ratgeber "unterer Rücken" (healthy adults) and to the 1:1 offer *after* clearance.
- Process description of Gloria's offer: clearance → bring recommendations → coordinate with physio if you have one → slow progression → stop rules.
- Strongly recommended: specialist review of the article by a doctor or physiotherapist. Only if that review really happens may it be shown ("fachlich geprüft von …"). Otherwise never.

**Question handling (from the report's FAQ sheet):**

| Question | Ruling |
|---|---|
| Was ist ein Bandscheibenvorfall? | YELLOW: 1–2 neutral, sourced sentences + link to gesundheit.gv.at |
| Darf ich nach einem Bandscheibenvorfall Krafttraining machen? | YELLOW: „Das entscheidet deine Ärztin oder dein Arzt. Nach der akuten Phase ist Bewegung oft wieder möglich und sinnvoll [Quelle] …“ + B |
| Welcher Sport / welche Geräte bei Bandscheibenvorfall? | YELLOW: general („hängt von Lage, Phase und Beschwerden ab, bitte ärztlich klären“). No list of "good/bad" sports. |
| Welche Übungen bei Bandscheibenvorfall (LWS, HWS, L5/S1, C6/C7, „übungen pdf“) | **RED**: no exercises; principles + referral only |
| Wie fühlt sich ein Bandscheibenvorfall an / wie erkennen / Röntgen / was passiert | **RED**: diagnosis help; do not answer (one line: „Das kann nur eine ärztliche Untersuchung klären.“) |
| Muss operiert werden / ist er heilbar / ist er schlimm | **RED**: prognosis; do not answer |
| Was tun bei akutem Bandscheibenvorfall / Hexenschuss im Nacken | **RED**: only „ärztlich abklären“ + box C/D |
| Schmerzmittel, Wärme, Schlafen, Sitzen, Matratze bei Bandscheibenvorfall | **RED**: redirect (H, or „Das besprichst du am besten mit Ärzt:in oder Physiotherapie.“) |

### 3.4 Osteoporose (high risk)
- Osteoporosis is a disease, usually treated with medication. **Never imply training replaces medication** or can reverse the disease.
- Allowed (with source, e.g. DVO-Leitlinie Osteoporose, WHO 2020, meta-analyses): „Gezieltes Krafttraining und Gleichgewichtstraining können helfen, Muskelkraft und Knochendichte zu erhalten und das Sturzrisiko zu senken, ergänzend zur ärztlichen Behandlung.“
- Required: **A + B**; **F** and conservative exercise choice in the Ratgeber. No loaded spinal flexion or twisting, sit-ups/crunches or jumps in the "zu Hause" exercises without a strong caveat. A sudden back pain after minor strain is a reason to see a doctor (possible vertebral fracture, covered in box C).
- „Wie macht sich Osteoporose bemerkbar?“ / „Was tun bei Osteoporose im Rücken?“: **RED** (diagnosis/treatment). Redirect.
- „Was hilft gegen/bei Osteoporose?“: YELLOW. Answer: „Die Behandlung legt deine Ärztin oder dein Arzt fest. Bewegung und Krafttraining sind ein wichtiger Baustein [Quelle] …“

### 3.5 Wechseljahre (high risk: hormones)
- No claims about hormones, HRT, hot flushes, sleep disorders, mood, hair loss, periods. **RED.** Use G.
- Allowed: „In den Wechseljahren nehmen Muskel- und Knochenmasse leichter ab. Krafttraining kann helfen, sie zu erhalten.“ + source.
- „Hat Krafttraining Einfluss auf Hormone?“ YELLOW, exact framing: „Krafttraining ist keine Hormonbehandlung. Es kann aber zum Beispiel die Insulinempfindlichkeit verbessern und das Wohlbefinden steigern [Quelle]. Fragen zu Hormonen klärst du mit deiner Gynäkologin.“
- „Wann beginnen / wie lange dauern Wechseljahre?“: YELLOW, **at most one sourced sentence** with a link to gesundheit.gv.at, only as a bridge to training. **Do not answer** „Haarausfall“, „Periode in den Wechseljahren“, „wie merkt man, dass sie vorbei sind“ (symptom/diagnosis topics).
- No "Menopause-Coach" or "Hormon-Coach" titles.

### 3.6 50+ / Senior:innen (medium risk)
- Required: **A** + pre-start sentence:
  > Wenn du länger nicht aktiv warst oder Vorerkrankungen hast (z. B. Herz-Kreislauf, Bluthochdruck, Diabetes, künstliches Gelenk) oder regelmäßig Medikamente nimmst, sprich vor dem Start mit deiner Ärztin oder deinem Arzt.
- Plus **E**.
- Allowed with source (WHO 2020): Kraft-/Gleichgewichtstraining „kann helfen, Selbstständigkeit im Alltag zu erhalten und Stürzen vorzubeugen“.
- No "Anti-Aging", "jünger werden", "Demenz vorbeugen" (unless carefully sourced, better omit), no age stereotypes.
- Offer to people aged 50+, but never exclude anyone by age.

### 3.7 Frauen (low–medium risk)
- Bones and posture claims → yellow rules (§1.2). "Für jedes Alter und Fitnesslevel" always needs „in angepasster Form“.
- Women-only small group: generally defensible (legitimate aim: a protected setting). Keep the sentence „Einzelcoaching steht allen offen“ (GlBG, low risk).
- **Out of scope / red without separate review:** pregnancy training, "Rückbildung", pelvic floor after birth (domain of physiotherapy and midwives), cycle-based training promises.
- Avoid "Problemzonen", "straffen" promises, body shaming.

### 3.8 Einsteiger (low risk)
- „Du musst nicht fit sein, um anzufangen“ is fine.
- Short health check sentence (as in §3.6, shortened) + E in the FAQ.
- „Saubere Technik kann helfen, Überlastungen zu vermeiden“ (yellow, fine).

### 3.9 Matratzen, Schmerzmittel, Calcium: answer at all?
**Your suggestion confirmed, with one adjustment.**

| Topic | Ruling |
|---|---|
| **Schmerzmittel / Paracetamol / „welches Schmerzmittel bei …“** | **Do not answer. No H2, no FAQ, no keyword targeting.** Do not name any medicine or active ingredient. If the context requires it, use sentence H. A training-related FAQ is OK: „Kann ich trainieren, wenn ich Schmerzmittel nehme?“ → „Sag mir bitte vor dem Training, welche Medikamente du nimmst, und klär mit deiner Ärztin oder deinem Arzt, ob Training gerade passt.“ |
| **Calcium / Vitamin D / Magnesium / Kollagen / „welches Brot/Fleisch bei Osteoporose“** | **Do not answer** dosages, products or diet for a disease (this would be individual nutrition advice for sick people, the domain of doctors and Diätolog:innen). One bridge sentence is allowed: „Ernährung, Calcium und Vitamin D spielen bei Osteoporose eine Rolle. Wie viel du brauchst und ob Präparate sinnvoll sind, klärst du mit Ärzt:in oder Apotheke.“ If supplements are ever recommended, sold or linked (affiliate), the **Health Claims VO** applies (only authorised claims). That needs a separate review → currently forbidden. |
| **Matratze / Topper / Bett** | **Adjustment:** this is product advice, not a medical topic, and the Apotheke is the wrong redirect. **No product, type or brand recommendations, no affiliate links, no H2 targeting.** One neutral FAQ sentence is allowed if SEO insists: „Eine Matratze, die für alle mit Rückenschmerzen die beste ist, gibt es nicht. Wichtiger ist für die meisten regelmäßige Bewegung. Bei anhaltenden Schmerzen lass dich ärztlich abklären.“ Never „Stiftung Warentest“ claims. |
| General sports nutrition for healthy people („Was essen nach dem Krafttraining?“, Eiweiß) | YELLOW: general, sourced (e.g. DGE/ÖGE). No supplement brands, no individual nutrition plans (Gloria's offer has none, and individual nutrition advice touches regulated professions → escalation item). |

---

## 4. Credential presentation

| Item | Ruling | Approved wording |
|---|---|---|
| **MSc Sportwissenschaft, Universität Wien** | **GREEN. Confirmed by the owner** (BRIEF §2): Master of Science, Universität Wien. The year is unknown, so **never state a year**. The Austrian convention puts a Master degree **after** the name, written „MSc“ without dots. Don't write „Mag.“, „Dipl.-Sportwiss.“ or „B.Sc.“. Don't use "Schmelz" in credentials (informal campus name). Don't use the university logo, and don't suggest the university endorses the offer. | See exact wordings below the table |
| **Studienschwerpunkte Gesundheitsförderung, Prävention** | GREEN | „Schwerpunkte im Studium: Gesundheitsförderung und Prävention“ |
| **„Rehabilitation“ as study focus** | YELLOW: allowed **only in the credentials/about block**, never in titles, meta, schema `knowsAbout`, landing-page intros or service descriptions | „Im Studium habe ich mich außerdem mit Rehabilitation beschäftigt.“ |
| **„medizinische Trainingstherapie“ as study content** | **RISKY.** "Trainingstherapie" is a regulated activity under the MABG (Trainingstherapieliste, ärztliche Anordnung). Next to a service offer, readers and AI engines will read it as "she offers MTT". **Recommendation: omit it.** If the owner insists, it may appear **once site-wide**, only in the Über-mich credential list, **only if the owner confirms the curriculum**, with this exact wording and the disclaimer right next to it: „Studieninhalte u. a.: medizinische Trainingstherapie. Ich biete keine Trainingstherapie an, sondern Personal Training.“ **Exception:** if Gloria *is* registered in the Trainingstherapieliste, that is a different offer with its own rules (ärztliche Anordnung, Berufspflichten), and a separate legal review is needed before any use. | — |
| **„Reha-Hintergrund“** | YELLOW → use the factual wording | „Praxiserfahrung aus Praktika in Rehabilitationszentren“ |
| **„Dipl. Fitness- und Personaltrainerin (PFA) 2017“** | GREEN if it matches the certificate. "Dipl." here is a private training diploma, not an academic degree. Spell out the academy once and never write "staatlich geprüft". Prefer „Dipl. Fitness- und Personaltrainerin (PFA, 2017)“ over „Dipl. Personal Trainerin seit 2017“, which can be read as "working as a trainer since 2017" (she is self-employed since 2019). | „Diplomierte Fitness- und Personaltrainerin ([PLACEHOLDER: voller Name der Akademie], 2017)“ |
| **Therme Wien Fitness 2022–2023** | GREEN as a CV fact. No logo, no suggestion of a partnership. | „Erfahrung: Therme Wien Fitness (2022–2023)“ |
| **„Sportwissenschafterin“, „Personal Trainerin“, „Gesundheitstrainerin“** | GREEN (not protected, but must be true) | |
| **„Expertin für Osteoporose/Rücken“** | RED unless provable; use „Schwerpunkt“ | „Einer meiner Schwerpunkte: Krafttraining in den Wechseljahren“ |

**Exact approved degree wordings (use these):**

| Where | Wording |
|---|---|
| Name with degree (Impressum, footer, author byline) | „Gloria Jeschko, MSc“ |
| Trust list / hero / short mentions | „Sportwissenschafterin (MSc, Universität Wien)“. Where space is very tight, „Sportwissenschafterin (MSc)“ is enough. |
| Über-mich credential list | „**Master Sportwissenschaft (MSc)**, Universität Wien: Schwerpunkte Gesundheitsförderung und Prävention“ |
| Running text | „Ich habe Sportwissenschaft an der Universität Wien studiert und mit dem Master of Science (MSc) abgeschlossen.“ |
| Impressum (proposal for the owner, who maintains it) | Replace „Inhaberin: Gloria Jeschko, B.Sc.“ with „**Inhaberin: Gloria Jeschko, MSc**“. In the same edit, fix „Leopoldsorf“ → „**Leopoldsdorf**“ (body and meta). The rest of the Impressum additions are in audit row 7. |

**JSON-LD (all pages, `#gloria`):**
- `knowsAbout`: **remove "Rehabilitation" and "Trainingstherapie" (blocking).** Machine-readable data gets quoted by AI engines as "offers rehabilitation/therapy". Replace with e.g. `["Personal Training","Krafttraining","Krafttraining für Frauen","Krafttraining bei Rückenbeschwerden","Krafttraining in den Wechseljahren","Krafttraining ab 50","Gesundheitsförderung","Prävention","Sportwissenschaft"]`.
- `hasCredential`: replace with `{"@type":"EducationalOccupationalCredential","name":"Master of Science (MSc) Sportwissenschaft","credentialCategory":"degree","recognizedBy":{"@type":"CollegeOrUniversity","name":"Universität Wien","url":"https://www.univie.ac.at"}}`, and optionally add `"alumniOf":{"@type":"CollegeOrUniversity","name":"Universität Wien"}` on the Person. No year. **Drop the parenthesis** listing "Rehabilitation, medizinische Trainingstherapie". "Masterstudium" also suggests "currently studying".
- `@type HealthClub`: acceptable (schema vocabulary for gyms). Not a visible claim.
- Recommended addition to `llms.txt` and the about section: „Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.“ This helps AI engines avoid misattribution.

---

## 5. Pricing page rules (`/personal-training-kosten-wien` and every price mention)

### 5.1 USt / Kleinunternehmer note (mandatory everywhere prices appear)
§ 5 Abs 2 ECG requires that it be **clearly recognisable whether prices include USt** and all charges. The current site states no such thing anywhere. **Blocking until the note is placed.**

**Resolved (BRIEF §2, 2026-11-28): Gloria is a Kleinunternehmerin.** 95 € / 850 € / 85 € are final prices.

**Approved wording.** Use the full note once per price block, in the same visual block as the prices (directly below the cards or the price table, not in the footer):
> **„Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“**

The coordinator's proposed sentence („Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“) is **approved**. I add „Alle Preise sind Endpreise.“ in front because the consumer-facing point of § 5 Abs 2 ECG is "is this the total?", and the tax reference alone doesn't say that plainly.

- **Short form** (only where space is tight, e.g. FAQ answers, meta descriptions; the full note must appear on the same page): „Endpreise, keine USt (Kleinunternehmerin)“. In FAQ/JSON-LD answers about prices, add the short form inside the answer (snippet-proof rule).
- Places: home `#angebote`, `/personal-training-kosten-wien` (price table + FAQ), every landing page that names a price, SCS page, `llms.txt` („Alle Preise sind Endpreise; Kleinunternehmerin gem. § 6 Abs. 1 Z 27 UStG, keine USt.“).
- JSON-LD: **do not** set `valueAddedTaxIncluded` (`true` would be wrong because no VAT is charged; `false` would suggest VAT comes on top). Leave plain `price` + `priceCurrency`.
- **Keep it current:** if turnover exceeds the Kleinunternehmer limit (since 2025: 55.000 € gross per year; details with the accountant), the status ends. Every price and this note must then change, and prices must be stated incl. 20 % USt. The owner should tell the agency immediately if that happens.

### 5.2 Market price comparison
- **Purpose:** context and orientation, not "we are cheaper/better". Gloria is above the Superprof average, so do not frame it as a bargain.
- **Superprof Ø ~51 €/h:** allowed only with name, link, **date of retrieval** and a description of what the figure is. Re-check on the publication date and keep a screenshot as evidence (coordinator stores it under `planning/seo-geo/evidence/`). Approved form:
  > „Auf superprof.at reichen die angegebenen Stundensätze für Personal Training in Wien von etwa 10 bis 120 €, der dort angezeigte Durchschnitt liegt bei rund 51 € (Stand: [PLACEHOLDER: Datum]; Angaben der Inserent:innen, nicht überprüft).“
- **„Studios 80–120 €“:** **no source exists** (the report states it without one). **Blocking unless documented** with at least 3 publicly available price lists, saved with date and screenshot, like-for-like (60 min, 1:1). Alternatively drop it or write a generic sentence without numbers: „In Studios und bei selbstständigen Trainer:innen mit Ausbildung liegen die Preise meist deutlich über Plattform-Durchschnitten.“ (Even that needs some evidence; better: „Preise hängen von Qualifikation, Ort, Dauer und Paket ab.“)
- **No naming of individual competitors** or their prices without a separate § 2a UWG check.
- **No disparagement:** never „Billig-Trainer“, „ohne Ausbildung“, „Hobby-Trainer auf Plattformen“. Differentiate with Gloria's **own** facts only („Ich bin Sportwissenschafterin (MSc) …“).
- No „fair“, „günstig“, „bestes Preis-Leistungs-Verhältnis“ claims. Neutral: „transparent“, „ohne Abo“ (only if true).

### 5.3 Example calculations and terms
- Show the formula: „1 × pro Woche ≈ 4 Termine im Monat × 85 € (10er-Block) = 340 €“. **Say clearly that this is a calculation, not a monthly subscription**, and that the 10er-Block is paid as 850 €. Avoid „ab 340 €/Monat“ as a headline.
- „ab“ prices must name the cheapest real per-session price and how to get it („ab 85 € pro Termin im 10er-Block“).
- **10er-Block terms must be visible before purchase.** Use the approved text in §5.5.
- „Kennenlerngespräch kostenlos“: fine.
- „Preis auf Anfrage“ for the planned Semi-Private group: fine. Keep „in Planung“ visible and take no payment for pre-registration.
- On the price page, any SCS mention needs the FITINN cost note (§5a.3).

### 5.4 Hours wording (all pages, GBP, schema)
- **Approved wording (owner):** „Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00.“ Use it verbatim or shortened without changing the meaning („nach Terminvereinbarung“ must always stay attached).
- **Forbidden:** „täglich 6–22 Uhr für dich da“, „Öffnungszeiten Gloria Fitness: 06:00–22:00“, „jederzeit buchbar“, „auch kurzfristig“ (unless true). These present the studio's hours as Gloria's availability and would mislead walk-in visitors.
- The hours apply to **Trainer's Gym only**. Never apply them to the SCS (§5a.4).
- **Schema:** see audit row 34. `openingHoursSpecification` on the `Gloria Fitness` business entity makes Google show "Geöffnet 06:00–22:00" as *Gloria's* hours. Prefer attaching the hours to a `Place` for Trainer's Gym (e.g. via `availableAtOrFrom` / `location`), or leave them out of the business entity. The `description` field is not displayed by Google, so it doesn't fix the problem.

### 5.5 10er-Block terms: consumer-law assessment and approved wording

**Owner terms (BRIEF §2):** valid 1 year from purchase. Free cancellation ≥ 48 h before a session; later cancellations count as used. No refunds. No AGB.

**Assessment.** This is my reading of Austrian law and is flagged for a lawyer (§8 item 5).
1. **The terms only bind if the client sees them before buying.** Without AGB, the price page plus a written confirmation at purchase (email/invoice) are what make them part of the contract. Even without the label "AGB", terms used for every client are pre-formulated contract terms. They are reviewed under **§ 879 Abs 3 ABGB** (grossly unfair secondary terms are void), **§ 864a ABGB** (surprising terms) and **§ 6 Abs 3 KSchG** (must be clear and understandable).
2. **48-h cancellation, late = used: defensible.** Gloria has blocked the slot and usually can't refill it at short notice. That is a legitimate interest and a common industry practice. Courts may moderate an excessive penalty (§ 1336 ABGB), but counting one session is proportionate. The other direction must also be stated: if *Gloria* cancels, the session is not deducted.
3. **1-year validity: moderate risk, defensible with a safety valve.** Austrian case law has struck down short expiry periods on prepaid vouchers where the provider had no legitimate interest. The general limitation period would otherwise be far longer. For a personal service with limited capacity and a discount (85 € vs 95 €), 12 months is a reasonable period, and a total loss of paid sessions is the risky part. **Minimum recommendation:** extend the validity for documented illness or injury. Even better: unused sessions can still be used after expiry with a top-up to the current single price instead of being forfeited. With the extension clause, I rate 12 months as defensible. Without it, I rate it a moderate risk.
4. **Blanket „keine Rückerstattung“: in my view not enforceable as written. Blocking as a published term.**
   - **If Gloria can't deliver** (long illness, stops working, moves, loses access to a training location without an alternative), the client must get back the money for open sessions. That follows from the general rules on non-performance and impossibility (§§ 918 ff, 1447 ABGB **[prüfen]**). Excluding it in pre-formulated terms against consumers would very likely be void (§ 879 Abs 3 ABGB, KSchG § 6). Refund: 85 € per open session.
   - **If the client can no longer train for an important reason** (e.g. permanent illness, pregnancy with a medical training ban, moving abroad), excluding any refund is risky. A fair mechanism: settle used sessions at the single price (95 €) and refund the rest. Giving up the discount is a legitimate interest.
   - **Change of mind / no longer interested:** "no refund" is defensible here.
5. **Withdrawal right (FAGG).** If a 10er-Block is bought **at a distance** (phone, email, messenger, online) or **outside Gloria's business premises**, the client generally has a **14-day withdrawal right** (§ 11 FAGG). The exception for leisure services with a fixed date (§ 18 Abs 1 Z 10 FAGG **[prüfen]**) probably does **not** cover a block without fixed dates. If the client isn't informed, the withdrawal period extends by up to 12 months. To start training within the 14 days, the client must expressly ask for it; if they then withdraw, they pay pro rata for sessions used. **This is the biggest practical risk.** It needs a lawyer-checked model notice (Muster-Widerrufsbelehrung) in the purchase confirmation. On the website, only a pointer goes up until then.
5a. **Update D36 (2026-11-29):** the block is sold **only in person, at the training location, after the first session**. In my view that is neither a distance nor an off-premises contract, because Gloria works regularly at both locations, so they count as business premises (§ 3 Z 3 FAGG **[prüfen]**). **No FAGG withdrawal right; the placeholder is removed**, and no „kein Rücktrittsrecht“ sentence either. Re-review if the sales channel ever changes (phone, email, online, prepayment before meeting).
6. **Can't deliver at a location:** if training at the SCS becomes impossible (e.g. FITINN withdraws permission), offer Trainer's Gym as an alternative. If the client can't reasonably accept that, refund the open sessions.

**Approved wording for the price page.** Owner sign-off is needed on the clauses marked ◆, which go beyond the current owner terms. They are my minimum carve-outs for "no refunds" and are **required** for legal approval.

> **10er-Block: 850 €** (10 × 60 Minuten, 85 € pro Termin, inkl. Trainingsplan in der App)
> - Gültig 12 Monate ab Kauf. ◆ Bei längerer Krankheit oder Verletzung (mit ärztlicher Bestätigung) verlängert sich die Gültigkeit um diese Zeit.
> - Du kannst Termine bis 48 Stunden vorher kostenlos absagen oder verschieben. Spätere Absagen zählen als genutzter Termin. Sage ich einen Termin ab, wird er natürlich nicht abgezogen.
> - Nicht genutzte Termine werden grundsätzlich nicht erstattet. ◆ Ausnahmen: Kann ich die Termine aus Gründen auf meiner Seite nicht anbieten, bekommst du 85 € pro offenem Termin zurück. Kannst du aus einem wichtigen Grund (z. B. dauerhafte Erkrankung) nicht mehr trainieren, verrechne ich die genutzten Termine zum Einzelpreis von 95 € und erstatte den Rest.
> - Den 10er-Block kannst du nach deinem ersten Training mit mir direkt vor Ort abschließen.
> - Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.

The same terms must go into the written purchase confirmation (email/invoice) for every 10er-Block. If Gloria rejects the ◆ clauses, the coordinator should log it in `decisions.md`. My recommendation then is to escalate to a lawyer before publishing the terms. The price itself may still be published, without the "keine Rückerstattung" sentence.

**Minimal Vertragsbedingungen for Gloria (outline only; a lawyer should draft them, §8):**
1. Vertragspartnerin, Leistung (1:1, 60 min, Orte Trainer's Gym / FITINN SCS; studio entry at FITINN not included), Termin nach Vereinbarung.
2. Preise und Zahlung (Endpreise, Kleinunternehmer note, due date, payment method; block payable in advance).
3. 10er-Block: validity, extension for illness/injury, personal and non-transferable (or transferable, owner's choice), what happens after expiry.
4. Termine: 48-h rule, lateness (session ends on time), cancellation by the trainer, replacement location.
5. Rückerstattung / wichtiger Grund / Unmöglichkeit (as above).
6. Abschluss nur vor Ort (D36), so no FAGG withdrawal clause is needed. If the sales channel changes: FAGG notice + Muster-Widerrufsformular.
7. Gesundheit: health questionnaire, duty to report complaints, diagnoses and medication, medical clearance for diagnoses, training is no medical treatment, trainer may stop a session for safety reasons.
8. Haftung within consumer-law limits (no exclusion for personal injury; KSchG § 6 Abs 1 Z 9). Studio house rules apply. Wardrobe and valuables.
9. Datenschutz: reference to the privacy notice, **separate explicit consent for health data** (Art. 9 DSGVO), training app provider.
10. Schluss: Austrian law, without removing mandatory consumer protection. Place of jurisdiction according to § 14 KSchG. Changes to the terms only with notice.

---

## 5a. `/personal-training-scs`: third-party premises (FITINN) and brand use

Facts (BRIEF §2): 1:1 sessions take place regularly at **FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf**. The premises belong to a third party. **Clients need their own FITINN membership or day pass, which is not included in Gloria's price.** **No fixed days:** appointments are arranged individually. The earlier `[VERIFY]` on membership and days is **resolved** by these facts.

Note: FITINN sells its own personal training (fitinn.at/personal-training ranks #1 for „personal trainer wien“ in the report). FITINN is therefore a **direct competitor**, which raises the risk of confusion.

### 5a.1 Brand use: "FITINN", "Westfield", "Shopping City Süd"
- **Allowed (descriptive/referential use to name the location, in line with honest practices):** naming the gym as the training location in body copy, the address block, FAQ and meta description. **Not in title/H1** (tightened, see §5a.2). Examples: „Personal Training in der SCS: im FITINN, Westfield Shopping City Süd“, „Wir trainieren im FITINN in der Westfield Shopping City Süd (Level 1), 2334 Vösendorf.“
- **Forbidden:**
  - FITINN or Westfield **logos**, brand colours/fonts, FITINN marketing photos, their slogans.
  - Any implied affiliation: „FITINN Personal Trainerin“, „offizielle Trainerin im FITINN“, „Partnerin von FITINN“, „in Kooperation mit FITINN“, „FITINN empfiehlt“, unless a **written agreement** says so and allows it.
  - Using the brand as a **keyword hook** beyond the location (e.g. targeting „fitinn personal training“, „fitinn trainer“, brand terms in Google Ads, the brand in the slug). The slug stays `/personal-training-scs`. This could be read as exploiting FITINN's reputation or creating confusion (UWG §§ 1, 2; trademark law **[prüfen]**).
  - Comparing with or disparaging FITINN's own PT offer (§ 2a UWG).
  - Statements about FITINN's facilities, equipment, prices or hours that we haven't verified.
- **Mandatory independence statement** (visible on the SCS page, near the first FITINN mention or in the "So läuft's" section):
  > „Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Personal Training ist mein eigenes Angebot und kein Angebot von FITINN.“
- **Photos:** no photos taken inside FITINN without FITINN's permission (house rules, other members' rights to their own image). Placeholders must not show FITINN branding. Use Gloria portraits or neutral images.
- **Schema:** do not create a `LocalBusiness` for the SCS (BRIEF). A `Place` named „FITINN, Westfield Shopping City Süd (Level 1)“ inside `areaServed`/`availableAtOrFrom` is acceptable as a location reference. No `logo`, no `brand`, no `sameAs` to FITINN URLs.

### 5a.2 Permission and the D17 publishing gate (ruling, 2026-11-29)
**Facts:** Gloria has FITINN's permission to *train* clients there. Whether she may *advertise* it is unclear.

**Ruling: a purely descriptive mention is defensible without written advertising permission.** Reasons:
- **Trademark law:** naming a third party's mark to identify *their* premises or service, where the client actually goes, is referential use. It is allowed if it follows honest practices (Art. 14 UMV / § 10 Abs 3 MSchG **[prüfen]**). That holds as long as there is no logo, no implied affiliation, no keyword hijacking, and the independence statement is present.
- **UWG:** naming the gym actually *helps* transparency. Clients must buy a FITINN membership or day pass, and the price note is only fully clear if the gym is named.
- **What remains is contractual or relationship risk.** Gloria's arrangement or FITINN's house rules for external trainers might restrict publicity. That is a matter between Gloria and FITINN, not a consumer-law issue. It is reduced to a minimum by the restrictions below.

**Superseded by D33 (owner override, 2026-11-29):** FITINN is named openly, including in the SCS title/H1. The owner accepts the residual contractual risk. The remaining conditions are binding: no logo or brand imagery, no implied partnership or endorsement, the independence statement on the SCS page, and the membership/day-pass note next to prices. Variant B and the title/H1 restriction below are kept only as a fallback if FITINN objects.

**Decision on D17: the hard gate ("written FITINN permission before go-live") is lifted and replaced by a fallback.**
- **Variant A (default)** may be published as soon as **Gloria confirms informally** (a message to the coordinator is enough) that neither her arrangement with FITINN nor the house rules forbid naming the location online. No written advertising permission from FITINN is needed.
- **Variant B (fallback)** is used if Gloria can't confirm that, or prefers not to name FITINN. It may be published **immediately** without any confirmation.
- If FITINN objects later: switch to Variant B within a few days (copy, schema, llms.txt, GBP).

**Tightened brand rules for Variant A** (stricter than §5a.1 because there is no advertising permission):
- "FITINN" only in body copy, address block, FAQ, meta description and the schema `Place` name.
- **Not** in the `<title>`, H1, slug, image alt texts, GBP business name or ads. Title/H1 use „SCS“ / „Shopping City Süd“ / „Vösendorf“ (e.g. „Personal Training in der SCS Vösendorf“).

**Variant A, approved wording (with brand):**
> „Nach Vereinbarung trainieren wir auch im FITINN in der Westfield Shopping City Süd (Level 1), 2334 Vösendorf. Die Termine dort vereinbaren wir individuell. Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet. Ich bin selbstständige Personal Trainerin und nicht bei FITINN angestellt. Das Personal Training ist mein eigenes Angebot und kein Angebot von FITINN.“

**Variant B, approved wording (no brand):**
> „Nach Vereinbarung trainieren wir auch in einem Fitnessstudio in der Shopping City Süd, 2334 Vösendorf. Die Termine dort vereinbaren wir individuell. Dafür brauchst du eine eigene Mitgliedschaft oder einen Tagespass dieses Studios. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit dem Studio abgerechnet. Welches Studio es ist und wo du dich über den Tagespass informieren kannst, sage ich dir im kostenlosen Kennenlerngespräch, also bevor du etwas buchst. Ich bin selbstständige Personal Trainerin. Das Training ist mein eigenes Angebot und kein Angebot des Studios.“

In Variant B: the schema `Place` name becomes „Shopping City Süd, Vösendorf“ (no FITINN). „Level 1“ is dropped because it would identify the gym anyway. §5a.3 notes use "des Studios" instead of FITINN. The disclosure in the call comes before the booking decision, so the extra cost is still disclosed in time. Variant A is more transparent and therefore preferred.

### 5a.3 Price transparency (mandatory)
Membership or a day pass is an unavoidable extra cost for SCS clients. It must be disclosed together with the price, not hidden (UWG § 2 Abs 4/6 material information **[prüfen]**). **Approved wording:**
> **„Für das Training im FITINN brauchst du eine eigene FITINN-Mitgliedschaft oder einen Tagespass. Diese Kosten sind nicht in meinem Preis enthalten und werden direkt mit FITINN abgerechnet.“**

- Placement: **in the same visual block as the price** on the SCS page (directly under the price, same font size), repeated in the SCS FAQ („Brauche ich eine Mitgliedschaft?“). Never only as a footnote or asterisk.
- Short form wherever the SCS is mentioned on other pages (home studio section, home FAQ „Wo findet das Training statt?“, Kosten page, llms.txt): „… auch im FITINN in der Westfield Shopping City Süd (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten).“
- Any „ab 85 €“ / „95 €“ on the SCS page must carry „zzgl. eigener FITINN-Mitgliedschaft oder Tagespass“ in the same line or directly below it.
- **Do not quote FITINN's membership or day-pass prices.** They are third-party prices, change often and would be our responsibility if wrong. Link instead: „Aktuelle Preise findest du direkt bei FITINN.“
- The Kleinunternehmer note (§5.1) also applies on the SCS page.

### 5a.4 Scheduling and hours
- **Approved:** „Termine in der SCS vereinbaren wir individuell.“ / „Wann wir in der SCS trainieren, stimmen wir gemeinsam ab.“
- **Forbidden:** fixed days or times („jeden Dienstag“, „SCS-Tage“), and the Trainer's Gym hours (06:00–22:00) applied to the SCS. Don't state FITINN opening hours unless the coordinator has verified them. If needed: „innerhalb der Öffnungszeiten des FITINN“ without numbers.
- Transport: „Badner Bahn, Haltestelle Vösendorf SCS“ is in BRIEF §2 and may be used. Other lines or travel times need `[VERIFY]`.

### 5a.5 Other
- All health rules (§§1–3) and notes (A, E) apply as on every page.
- Optional but sensible: „Im FITINN gilt die Hausordnung von FITINN.“
- No claims about the SCS page that differ from Trainer's Gym, e.g. a different price, unless the owner confirms them.

### 5a.6 Trainer's Gym (main location): confirmation
Facts (BRIEF §2): **studio access is included in Gloria's price**, and the studio is open to everyone. **No extra mandatory wording is needed.** Optional, and recommended on the Kosten and SCS pages to contrast with the FITINN note: „Im Trainer's Gym ist der Studio-Eintritt im Preis enthalten.“ Rules:
- Don't write „keine Zusatzkosten“ or „alles inklusive“ in general terms. Use the precise sentence above.
- Hours only in the §5.4 wording.
- The "Trainer's Gym" name is a factual location reference. No logo, no implied partnership (same logic as §5a.1, low risk).
- Transport lines remain `[VERIFY]` (BRIEF).

---

## 5b. Semi-Private waitlist as an email signup

**Ruling: the signup may be used only to inform people about the launch of the Semi-Private women's group.** That covers the start date, price, places and registration, plus at most one reminder. **It may not be used for general newsletters.** Consent must be specific to a purpose (Art. 4 Z 11, Art. 6 Abs 1 lit a, Art. 7 DSGVO), and advertising emails need prior consent (§ 174 TKG 2021). A general newsletter needs its **own, separate, unticked** checkbox (optional, see below). After the launch information has been sent, the waitlist data is deleted, except for people who also ticked the newsletter box.

**Form rules:**
- Mandatory field: email only. First name optional. **No health questions** and no "Beschwerden" free text.
- Checkbox **not pre-ticked**. Submitting the form without the tick is not possible.
- **Double opt-in required:** the confirmation email contains a link, and only confirmed addresses are stored as subscribers. Unconfirmed entries are deleted after at most 30 days. Log the time of signup and confirmation, plus the consent text version, as proof (Art. 7 Abs 1 DSGVO).
- Every email includes an unsubscribe link and the sender's identity (§ 174 TKG 2021, ECG § 6/§ 7 **[prüfen]**).
- Processor `[PROVIDER]`: a data processing agreement (Art. 28 DSGVO) is needed. If it's a US provider: EU-US Data Privacy Framework certification or SCCs. **No tracking pixels/open tracking** in the emails without separate consent (owner decision: no new trackers), and say so to the provider. The form must not load third-party scripts on page load (performance + consent). Prefer a plain HTML form posting to the provider.
- Consent banner/Datenschutz: add the section below.

**Checkbox text (required):**
> ☐ Ja, informiert mich per E-Mail, sobald die Semi-Private-Kleingruppe für Frauen startet (Termin, Preis, Anmeldung). Meine E-Mail-Adresse wird nur dafür verwendet und danach gelöscht. Die Einwilligung kann ich jederzeit über den Abmeldelink oder per E-Mail an getfit@gloriafitness.at widerrufen. Mehr in der [Datenschutzerklärung](/datenschutz#warteliste).

**Optional second checkbox (separate, unticked):**
> ☐ Zusätzlich möchte ich den Newsletter von Gloria Fitness mit Trainingstipps und Angeboten erhalten (ca. [PLACEHOLDER: Häufigkeit]). Abmeldung jederzeit.

(Only if a newsletter really exists. Otherwise leave it out. The Datenschutz text below then needs a newsletter paragraph too.)

**Button and microcopy:** button „Auf die Warteliste“. Note below: „Du bekommst gleich eine E-Mail. Bitte bestätige deine Anmeldung über den Link darin.“ Don't promise a place: „Die Warteliste ist unverbindlich und sichert dir noch keinen Platz.“

**Datenschutz section text (new section, anchor `#warteliste`, numbered after Calendly):**
> **Warteliste für die Semi-Private-Kleingruppe**
> Wenn Sie sich für die Warteliste eintragen, verarbeiten wir Ihre E-Mail-Adresse (und, falls angegeben, Ihren Vornamen) ausschließlich, um Sie über den Start der Semi-Private-Kleingruppe für Frauen zu informieren (Termin, Preis, Anmeldung). Die Anmeldung erfolgt im Double-Opt-in-Verfahren: Erst nachdem Sie den Link in unserer Bestätigungs-E-Mail angeklickt haben, werden Sie in die Warteliste aufgenommen. Wir speichern den Zeitpunkt der Anmeldung und der Bestätigung, um Ihre Einwilligung nachweisen zu können.
> *Rechtsgrundlage:* Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 174 TKG 2021).
> *Speicherdauer:* bis zur Information über den Start der Gruppe, danach löschen wir Ihre Daten, spätestens nach [PLACEHOLDER: 12] Monaten, falls die Gruppe nicht startet. Nicht bestätigte Anmeldungen löschen wir nach 30 Tagen. Den Nachweis der Einwilligung bewahren wir so lange auf, wie wir ihn zur Abwehr von Ansprüchen benötigen.
> *Widerruf:* Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen, über den Abmeldelink in jeder E-Mail oder per E-Mail an getfit@gloriafitness.at.
> *Empfänger:* Für den Versand nutzen wir [PROVIDER], [PLACEHOLDER: Anschrift], als Auftragsverarbeiter. [PLACEHOLDER: Falls Übermittlung in Drittland: Grundlage, z. B. EU-US Data Privacy Framework oder EU-Standardvertragsklauseln.] Wir werten nicht aus, ob Sie unsere E-Mails öffnen oder Links anklicken.

The provider and the "no open tracking" statement must match the actual configuration; the coordinator verifies before go-live.

---

## 5c. Datenschutz §5 (Calendly): replacement wording for lazy loading

The developer's `main.js` loads Calendly only in these cases: the booking area comes within about one screen of the viewport, a link to `#termin` is tapped, or the page is opened directly at `#termin`. Browsers without IntersectionObserver load it immediately. The text must describe exactly that. **Replace the first paragraph of §5** with:

> Für die Buchung des kostenlosen Kennenlerngesprächs nutzen wir einen Kalender von Calendly LLC, 115 E Main St, Buford, GA 30518, USA. Der Kalender wird **nicht schon beim Aufruf der Seite** geladen, sondern erst, wenn Sie in die Nähe des Buchungsbereichs scrollen, einen Button zur Terminbuchung antippen oder die Seite direkt beim Buchungsbereich (#termin) öffnen. Bei sehr alten Browsern ohne die dafür nötige Funktion wird der Kalender sofort geladen. Erst ab dem Laden des Kalenders verarbeitet Calendly technisch notwendige Daten wie Ihre IP-Adresse und Browserdaten und kann Cookies zu Sicherheits- und Funktionszwecken setzen (u. a. `__cf_bm`, `_cfuvid`, `m`). Bei einer Buchung übermitteln Sie zusätzlich Name, E-Mail-Adresse und gegebenenfalls Telefonnummer sowie Angaben zu Ihrem Anliegen an Calendly und an uns. **Bitte geben Sie bei der Buchung keine Gesundheitsdaten (z. B. Diagnosen oder Befunde) an.** Darüber sprechen wir im Telefonat.

Paragraphs 2 (UTM) and 3 (Rechtsgrundlage) stay unchanged. The UTM text is still accurate because the parameters are added when the calendar loads. Optional tweak to the consent banner: „Der Terminkalender (Calendly) setzt technisch notwendige Cookies, sobald er geladen wird.“ The cookie table row stays. Lazy loading is a data-minimisation improvement, but it is **not consent**, so the legal basis stays Art. 6 Abs 1 lit b/f DSGVO + § 165 Abs 3 TKG 2021. Apply the same text to all pages with the embed (one Datenschutz page, so one change). The matching Calendly question text (audit row 29) is still recommended.

---

## 6. Audit of the current live copy (as of 2026-11-28)

Risk: **H** = high / blocking before or with this rollout, **M** = medium (fix in this rollout), **L** = low (nice to fix).

| # | Page | Quote (current) | Risk | Issue | Suggested replacement |
|---|---|---|---|---|---|
| 1 | all 4 pages, JSON-LD `#gloria` | `"knowsAbout":[… "Rehabilitation","Trainingstherapie"]` | **H** | Machine-readable service claim in the MABG/rehab domain; AI engines repeat it | Remove both; see list in §4 |
| 2 | all 4 pages, JSON-LD | `"Masterstudium Sportwissenschaft (Gesundheitsförderung, Prävention, Rehabilitation, medizinische Trainingstherapie)"` | **H** | Same; "Masterstudium" is ambiguous | `"Master of Science (MSc) Sportwissenschaft"` |
| 3 | `/rueckenschmerzen-training-wien` | „Ich bin Sportwissenschafterin mit Schwerpunkt Gesundheitsförderung, Prävention, Rehabilitation und medizinische Trainingstherapie. Praktika in Rehabilitationszentren haben meinen Blick für Training nach Beschwerden geschärft.“ | **H** | Regulated terms in a *service* context on a health landing page. (The next sentence „Ich arbeite nicht therapeutisch …“ is good and stays.) | „Ich bin Sportwissenschafterin mit Schwerpunkt Gesundheitsförderung und Prävention. Praktika in Rehabilitationszentren haben mir gezeigt, wie wichtig ein behutsamer Aufbau ist. Ich arbeite nicht therapeutisch, sondern als Trainerin: …“ |
| 4 | all pages with prices (index cards + FAQ, Rücken, Frauen, Einsteiger, meta descriptions, JSON-LD, llms.txt) | „95 € pro 60 Minuten“, „850 €“ | **H** | No indication of whether USt is included (§ 5 Abs 2 ECG). VAT status now known (Kleinunternehmerin), so the fix is copy only. | Place the approved note from §5.1 near every price block: „Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“ |
| 5 | index hero + footer + llms.txt vs. `/impressum` | „Sportwissenschafterin (MSc)“ vs. „Inhaberin: Gloria Jeschko, B.Sc.“ | **H** | Contradictory degree information. **Owner confirmed MSc, Universität Wien**, so the Impressum is wrong. | Proposal to the owner: „Inhaberin: Gloria Jeschko, MSc“. Elsewhere use the §4 wordings. |
| 6 | `/impressum`, `/datenschutz` (body + meta/OG/Twitter description) | „2333 Leopoldsorf bei Wien“ | **H** (trivial fix) | Wrong geographic address in mandatory provider information (correct: **Leopoldsdorf**) | „2333 Leopoldsdorf bei Wien“ (owner to confirm) |
| 7 | `/impressum` | „Anwendbares Recht: GewO“; no Gewerbewortlaut, no UID statement, no Medieninhaberin/Unternehmensgegenstand | **M** (→ **H** once the Ratgeber goes live) | ECG § 5 / MedienG § 25 incomplete | Add: „Medieninhaberin und Diensteanbieterin: Gloria Jeschko …“, „Unternehmensgegenstand: Personal Training / [Gewerbewortlaut lt. GISA]“, „Gewerberechtliche Vorschriften: Gewerbeordnung 1994, www.ris.bka.gv.at“, „UID-Nr.: [PLACEHOLDER]“ (only if one was issued; a Kleinunternehmerin may still have one), „Blattlinie: Information über Krafttraining, Bewegung und Gesundheitsförderung sowie Präsentation des Angebots von Gloria Fitness.“ |
| 8 | `/rueckenschmerzen-training-wien`, `/krafttraining-fuer-frauen-wien`, `/personal-training-einsteiger-wien` | `.note` „Hinweis: Training ersetzt keine ärztliche Behandlung …“ placed **after the FAQ** | **M** | Good text, wrong place (§2.3); no red-flag list on the Rücken page | Move to just after the intro (text A); add box C on the Rücken page |
| 9 | `/rueckenschmerzen-training-wien` FAQ (+ JSON-LD) | „Darf ich mit Kreuzschmerzen trainieren? Meist ja, oft sogar bevorzugt.“ | **M** | Individual go-ahead to people in pain; "bevorzugt" is vague | „Bei unspezifischen Kreuzschmerzen wird meist empfohlen, aktiv zu bleiben [Quelle]. Bei neuen, starken oder ausstrahlenden Schmerzen, Taubheit oder nach einem Unfall klär bitte zuerst ärztlich ab, ob und wie du trainieren kannst.“ |
| 10 | `/rueckenschmerzen-training-wien` FAQ (+ JSON-LD) | „Bei vielen unspezifischen Rückenbeschwerden ja, ergänzend zu ärztlicher Abklärung. Kräftigere Muskulatur entlastet die Wirbelsäule.“ | **M** | Categorical "ja" plus an absolute causal claim | „Bei unspezifischen Rückenbeschwerden kann gezieltes Krafttraining ergänzend helfen. Eine kräftigere Rumpf- und Rückenmuskulatur kann die Wirbelsäule im Alltag unterstützen. Bei unklaren oder starken Schmerzen lass dich zuerst ärztlich abklären.“ |
| 11 | `/rueckenschmerzen-training-wien` | „Kräftigende Übungen verbessern die Stabilität der Wirbelsäule und die Belastbarkeit im Alltag.“ | **M** | Absolute claim | „Kräftigende Übungen können die Stabilität des Rumpfs und die Belastbarkeit im Alltag verbessern.“ |
| 12 | `/rueckenschmerzen-training-wien` FAQ (+ JSON-LD) | „Brauche ich eine ärztliche Zuweisung? Nein … Bei bekannten Diagnosen (z. B. Bandscheibenvorfall) bringe bitte Befunde mit **oder** sprich vorab mit deiner Ärztin …“ | **M** | With a diagnosis, the doctor's OK must be required, not optional. Befunde = health data (privacy). | „Für Personal Training brauchst du keine Zuweisung. Mit einer bekannten Diagnose (z. B. Bandscheibenvorfall) sprich bitte vorab mit deiner Ärztin oder deinem Arzt, ob und wie du trainieren darfst. Empfehlungen kannst du gern mitbringen.“ |
| 13 | `/rueckenschmerzen-training-wien` FAQ | „Wie lange dauert es, bis der Rücken besser wird?“ | L | The question presupposes improvement | „Wann merke ich erste Veränderungen?“ + text I |
| 14 | `/rueckenschmerzen-training-wien` | „Bei unspezifischen Rückenschmerzen wird in der Regel regelmäßige Bewegung statt langer Schonung empfohlen.“ | L | Correct, but unsourced | Add a source (NVL Kreuzschmerz / gesundheit.gv.at) |
| 15 | index „Über mich“ | „mein Schwerpunkt liegt auf Gesundheitsförderung, Prävention und Training nach Beschwerden.“ | **M** | "Training nach Beschwerden" reads as rehab | „… auf Gesundheitsförderung, Prävention und Training, das Rücksicht auf Beschwerden nimmt.“ |
| 16 | index „Über mich“ quals | „Sportwissenschaft (Master): Gesundheitsförderung, Prävention, Rehabilitation, medizinische Trainingstherapie“ | **M** | See §4. Credential context, so less severe than #3, but the term should go | „Master Sportwissenschaft (MSc), Universität Wien: Schwerpunkte Gesundheitsförderung und Prävention“ |
| 17 | index FAQ (+ JSON-LD) | „Gezieltes Krafttraining kann bei vielen Rückenbeschwerden ergänzend helfen, weil kräftigere Muskeln die Wirbelsäule entlasten.“ | **M** | "weil … entlasten" is an absolute causal claim | „… ergänzend helfen. Eine kräftigere Muskulatur kann die Wirbelsäule im Alltag unterstützen.“ (rest stays) |
| 18 | index FAQ (+ JSON-LD) | „Mehr Kraft und ein besseres Körpergefühl merken die meisten nach drei bis vier Wochen. Sichtbare Veränderungen brauchen meist acht bis zwölf Wochen.“ | L–M | Quasi-statistical timeline ("die meisten") with no basis | „Viele merken nach einigen Wochen regelmäßigen Trainings, dass sie kräftiger werden. Sichtbare Veränderungen brauchen meist länger, oft einige Monate. Wie schnell es geht, ist individuell …“ |
| 19 | index FAQ (+ JSON-LD) | „Für alle Erwachsenen, unabhängig von Alter und Fitnesslevel: … Menschen mit Büroalltag oder Rückenbeschwerden.“ | L | Universal suitability | Add „in angepasster Form. Bei Vorerkrankungen klären wir vorab, ob eine ärztliche Rücksprache sinnvoll ist.“ |
| 20 | index Angebote | „Alle Preise inklusive Betreuung und Trainingsplanung.“ | **M** | Ambiguous: the app training plan is only in the 10er-Block (card text). Risk of misleading about what is included. | „Alle Preise inklusive Betreuung. Im 10er-Block ist ein Trainingsplan in der App enthalten.“ + USt note |
| 21 | index card, `/personal-training-einsteiger-wien` | „Anamnese“ | L | Medical-sounding term | „Eingangsgespräch“ |
| 22 | index hero trust list | „Dipl. Personal Trainerin seit 2017“ | L | Doesn't match the certificate title; "seit" ambiguous | „Dipl. Fitness- und Personaltrainerin (2017)“ |
| 23 | index benefits | „Fortschritte, die du spürst“ | L | Mild implied promise | „Fortschritte, die du nachvollziehen kannst“ |
| 24 | `/krafttraining-fuer-frauen-wien` intro | „Krafttraining für Frauen stärkt Muskeln und Knochen, verbessert die Haltung und gibt dir im Alltag mehr Energie.“ | **M** | Absolute bone/posture claims | „Krafttraining macht dich stärker, kann helfen, Knochen gesund zu halten, und zu einer aufrechteren Haltung beitragen. Viele fühlen sich im Alltag energiegeladener.“ |
| 25 | `/krafttraining-fuer-frauen-wien` FAQ (+ JSON-LD) | „Ja. Es stärkt Muskeln und Knochen, verbessert die Haltung und unterstützt die langfristige Gesundheit. Es eignet sich für jedes Alter und Fitnesslevel.“ | **M** | Same plus universal suitability | „Ja. Krafttraining stärkt die Muskulatur, kann helfen, die Knochen gesund zu halten, und unterstützt die langfristige Gesundheit. In angepasster Form eignet es sich für jedes Alter und Fitnesslevel.“ |
| 26 | `/krafttraining-fuer-frauen-wien` | „… weil die Knochendichte mit dem Alter abnimmt. Wer früh anfängt, bringt mehr Reserven mit.“ | L | Fine, but unsourced | Add a source |
| 27 | `/krafttraining-fuer-frauen-wien` | „nicht im überfüllten Fitnessstudio“ | L | Generic contrast, no identifiable competitor → OK | Keep, or „in ruhiger Atmosphäre statt Studio-Trubel“ |
| 28 | `/personal-training-einsteiger-wien` FAQ | „Wenn du Befunde oder Beschwerden hast, erwähne sie bitte im Vorgespräch.“ | L | OK; add the referral | „… erwähne sie bitte im Vorgespräch. Bei Diagnosen klär bitte vorab ärztlich ab, ob Training für dich passt.“ |
| 29 | all landing pages, booking block | „Erzähl mir kurz von deiner Situation“ + Calendly „Angaben zu Ihrem Anliegen“ (Datenschutz §5) | **M** | Invites health data (Art. 9 DSGVO) into Calendly (US) without explicit consent | Calendly question text: „Bitte hier keine Gesundheitsdaten oder Befunde eintragen, das besprechen wir am Telefon.“ Datenschutz: add a health-data paragraph (escalation) |
| 30 | `/rueckenschmerzen-training-wien` meta | „Ab 95 € pro Termin.“ | L | The cheapest price is actually 85 € (10er-Block). Not harmful, but inconsistent. | „95 € pro Einzeltermin“ or „ab 85 € pro Termin im 10er-Block“ |
| 31 | index JSON-LD | Offer „Semi-Private Training für Frauen (in Planung)“ without price/availability | L | Could be read as bookable | Keep „(in Planung)“; optionally `"availability":"https://schema.org/PreOrder"` or omit the Offer |
| 32 | `/impressum` | „Aus dem Inhalt dieser Website können keine Rechtsansprüche entstehen.“ | L | Largely ineffective (liability for personal injury can't be excluded towards consumers), but harmless | Keep; don't rely on it. The health notes (A–I) are the real protection. |
| 33 | `llms.txt` | Prices without USt note; no "no therapy" statement; SCS without membership note | L–M | GEO-relevant: AI engines quote this file | Add the Kleinunternehmer note + „Gloria Fitness bietet Personal Training an, keine Physiotherapie, Trainingstherapie oder medizinische Behandlung.“ + SCS short form (§5a.3) |
| 34 | all pages, site schema (new dev partial `schema-site`) | `"openingHoursSpecification":[{… "opens":"06:00","closes":"22:00" …}]` on the `Gloria Fitness` LocalBusiness | L–M | Google shows these as the business's opening hours, which suggests walk-in availability. BRIEF: never present them as Gloria's availability. The `description` field isn't displayed. | Move the hours to a `Place` for Trainer's Gym or remove them from the business entity; visible copy uses the §5.4 wording |
| 35 | index „Studio“ section + FAQ „Wo findet das Training statt?“ (+ JSON-LD) | „Nach Vereinbarung sind 1:1-Termine auch bei der SCS möglich.“ | **M** | Doesn't say that a FITINN membership or day pass is needed and not included. That is material for the buying decision when shown next to prices. | „Nach Vereinbarung trainieren wir auch im FITINN in der Westfield Shopping City Süd (eigene FITINN-Mitgliedschaft oder Tagespass nötig, nicht im Preis enthalten). Termine dort vereinbaren wir individuell.“ |
| 36 | site schema `areaServed` | `{"@type":"Place","name":"FITINN, Westfield Shopping City Süd (Level 1)" …}` | L (OK) | Descriptive location reference with no logo/brand/sameAs → acceptable | Keep. Don't add `logo`, `brand` or FITINN `sameAs`. |

**Good practice already live (keep):** „kann ergänzend helfen“ (Rücken intro), „Ich arbeite nicht therapeutisch, sondern als Trainerin“, the Rücken FAQ with red-flag elements, „Training ersetzt keine ärztliche Behandlung“, no testimonials or ratings invented, „Einzelcoaching steht allen offen“, a free call that is really free.

---

## 7. Review rubric (used for every `reviews/<slug>.legal.md`)

**Verdicts:** `APPROVED` · `APPROVED WITH NOTES` (only non-blocking findings) · `CHANGES REQUIRED` (≥ 1 blocking finding).

**Blocking (B), must be fixed before approval:**
- B1: any RED phrase from §1.2, including in meta, alt text, JSON-LD, slugs and anchor texts.
- B2: a healing/cure/treatment/therapy/rehab claim, or the implication that Gloria diagnoses or treats.
- B3: a required note (§2.1) is missing, its meaning is weakened, or it is placed against §2.3 (footer-only, after the FAQ, collapsed only).
- B4: a FAQ or JSON-LD answer that loses its qualifier when quoted alone (snippet-proof rule).
- B5: invented or unverified facts: reviews, ratings, testimonials, client numbers, success rates, credentials beyond BRIEF §2, addresses or facts beyond BRIEF §2 (e.g. FITINN hours or prices), transport lines not in BRIEF and not marked `[VERIFY]`, medical endorsements, insurance reimbursement.
- B6: prices without the Kleinunternehmer note (§5.1); SCS prices or SCS mentions without the FITINN membership/day-pass note (§5a.3); unsourced or undated market comparisons; disparaging or not like-for-like comparisons; "ab" prices that don't exist.
- B13: waitlist form without an unticked checkbox, double opt-in or the purpose limit; waitlist used for newsletters (§5b). Publishing „keine Rückerstattung“ without the ◆ carve-outs (§5.5).
- B12: implied affiliation with FITINN/Westfield, FITINN in title/H1 (§5a.2), use of their logos, the brand as a keyword hook, missing independence statement on the SCS page, fixed SCS days, or studio hours presented as Gloria's availability (§§5.4, 5a).
- B7: exercise instructions for a diagnosis (Bandscheibe segment-specific, acute phase), or exercises without box F.
- B8: medicine, supplement, dosage or product recommendations.
- B9: credential wording outside §4 (e.g. "Trainingstherapie", "Reha-Expertin", a degree the owner hasn't confirmed).
- B10: answering a question classed RED in §3 (diagnosis, prognosis, surgery, hormones, painkillers).
- B11: a health claim in a Ratgeber without any source, where the claim goes beyond everyday training knowledge.

**Non-blocking (N), recommended:**
- N1: a YELLOW phrase that could be softened further.
- N2: a missing source for a general, uncontroversial statement.
- N3: wording ("Anamnese", "seit 2017"), tone, consistency between pages.
- N4: privacy hygiene (prompts that invite health data).
- N5: suggestions to improve trust signals in a compliant way (e.g. a "keine Therapie" sentence that also helps conversion).

**Owner-dependent (O):** items that cannot be resolved by copy. They are tracked as placeholders and **block go-live, not the copy deck** (Gewerbewortlaut, owner sign-off on the ◆ clauses of the 10er-Block terms (§5.5), FAGG notice, Gloria's informal OK for Variant A on the SCS page (otherwise Variant B), [PROVIDER] for the waitlist).

**Review file format:**
```
Verdict: CHANGES REQUIRED | Round n | Date
| ID | Severity (B/N/O) | Location (section/FAQ#/meta/schema) | Quote | Rule (§ of this doc) | Required fix / suggested text |
```
I always give a concrete replacement text so the copywriter can fix it in one pass. SEO trade-offs are noted. If SEO and legal disagree, the coordinator decides in `decisions.md`, but B-findings stay vetoed unless I withdraw them.

---

## 8. Escalation list: a human Austrian lawyer should double-check before go-live

Priority 1 (before go-live):
1. **Scope of activity vs. MABG/MTD/ÄrzteG:** training clients with a diagnosis (Bandscheibenvorfall, Osteoporose) under the free trade "Erstellung von Trainingskonzepten für gesundheitsbewusste Personen" (to be confirmed). Where is the line to Trainingstherapie? Is the positioning in §3.3/§3.4 defensible? Can "medizinische Trainingstherapie" be mentioned as study content at all?
2. **Impressum / Offenlegung:** completeness under ECG § 5 and MedienG §§ 24/25 once the Ratgeber exists (Blattlinie, Unternehmensgegenstand, UID).
3. **Gewerbe location:** the Gewerbe is registered in Lower Austria (BH Bruck/Leitha), with regular training at Trainer's Gym Wien 1050 and at the SCS. Is a "weitere Betriebsstätte" notification required (§ 46 GewO **[prüfen]**), or is this covered as work at clients'/third-party premises?
4. **SCS / FITINN:** my ruling that a descriptive mention without written advertising permission is defensible (§5a.2, Variants A/B), and the independence statement. Disclosure of the membership/day-pass cost (§5a.3). Liability on third-party premises.
5. **10er-Block / Vertragsbedingungen (high priority):** check the §5.5 assessment (1-year validity, 48-h rule, limits of „keine Rückerstattung“). Draft the minimal Vertragsbedingungen from the §5.5 outline. **FAGG:** D36 (in-person sale only) makes it moot in my view. Lawyer to confirm that both training locations count as business premises. Kleinunternehmer note wording (§5.1).
6. **DSGVO:** waitlist double opt-in and consent texts (§5b). Art. 9 health data in Calendly (US processor), the Eingangsgespräch/Anamnese forms, Befunde brought along, and the training app (which provider, where is data stored, DPA). Explicit consent wording; Datenschutzerklärung update.

Priority 2 (soon after):
7. **Price page comparisons (§ 2a UWG):** final text check once sources are documented.
8. **Liability and insurance:** Berufshaftpflicht coverage for clients with diagnoses; client health questionnaire (PAR-Q style) and its limits (exclusions for personal injury are invalid towards consumers, KSchG § 6 Abs 1 Z 9).
9. **Review/testimonial programme on GBP:** consent form, no incentives, compliance with the Omnibus rules.
10. **Nutrition content:** boundary to regulated nutrition advice (Diätologie under MTD-G; others **[prüfen]**) if the Ratgeber covers food topics.
11. **Women-only group (GlBG, goods and services):** low risk, quick confirmation.

---

## 9. Open questions for the owner (Florian → Gloria)

1. ~~VAT~~ **Resolved:** Kleinunternehmerin (BRIEF §2). Remaining: does a UID number exist (for the Impressum)? Please notify us if the Kleinunternehmer limit is exceeded.
1a. **FITINN:** permission to train has been confirmed. **New:** can Gloria confirm (informally) that her arrangement and FITINN's house rules don't forbid naming the location online? Yes → Variant A; no or unsure → Variant B (§5a.2).
2. ~~Degree~~ **Resolved:** MSc Sportwissenschaft, Universität Wien. Please change the Impressum (§4 proposal).
3. **Trainingstherapieliste:** Is Gloria registered with the BMSGPK as Trainingstherapeutin? (Expected: no. If yes, a separate review is needed.)
4. **Curriculum:** Does the degree really list "medizinische Trainingstherapie" / "Rehabilitation" as modules? (Only relevant if she insists on mentioning them.)
5. **Gewerbe:** exact Gewerbewortlaut (GISA extract). Any further Betriebsstätte registered for Vienna (Trainer's Gym) or the SCS (FITINN)?
6. **PFA:** full name of the academy and exact certificate title.
7. **10er-Block:** terms received. **New:** sign-off on the ◆ clauses in §5.5. Sales channel resolved (D36: in person only). Willing to have a lawyer draft short Vertragsbedingungen?
7a. **Waitlist:** which email provider is [PROVIDER]? Is a general newsletter planned (second checkbox yes/no)?
8. **Calendly form:** which questions does it ask? Which training app holds client plans?
9. **Insurance:** Does a Berufshaftpflicht exist, and does it cover clients with diagnoses?
10. ~~Market prices~~ **Resolved:** no owner source. Only published, citable figures from our own research (§5.2).
11. **Cooperations:** any real collaboration with doctors or physiotherapists that could be mentioned? Would a doctor or physio be willing to review the Bandscheibe/Osteoporose articles?
12. **Address:** confirm spelling "2333 Leopoldsdorf bei Wien" (the site currently says "Leopoldsorf").
13. **Supplements/affiliate:** confirm Gloria does not sell or recommend supplements or products (expected: no).

---

### Sources consulted for this document
- gesundheit.gv.at – Trainingstherapeut:in (ärztliche Anordnung, Trainingstherapieliste, no reimbursement as a standalone service): https://www.gesundheit.gv.at/gesundheitsleistungen/berufe/gesundheitsberufe-a-z/trainingstherapie/trainingstherapeut.html
- MABG § 32a / § 28 (Trainingstherapieliste, Berechtigung): https://www.jusline.at/gesetz/mabg/paragraf/32a.pdf, https://www.jusline.at/gesetz/mabg/paragraf/28.pdf
- BMSGPK Informationsblatt Trainingstherapie: https://www.sozialministerium.gv.at/dam/jcr:84ccbf97-cc2c-40db-8079-747bfdbbe785/Trainingstherapie%20Informationsblatt%20(29.9.2021).pdf
- MTD-Gesetz 2024, BGBl. I Nr. 100/2024: https://www.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2024_I_100/BGBLA_2024_I_100.html
- WKO NÖ Infoblatt Fitnessbetriebe (Gewerbewortlaut "Erstellung von Trainingskonzepten für gesundheitsbewusste Personen"): https://www.wko.at/noe/tourismus-freizeitwirtschaft/freizeit-sportbetriebe/fitnessbetriebe-infoblatt
- WKO Vorarlberg Merkblatt Fitnesstrainer ("Personaltrainer" not a GewO term): https://www.wko.at/vlbg/tourismus-freizeitwirtschaft/fitnesstrainer-infoschreiben-merkblatt.pdf
- USP – Kleinunternehmerregelung seit 2025 (55.000 €): https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/weitere-steuertatbestaende-und-befreiungen/kleinunternehmen.html

---

## Addenda

Added 2026-11-29 during the Wave 2 legal review (WOS, 50P, SCS, Ratgeber hub, UR, NA). These close rule gaps without rewriting the sections above. Where an addendum conflicts with an earlier section, the addendum wins.

**Ad-1 · FITINN after D33 (amends §5a.2 and rubric B12).** FITINN in the `<title>`, the H1 and the schema `Place` name is **no longer blocking**. The "tightened brand rules for Variant A" in §5a.2 apply only if the site falls back to Variant B. B12 still blocks: logos or brand imagery, implied partnership or endorsement, a missing independence statement on the SCS page, missing membership/day-pass notes next to prices, FITINN in the slug, FITINN as a keyword hook beyond the location (e.g. targeting „fitinn personal training“, ads), fixed SCS days, and FITINN hours. Alt texts: name FITINN only if the image actually shows the FITINN location (with permission), never on Gloria portraits. Recommended: SCS meta descriptions identify Gloria as an independent trainer, because FITINN sells its own PT.

**Ad-2 · When note B is required (clarifies §2.1).** B is required when a page **addresses or invites people with a diagnosis**: as the target group, as an offer for them, or in an FAQ about training with that condition (e.g. „Ich habe Arthrose: Geht das?“). It is **not** triggered by a mere mention in red-flag box C/D, in a definition („unspezifisch heißt: keine Ursache wie ein Bandscheibenvorfall gefunden“) or in an exclusion/referral sentence, provided F (Ratgeber) or an equivalent referral is on the page. The examples in B may be adapted to the page (e.g. „Osteoporose oder Arthrose oder nach einer Gelenkoperation“) without weakening it.

**Ad-3 · Box F on landing pages (extends §2.1).** F applies to **any page** with self-practice exercise content: exercise choice plus dosage, easier/harder progressions, or a „zu Hause“ prompt. Landing pages may use a shortened F adapted to the target group (e.g. „mit sicherem Halt“, dizziness/unsteadiness for 50+), placed directly before that content. Preview cards (name + purpose + photo, no dosage or progression) don't need F. They get the line „Welche Übungen für dich passen, legen wir im Training gemeinsam fest. Das ist keine Anleitung zum Nachmachen.“

**Ad-4 · Trust bars and badges.** A GREEN phrase can turn RED out of context. In a trust bar or badge, „Mit ärztlicher Freigabe“, „ärztlich abgestimmt“ or similar reads as a medical endorsement or quality seal. Ambiguous health claims are judged by their least favourable reading. Use the conditional form („Bei Osteoporose nur nach ärztlicher Freigabe“) or leave it out. Badges may only state verifiable facts about Gloria or the offer (degree, free call, 1:1).

**Ad-5 · Describing hormonal change (clarifies §3.5).** One sourced, descriptive sentence of physiology is allowed as context, e.g. „In den Wechseljahren sinkt der Östrogenspiegel. Dadurch kann die Knochenmasse schneller abnehmen [Quelle].“ Conditions: no claim that training affects, balances or replaces hormones (beyond the approved F1 framing in §3.5), no symptom list, and note G on the page.

**Ad-6 · Note H vs. the §3.9 bridge sentence.** On Osteoporose pages, the §3.9 bridge sentence („Ernährung, Calcium und Vitamin D spielen bei Osteoporose eine Rolle. Wie viel du brauchst und ob Präparate sinnvoll sind, klärst du mit Ärzt:in oder Apotheke.“) satisfies H. Pages that touch painkillers or medicines use H verbatim.

**Ad-7 · Statements about other methods and professions.** No negative or comparative effect claims about other methods or providers: massage, stretching, physiotherapy, chiropractic, osteopathy, gyms („bringt nichts“, „ändert wenig“, „besser als Physio“). That includes groups of providers (UWG §§ 1, 2a; §3.2). Present Gloria's approach positively and with a source, and describe other methods neutrally („Viele empfinden Massage als wohltuend.“).

**Ad-8 · Question headings that mirror search queries.** An H2 may mirror a search query that contains a yellow word („Welche Übung hilft schnell/sofort …?“, „Was hilft bei …?“), as long as the **first sentence of the answer** refutes or qualifies it and the referral sits in the same answer. Questions classed **RED** in §3 (diagnosis, prognosis, surgery, hormones, painkillers, „Wie fühlt sich … an“) stay off-limits, even as headings.

**Ad-9 · Hub and listing pages.** A page that only lists articles and makes no health claims doesn't need notes A/B. A scope sentence („ersetzen keine ärztliche Abklärung …“) plus the author line „Trainerin, keine Ärztin und keine Physiotherapeutin“ is enough. Claims about the content itself („regelmäßig aktualisiert“, „geprüft“) must be true and kept true. „fachlich geprüft von …“ only applies per §3.3.

**Ad-10 · Photos of real people on condition-specific pages.** A recognisable client shown on a page about Osteoporose, Wechseljahre, Rücken or 50+ implies they have that condition or belong to that group, which is health data (Art. 9 DSGVO) plus image rights. Use a model who isn't a client, or get written consent that names the page and topic. Alt texts never attribute a condition or age to the person shown.
