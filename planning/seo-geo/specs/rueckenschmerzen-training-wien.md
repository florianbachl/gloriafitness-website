# Spec: `/rueckenschmerzen-training-wien`

| Field | Value |
|---|---|
| File | `rueckenschmerzen-training-wien.html` (revise; today a single `.prose`) · Template **T2** · Wave **W1**. Ratgeber links (UR, NA, HB, BS) are switched on in **W2**; BS only after its legal gate |
| Keywords | primary **rückentraining wien / training bei rückenschmerzen wien**. Title, meta, H1 (keep current), PAA/H2, FAQ (4): **`guidelines-seo-geo.md` §1.1** |
| Legal | medium risk (legal §3.1). Required: **note A** after the hero/"Auf einen Blick" + **box C (red flags back)** in the upper half, before any Ratgeber link. Neck section: **box D** short form or a pointer to D. Fix audit rows #3, #8–14, #30 |
| Primary CTA | on-page `#termin`, topic label (timeline §4.3) |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 0 | Header | | `.is-current` on "Training" | | |
| 1 | `.hero` (paper): breadcrumb "Gloria Fitness › Rückenschmerzen-Training" → eyebrow → H1 → intro → actions → `.trust` → photo | first screen | eyebrow ≤ 40 · H1 (SEO) · intro 30–45 words: entity anchor + "kann ergänzend helfen" framing (keep the existing model sentence) · button ≤ 32 (topic label) · text link → `#preise` · `.trust` 3 × ≤ 28 | **IMG-RUE-01** (fallback IMG-EXIST-02) 4:5, LCP on desktop | `hero` → `#termin` |
| 2 | `.prose`: `.answer` "Auf einen Blick" (E8, 5–6 bullets) → `.note` **A** → H2 "Hilft Krafttraining bei Rückenschmerzen?" with a 40–60-word answer-first paragraph + source link | GEO + legal | bullets ≤ 12 words each (Für wen, Wo, Preis + USt short form, Format 1:1 60 min, Trainerin, Erster Schritt) · note A verbatim (legal §2.2) · H2 answer: sourced (NVL / gesundheit.gv.at) | none | none |
| 3 | **H2 "Wann solltest du zuerst zum Arzt?"** + `.note` **box C** (paper, inside `.prose`) | YMYL, legal §2.3 #2 | intro sentence ≤ 20 words + box C verbatim | none | none |
| 4 | `.benefits` "Für wen" (cream) | relevance | H2 ≤ 45 · 3 × (H3 ≤ 32 + 15–25 words): Bürojob/viel Sitzen, wiederkehrende Kreuzschmerzen (unspezifisch, abgeklärt), Wiedereinstieg nach Beschwerden (with clearance) | none | |
| 5 | `.prose` (paper): H2 "Kann ich mit Kreuzschmerzen trainieren?" (answer-first, legal audit #9 text) + H2 "Personal Training oder Physiotherapie: was ist der Unterschied?" (60–100 words, scope statement) + H2 "Mein Hintergrund" (credentials in legal §4 wording, audit #3 replacement) | depth + scope | 3 H2 sections, 80–150 words each | none | `.textlink` → `/#ueber-mich` |
| 6 | Exercise preview (tint): H2 ≤ 45 + `.grid.three` of 3 `.card`s (E1) | competence, feeds UR | per card: H3 exercise name ≤ 30 + 1 sentence ≤ 20 words (what it trains; **no instructions**, to avoid cannibalising UR) · `.textlink` below → UR "Übungen für den unteren Rücken" **(W2)**. In W1 the text link is left out and the cards stay | EX-01-B, EX-02-B, EX-04-B (1:1). **If not shot: drop the whole section in W1** | → UR (W2) |
| 7 | `.prose` (paper): H2 "Nacken, Haltung und Bürojob" 80–120 words + box D short pointer (1 sentence: "Bei Nackenschmerzen mit Schwindel, Kribbeln … zuerst ärztlich abklären") | covers the Nacken/Büro intent without owning it | 1 H2 | none | C → NA, C → HB **(W2)** |
| 8 | `.steps` "So läuft das Training ab" (cream) | process | 3 × (H3 ≤ 32 + 15–30 words): Kennenlerngespräch → Eingangsgespräch & erstes Training → Steigerung & Plan in der App | none | |
| 9 | `#preise` (paper): `.intro-call` + `.grid.three` (Einzeltermin, 10er-Block, 3rd card = Kennenlerngespräch "kostenlos") + **USt note** + `.textlink` → KOS | price + mid CTA | card bullets as on Home; the "ab 85 € im 10er-Block" wording follows legal audit #30 | none | `mid`, cards → `#termin`; `.textlink` → `/personal-training-kosten-wien` |
| 10 | compact about `.about-grid` (tint) | E-E-A-T | H2 ≤ 30 · 40–60 words · `.quals` 3 (legal §4) | IMG-EXIST-02 (or IMG-EXIST-01 if the hero uses -02) | `about` → `/#ueber-mich` |
| 11 | `.faq-wrap` (paper) | PAA | **4 Q&A per SEO §1.1** (Zuweisung · Bandscheibenvorfall → BS link (W2/gate) · Kreuzschmerzen (if not used as an H2) · Wie oft). Answers 40–60 words, with the qualifier inside each answer | none | `faq` |
| 12 | "Mehr zum Thema" `.topics` (cream) | internal links | 3 tiles: **W1** EIN, FRA, KOS · **W2** UR, NA, HB | none | |
| 13 | `.book#termin` (navy) | conversion | H2 ≤ 50 (goal wording, no health-detail invitation, `_flows.md` §3.3a) + optional 1-line note A repeat | | embed |

## Schema
SEO §3.4: global + WebPage (+ `citation` for the sourced claims) + Service + FAQPage + BreadcrumbList.

## Copy reuse
Keep the H1 and the "kann ergänzend helfen" intro. Remove the current "Mein Hintergrund" wording (audit #3) and move the note from after the FAQ to S2.
