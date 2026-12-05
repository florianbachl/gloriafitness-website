# Spec: `/krafttraining-wechseljahre-osteoporose-wien`

| Field | Value |
|---|---|
| File | `krafttraining-wechseljahre-osteoporose-wien.html` (new) · Template **T2** · Wave **W2** · **YMYL high** (3 legal rounds, timeline §1.2) |
| Keywords | primary **krafttraining osteoporose** + Wien. Title/meta/H1/PAA-H2 (5)/FAQ (4): **SEO §1.1**. "Wie oft ab 50?" is owned by 50P: link it, don't answer it |
| Legal | high (legal §3.4 + §3.5). Required, all visible in the upper half: **note A + B + G**, then **box E** + pre-start sentence (§3.6). The FAQ "Hormone" uses the exact §3.5 framing. **No** "Osteoporose-Spezialistin", no "Prävention/Rehabilitation" study focus in service copy (D13; the SEO entity list is overridden here). Calcium/Vitamin D: one bridge sentence only (box H, D15). Sources ≥ 2, shown in a "Quellen" list |
| Primary CTA | `#termin`, topic label |
| Inbound | FRA, 50P, OS (primary landing of OS), KF, KOS, Home tile, hub |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.hero` (paper), breadcrumb "Gloria Fitness › Wechseljahre & Osteoporose" | first screen | eyebrow · H1 (SEO, ≤ 80 per SEO; keep ≤ 60 visible if possible) · intro 30–45 words, sourced framing ("kann helfen, … zu erhalten") · button (topic label) · text link → `#preise` · `.trust` 3 | **IMG-WOS-01** (fallback IMG-EXIST-02) | `hero` |
| 2 | `.prose`: `.answer` "Auf einen Blick" → **`.note` A + B (one aside, two paragraphs) + G** → H2 "Was passiert in den Wechseljahren mit Muskeln und Knochen?" (40–60 words, source mandatory) | GEO + legal | as T2 | | |
| 3 | `.benefits` (cream) "Worauf wir im Training achten" | method | 3 × (H3 ≤ 32 + 15–25 words): Kraftreize/progressive Belastung · Gleichgewicht · individuelle Dosierung mit ärztlicher Freigabe | | |
| 4 | `.prose` (paper): H2 "Welches Krafttraining ist in den Wechseljahren sinnvoll?" · H2 "Welches Krafttraining ist bei Osteoporose sinnvoll?" · H2 "Ist Krafttraining bei Osteoporose sicher?" (answer-first, 120–250 words each, sourced) + `.note` **box E** + pre-start sentence | depth + safety | 3 H2s. Optional `.prose-table` "Training in den Wechseljahren auf einen Blick" (Häufigkeit · Schwerpunkt · Dosierung), sourced | optional **IMG-WOS-02** (3:2, E7) | C → OS **(after box B/E)**, C → FRA |
| 5 | Exercise preview (tint) | competence | 3 cards (E1): H3 + 1 sentence, no instructions | EX-17-B, EX-04-B, EX-21-B. Drop if not shot | `.textlink` → OS |
| 6 | `.prose` (paper): H2 "Krafttraining für Frauen ab 50: warum jetzt?" 100–150 words | captures the "ab 50" women intent | | | C → 50P "für alle ab 50" |
| 7 | `.steps` (cream) | process, including the clearance step | 3 steps: Kennenlerngespräch → ärztliche Freigabe/Empfehlungen mitbringen → Eingangsgespräch & behutsamer Aufbau | | |
| 8 | `#preise` (paper): `.intro-call` + 3 cards (Einzeltermin, 10er-Block, Semi-Private women's group `btn ghost`) + **USt note** + `.textlink` → KOS | price | as Home | | `mid`, `waitlist-semi` |
| 9 | compact about (tint) | E-E-A-T | 40–60 words, one real first-hand sentence from the Gloria interview (`[PLACEHOLDER]` until supplied) | IMG-EXIST-01 | |
| 10 | `.faq-wrap` (paper) | PAA | **4 per SEO §1.1** (Hormone, Freigabe, mit 55/60 anfangen → 50P, nur Frauen?). Each answer snippet-proof | | `faq` |
| 11 | H2 "Quellen" `ol` (paper, `.prose`) | YMYL trust | ≥ 2 sources (DVO, gesundheit.gv.at, WHO 2020) | | external, `rel="noopener"` |
| 12 | "Mehr zum Thema" (cream) | links | OS, 50P, FRA | | |
| 13 | `.book#termin` | conversion | H2 ≤ 50 + note A short repeat | | embed |

## Schema
SEO §3.4: global + WebPage (**with `citation`**) + Service (audience female, suggestedMinAge 40) + FAQPage + BreadcrumbList.
