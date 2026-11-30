---
name: gf-copy-rules
description: Compact, binding rules for writing or merging German copy for gloriafitness.at (facts, voice, health-claim limits, mandatory notes, GEO answer format). Use before writing, revising or merging any copy deck in planning/seo-geo/copy/.
---

# Gloria Fitness: copy rules (compact)

Precedence when sources disagree: **BRIEF.md §2 + decisions.md** > guidelines-legal.md (incl. Addenda, which win over its earlier sections) > guidelines-seo-geo.md > specs. The SEO fact sheet (§0.2) is partly outdated: D17 is lifted (D28/D33), the MSc is confirmed, and PFA = Personal Fitness Academy Vienna.

All paths are relative to `planning/seo-geo/`.

## Read (only these)
1. `BRIEF.md` §2 (facts) and `decisions.md` (all rows; short).
2. `guidelines-legal.md`: §1.1–1.2 (traffic light), §2.2–2.3 (approved note texts A–I and placement), **only your topic** in §3, §5 if the page shows prices, §5a if SCS, §5b if waitlist, and **Addenda**.
3. `guidelines-seo-geo.md`: §0.2 fact strings (with the overrides above), §0.3 anchor sentence, **only your page** in §1.1, §1.2 question registry, §2.1–2.8.
4. `specs/<slug>.md` for your page, plus `specs/_templates.md` for your page type only.
Do not read timeline.md, the report dump or other pages' specs unless a rule above sends you there.

## Facts: exact strings (never invent anything else)
- Gloria Jeschko, Sportwissenschafterin (MSc, Universität Wien) · Dipl. Fitness- und Personaltrainerin (Personal Fitness Academy Vienna, 2017) · selbstständig seit 2019 · Therme Wien Fitness 2022–2023. Never: Trainingstherapie, Reha as a service, Physio, „Spezialistin“.
- Trainer's Gym, Margaretenstraße 87, 1050 Wien (Margareten). A personal-trainer-only gym with at most ~4 other pairs; studio entry is included in the price; open to everyone.
- Hours: „Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00.“
- 1:1 Einzeltermin 95 € / 60 min · 10er-Block 850 € (85 €/Termin, inkl. App-Trainingsplan), valid 1 year, sold in person after the first session, 48 h free cancellation, refund rules per legal §5.5 · Kennenlerngespräch kostenlos, ca. 15 min, telefonisch.
- VAT note next to every price block: „Alle Preise sind Endpreise. Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“
- SCS: „FITINN in der Westfield Shopping City Süd (SCS), 2334 Vösendorf“. Same prices; own FITINN membership or day pass needed, not included (note next to prices); appointments arranged individually; independence statement on the SCS page; no logo or partnership wording.
- Semi-Private: Kleingruppe für Frauen, max. 5, in Planung → email waitlist (legal §5b, consent text per D42).
- Market range (pricing page only): `market-prices.md`, with source + „Stand: November 2026“; no competitor names.
- Unknown → `[PLACEHOLDER: …]` / `[VERIFY: …]`. Directions/Öffis stay `[VERIFY]`.

## Voice
de-AT, „du“, warm, calm, plain, short sentences, no hype, no AI filler. Austrian terms (Jänner, Ärzt:in, Sportwissenschafterin). Gender with `:innen`.

## Health-claim core (details: legal §1.2)
Training, not treatment. Effects on muscles = OK; effects on conditions = „kann … ergänzend …“ + source. No result timelines in weeks, no guarantees, no superlatives, no statements about other methods (Ad-7). Every FAQ answer must hold up legally on its own (qualifier inside the answer). JSON-LD text = visible text, word for word. Never answer Schmerzmittel/Calcium/Supplement/Matratze questions (D15); Bandscheibe: no step-by-step exercises (D16).

## GEO format
Question-style H2/H3 → a 40–60-word direct answer first → detail. The anchor sentence early on every page. One primary keyword per URL; each question is answered on exactly one page (registry §1.2). „Auf einen Blick“ box + tables where the spec asks for them.

## Output
`copy/<slug>.md` (with `/` → `__`): header (slug, version, status, primary KW, open placeholders) → title/meta/OG → sections by spec ID → FAQ → alt texts → reviewer notes / changelog. Self-check against legal §7 and SEO §6.1 gates before saving. Save each page as soon as it's done.
