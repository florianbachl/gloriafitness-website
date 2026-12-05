# SEO/GEO Rollout – Project Brief (single source of truth)

Coordinator: main session (Claude). Owner/approver: Florian (agency) for client Gloria Jeschko.
Date of kickoff: 2026-11-28. **Scope decision by owner: everything ships now** (no phased publishing), except where a coordinator-approved, compelling reason exists. Missing photos are NOT a reason to delay — use placeholders.

## 1. Repo & paths
- Repo root: `/Users/florian/.superset/worktrees/gloriafitness-website/have-geo-seo-report-0e0a3a6a`
- Live site source: `gloriafitness/public/` (plain HTML, one stylesheet `css/style.css`, `js/main.js`, `js/analytics.js` (PostHog, consent-gated), Firebase Hosting with `cleanUrls: true`, `trailingSlashBehavior: REMOVE`, see `gloriafitness/firebase.json`).
- Planning workspace (never deployed): `planning/seo-geo/`
  - `BRIEF.md` – this file
  - `report-full-dump.txt` – full text dump of the keyword/GEO report (8 sheets: Übersicht, Low Hanging Fruits, Keywords (~720 rows), Fragen & FAQ, Content-Plan, Cluster & Saisonalität, Wettbewerb & Lokal, Einstellungen). Grep it.
  - `timeline.md` – marketing strategist
  - `specs/` – UX/PM page specs (`specs/_ia.md`, `specs/_templates.md`, `specs/<slug>.md`, `specs/_photo-shotlist.md`)
  - `guidelines-seo-geo.md` – SEO/GEO expert
  - `guidelines-legal.md` – legal reviewer
  - `copy/<slug>.md` – copywriter (final copy decks)
  - `reviews/<slug>.seo.md`, `reviews/<slug>.legal.md` – review rounds
  - `decisions.md` – coordinator decision log (conflicts resolved, rationale)
- **Only the developer edits `gloriafitness/public/`.** All other agents write only in `planning/seo-geo/`.
- Do not commit, push or deploy. Coordinator handles git.

## 2. Business facts (verified by owner – use exactly)
- Brand: **Gloria Fitness** · Trainerin: **Gloria Jeschko**, Sportwissenschafterin (MSc; Schwerpunkte Gesundheitsförderung, Prävention, Rehabilitation, medizinische Trainingstherapie als Studieninhalt), Dipl. Fitness- und Personaltrainerin (PFA) 2017, selbstständig seit 2019, Erfahrung Therme Wien Fitness 2022–2023, Praktika in Reha-Zentren.
- Standort: **Trainer's Gym, Margaretenstraße 87, 1050 Wien** (Margareten). Studio-Öffnungszeiten: **täglich 06:00–22:00** (Training nach Terminvereinbarung innerhalb dieser Zeiten).
- **SCS is offered regularly** for 1:1 sessions at **FITINN, Westfield Shopping City Süd (Level 1), 2334 Vösendorf** (Badner Bahn stop „Vösendorf SCS“). This is NOT Gloria's own premises, so no separate LocalBusiness entity for it. Model it as a service location (`Place`/`availableAtOrFrom`). **Clients need their own FITINN membership or day pass** (not included in Gloria's price; say so clearly). **Days are not fixed:** SCS appointments are arranged individually with each client. Never state fixed days or times for SCS.
- **FITINN (owner override, D33):** name „FITINN“ / „FITINN in der Shopping City Süd (SCS)“ openly wherever it helps conversion/SEO/GEO, including the SCS page title/H1 and schema Place name. Still required: no FITINN logo or brand imagery, no implied partnership or endorsement, an independence statement on the SCS page, and the membership/day-pass note next to prices.
- **Degree:** MSc Sportwissenschaft, **Universität Wien** (Zentrum für Sportwissenschaft, „Schmelz“). The Impressum's „B.Sc.“ is wrong → MSc. Year unknown.
- **10er-Block terms:** valid **1 year** from purchase; free cancellation up to **48 h** before a session (later cancellations count as used); **no refunds**. **No AGB yet** (legal to advise).
- **Studio price comparison:** no owner source → only use figures from published, citable sources found by our own research.
- PostHog settings stay unchanged (owner decision).
- **Trainer's Gym access is included** in Gloria's price (no extra membership). The studio is open to everyone, not women-only.
- **SCS prices are the same** as in Vienna (95 € / 850 €), plus the client's own FITINN membership or day pass.
- **Semi-Private waitlist = an email collection** (newsletter-style signup), not a Calendly event. It needs a consent checkbox, a double opt-in (DSGVO/TKG § 174 proof), a Datenschutz update and a lightweight, no-framework implementation (dev proposes).
- Directions (Öffis, parking, entrance): owner will confirm → keep `[VERIFY]`.
- PFA = **Personal Fitness Academy Vienna** (Dipl. Fitness- und Personaltrainerin, 2017).
- Semi-Private group size: **max. 5** participants.
- Trainer's Gym is a **personal-trainer-only gym**: at most ~4 other trainer/client pairs on the floor at once. Quiet, no regular gym crowd; "quiet atmosphere" claims are allowed in that framing.
- "Many clients start from zero" is true but not universal → phrase as „Viele … starten bei null, andere bringen schon Erfahrung mit.“
- Waitlist retention: confirmed emails are kept until unsubscribe, for as long as Gloria offers groups (no fixed 12-month limit). Unconfirmed signups are deleted after 30 days. The confirmation link's validity follows the Brevo default.
- Owner TODOs are tracked in `planning/seo-geo/owner-todos.md`.
- **VAT: Gloria is a Kleinunternehmerin.** Prices are final prices with no USt. Required note near prices: „Als Kleinunternehmerin gemäß § 6 Abs. 1 Z 27 UStG wird keine Umsatzsteuer verrechnet.“ (Legal to confirm wording.)
- Hours wording (owner-approved): „Training nach Terminvereinbarung, innerhalb der Studio-Öffnungszeiten täglich 06:00–22:00.“ Never present them as Gloria's personal availability.
- Prices: 1:1 Einzeltermin **95 €/60 min**; 1:1 10er-Block **850 €** (85 €/Termin, inkl. Trainingsplan in der App); Semi-Private-Kleingruppe für Frauen **in Planung, Preis auf Anfrage**; Kennenlerngespräch **kostenlos, ca. 15 min, telefonisch**.
- Contact: getfit@gloriafitness.at · +43 680 2188909 · Booking: Calendly embed at `#termin`.
- Google Business Profile: **exists** (owner manages; we give optimization checklist).
- Gloria **wants to actively offer**: Wechseljahre/Osteoporose training, 50+/Senior:innen training, plus the existing Rücken / Frauen / Einsteiger focus.
- Public transport near Margaretenstraße 87: likely U4 Pilgramgasse / Kettenbrückengasse and bus lines — **must be marked `[VERIFY]`** in copy until coordinator confirms; do not state as fact.
- Unknown / never invent: reviews/ratings counts, testimonials, client numbers, success stats, certifications not listed above. Use `[PLACEHOLDER: …]` tokens.

## 3. Report key findings (digest)
- KD in AT almost all 0–20 → ranking = content quality + local signals + reviews.
- Money keywords: „personal trainer wien“ (1.000/Mo, CPC 2,36 €), „personal trainerin wien“ (390), „fitnesstrainerin wien“ (1.300), „personal training wien“ (390).
- Women niche: „krafttraining für frauen“ 880/Mo, „personal trainer wien frauen“ 140, „frauen fitness wien“ 210, „fitnessstudio für ältere frauen wien“ 170. Reddit r/wien shows real demand for a female trainer for women.
- Osteoporose/Wechseljahre: „krafttraining osteoporose“ 210/Mo, rising; cluster 2.420/Mo.
- Rücken/Nacken info volume: „übungen unterer rücken“ 2.400, nacken cluster 5.930, Bandscheibe cluster 5.270 (YMYL).
- Kosten page: SERP weak, CPC high → strong opportunity.
- Seasonality: peaks January & March → publishing now (late Nov/Dec) is ideal.
- Local to-dos: GBP, reviews (target 20+ in 6 months), NAP consistency (herold.at, stadtbranche.at, superprof.at, starofservice.at, Trainer's Gym website), LocalBusiness/HealthClub + Person + FAQPage schema, district terms (Margareten, 1050, near 1040/1060/1120), Anfahrt section.

## 4. Page inventory (all in scope now)
Existing (revise): `/` (index), `/rueckenschmerzen-training-wien`, `/krafttraining-fuer-frauen-wien`, `/personal-training-einsteiger-wien`, plus `impressum`, `datenschutz` (NAP only), `404`.
New landing pages: `/personal-training-kosten-wien`, `/krafttraining-wechseljahre-osteoporose-wien`, `/krafttraining-50plus-wien`.
Open decisions for strategist (recommend, coordinator decides): separate `/personal-training-wien` vs. homepage as head-term page; SCS location page (e.g. `/personal-training-scs`).
Ratgeber hub `/ratgeber` + articles: `/ratgeber/uebungen-unterer-ruecken`, `/ratgeber/nackenverspannung-uebungen`, `/ratgeber/krafttraining-frauen`, `/ratgeber/osteoporose-uebungen`, `/ratgeber/krafttraining-anfaenger`, `/ratgeber/haltung-verbessern-buerojob`, `/ratgeber/training-nach-bandscheibenvorfall`.

## 5. Hard constraints
- **Design system stays as is**: existing tokens in `:root` of `css/style.css` (paper/cream/tint/ink/blue/navy…), Georgia serif headings, system sans body, existing components (`.hero`, `.page-head`, `.breadcrumb`, `.card`, `.topics`, `.steps`, `.benefits`, `.answer`, `.note`, `.prose`, `.prose-table`, `.faq-wrap`, `.book`, `.calendly-box`, `.footer` …). New components only if no existing one fits, and they must use the same tokens and visual language.
- Mobile first. Performance budget: Lighthouse mobile ≥ 95 all categories, LCP < 2.0 s (4G), CLS < 0.05, no new frameworks, no web fonts, no new third-party scripts. JS only where needed.
- Language: German, **de-AT**, informal **du**, warm, plain, short sentences, matching the current site voice. Austrian terms (Jänner, Sportwissenschafterin, Ärzt:in). Gender: existing style (`:innen`).
- Accessibility: WCAG 2.2 AA, semantic HTML, existing skip link / focus styles.
- Health content: no healing promises, no diagnosis, no therapy claims; Gloria is a trainer, not a physio/doctor. Legal reviewer has **veto**; SEO reviewer advises.
- Privacy: existing consent banner/Datenschutz must cover any new embeds; no new trackers.

## 6. Workflow
1. Phase 1 (parallel): strategist → `timeline.md`; UX/PM → `specs/`; SEO/GEO → `guidelines-seo-geo.md`; Legal → `guidelines-legal.md` + audit of current live copy; Dev → technical foundation (images, schema NAP, perf baseline, shared partial strategy).
2. Phase 2: Copywriter writes `copy/<slug>.md` per spec + both guidelines.
3. Phase 3: SEO review → Legal review → copywriter revision (≤ 3 rounds). Coordinator resolves deadlocks in `decisions.md`.
4. Phase 4: Owner review of finished designs + copy.
5. Phase 5: Dev implements; coordinator QA; PR.
