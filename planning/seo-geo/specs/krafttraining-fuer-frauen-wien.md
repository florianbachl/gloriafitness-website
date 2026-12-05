# Spec: `/krafttraining-fuer-frauen-wien`

| Field | Value |
|---|---|
| File | `krafttraining-fuer-frauen-wien.html` (revise) · Template **T2** · Wave **W1** (links to KF, WOS, 50P added in W2) |
| Keywords | Title carries **krafttraining für frauen wien**, H1 carries **personal trainer wien frauen**. Title/meta/H1/H2/FAQ: **SEO §1.1**. "krafttraining für frauen" without "wien" is owned by the Ratgeber KF |
| Legal | low–medium (legal §3.7). **Note A** after "Auf einen Blick" because bones/posture are discussed. Yellow wording for bones and posture. Pregnancy, Rückbildung and pelvic floor are out of scope (D12). Keep "Einzelcoaching steht allen offen". Audit #24–27 |
| Primary CTA | `#termin` (topic label) · **co-CTA: Semi-Private waitlist block** (timeline §4.3, `_flows.md` F7) |

## Sections
| # | Section (component, bg) | Purpose | Content slots (length) | Images | CTA / links |
|---|---|---|---|---|---|
| 1 | `.hero` (paper), breadcrumb "Gloria Fitness › Krafttraining für Frauen" | first screen, women-for-women angle | eyebrow ≤ 40 · H1 (SEO) · intro 30–45 words (entity anchor; female trainer) · button ≤ 32 · text link → `#kleingruppe` ≤ 30 · `.trust` 3 | **IMG-FRA-01** (fallback IMG-EXIST-02) | `hero` |
| 2 | `.prose`: `.answer` "Auf einen Blick" (5–6 bullets) → `.note` A → H2 "Warum mit einer Trainerin trainieren?" (answer-first 40–60 words, no claims about other trainers) | GEO + legal | as T2 | none | |
| 3 | `.benefits` (cream) "Was Krafttraining dir bringen kann" | value, yellow wording | 3 × (H3 ≤ 32 + 15–25 words) using the audit #24 replacement language | none | |
| 4 | `.prose` (paper): H2 "Was lernst du im Training?" (Grundübungen: Kniebeuge, Kreuzheben, Drücken, Ziehen) 100–150 words + H2 "Krafttraining in jeder Lebensphase" 60–90 words | depth | 2 H2 | none | C → KF **(W2)** "wie oft Frauen Krafttraining machen sollten"; C → WOS, C → 50P **(W2)** |
| 5 | Exercise preview (tint): `.grid.three` 3 `.card`s (E1) | show the training | H3 ≤ 30 + 1 sentence each, no instructions | EX-17-B, EX-04-B, EX-18-B. Drop the section if not shot | `.textlink` → KF (W2) |
| 6 | `#kleingruppe` (paper): H2 "Personal Training oder Frauen-Kleingruppe?" + `.prose-table` (E4; columns: Format · Betreuung · Preis · Status; rows 1:1 / Semi-Private "in Planung, Preis auf Anfrage") + **waitlist co-CTA**: `.intro-call` with `.tag` "Voranmeldung", strong ≤ 45, p ≤ 25 words (no start date, no group size, no price), `btn ghost` + mail text link | waitlist (F7) | table caption ≤ 60 chars | none | `waitlist-semi` → Calendly waitlist event (fallback `#termin`); `waitlist-mail` → mailto |
| 7 | `.steps` (cream) | process | 3 steps (as RUE, women-neutral wording) | none | |
| 8 | `#preise` (paper): `.intro-call` + 3 cards (Einzeltermin, 10er-Block, Semi-Private `btn ghost`) + **USt note** + `.textlink` → KOS | price | as Home | none | cards → `#termin` / `waitlist-semi` |
| 9 | compact about (tint) | E-E-A-T | as RUE S10 | IMG-EXIST-01 | |
| 10 | `.faq-wrap` (paper) | PAA | **4–5 per SEO §1.1** (zu muskulös · Frauengruppe → `#kleingruppe` · reines Frauenstudio? **honest no**; the `[VERIFY]` atmosphere detail must be resolved before deploy · Anfängerin → EIN). The "wie oft" and "lohnt sich" questions moved to KF | none | `faq` |
| 11 | "Mehr zum Thema" `.topics` (cream) | links | W1: EIN, RUE, KOS · W2: KF, WOS, 50P | | |
| 12 | `.book#termin` | conversion | H2 ≤ 50 | | embed |

## Schema
SEO §3.4: global + WebPage + Service (audience female) + FAQPage + BreadcrumbList. If the Semi-Private Offer is kept, it carries no price (legal audit #31).
