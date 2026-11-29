# Decision log (coordinator)

| # | Date | Decision | Rationale | Source |
|---|---|---|---|---|
| D1 | 2026-11-28 | All pages ship in one rollout; no phased publishing | Owner decision; only a compelling reason justifies a delay | Owner |
| D2 | 2026-11-28 | Missing photos don't block; use placeholders plus a shot list for Gloria | Owner decision | Owner |
| D3 | 2026-11-28 | NAP: Trainer's Gym, Margaretenstraße 87, 1050 Wien; open daily 06:00–22:00 | Owner-verified facts | Owner |
| D4 | 2026-11-28 | SCS is a regular location; Wechseljahre/Osteoporose and 50+ are active offers | Owner-verified | Owner |
| D5 | 2026-11-28 | Legal reviewer has veto; SEO reviewer advises; coordinator breaks deadlocks | Health-claims risk outweighs ranking gains | Plan |
| D6 | 2026-11-28 | Planning docs live in `planning/seo-geo/` (not deployed) | Owner approved | Owner |
| D7 | 2026-11-28 | No separate `/personal-training-wien`; homepage targets „personal trainer(in) wien“ | Avoids cannibalization; local signals point to `/`. Re-check at day 90 | Strategist, approved |
| D8 | 2026-11-28 | **SCS page IS built** (`/personal-training-scs`, ships with Wave 2) | Owner confirmed FITINN SCS. Overrides the strategist's "no page yet" because the facility is now known. Modelled as a service location, not a LocalBusiness | Coordinator |
| D9 | 2026-11-28 | Kleinunternehmerin → USt exemption note next to prices | Price-display law | Owner |
| D10 | 2026-11-28 | Two deploys: Wave 1 on 10.12 (Home, Kosten, Frauen, Rücken, Einsteiger), Wave 2 on 15.12 (rest). Bandscheibe gate: no legal sign-off by 18.12 → move to 11.01 | Still "everything now". Gate keeps the riskiest YMYL page from shipping unreviewed | Strategist, approved |
| D11 | 2026-11-28 | Ratgeber articles: no Calendly embed; CTA goes to the matching landing page's `#termin` | Performance + internal link value | Strategist, approved |
| D12 | 2026-11-28 | Dropped keywords: osteoporose spezialist wien, medizinisches krafttraining (krankenkasse), bodenbeckentraining (→ month 3) | Legal risk or intent mismatch | Strategist, approved |
| D13 | 2026-11-28 | Remove „Rehabilitation“/„Trainingstherapie“ from schema `knowsAbout` and from service copy; „medizinische Trainingstherapie“ not mentioned on the site | Regulated in AT (ministry list + referral); Gloria not listed | Legal (veto) |
| D14 | 2026-11-28 | Studio hours go on a nested `Place` (Trainer's Gym), not on the business entity | Avoid implying walk-in availability | Legal |
| D15 | 2026-11-28 | No answers to Schmerzmittel/Calcium/Supplement/Matratzen questions; redirect to Ärzt:in/Apotheke | Outside trainer competence; liability | Legal (veto) |
| D16 | 2026-11-28 | Bandscheibe article: no step-by-step exercise instructions; general principles + doctor clearance | YMYL/liability | Legal (veto) |
| D17 | 2026-11-28 | SCS page needs written FITINN permission before go-live (built now, publishing gated) | Third-party premises/brand | Legal, pending owner |
| D18 | 2026-11-29 | Canonical host = apex `https://gloriafitness.at` (www → apex redirect already live). All canonicals/sitemap/schema/llms/robots switch; GBP and directory links updated by owner | Canonical pointing at a redirecting host is a conflicting signal | SEO + Dev, approved |
| D19 | 2026-11-29 | `trailingSlash: false` replaces the invalid `trailingSlashBehavior` key | `/impressum/` returns 404 live | Dev |
| D20 | 2026-11-29 | Eyebrow color #2579b4 → #1f6ea6; breadcrumb links underlined | WCAG AA hard constraint; visually near-identical | Coordinator |
| D21 | 2026-11-29 | Calendly lazy-loads near `#termin` or on CTA click; Datenschutz §5 wording to be updated in copy round | Saved 3.6 MB per page | Dev; legal to reword |
| D22 | 2026-11-29 | Monthly price example = 4 × 85 € = 340 €; no "Studios 80–120 €" claim without a source | Accuracy / comparative-advertising rules | Legal + SEO |
| D23 | 2026-11-29 | FITINN: no logo, no implied partnership; legal decides between a descriptive brand mention and a neutral "Fitnessstudio in der SCS" | Permission to train exists; advertising permission unclear | Owner + Legal |
| D24 | 2026-11-29 | Credential: MSc Sportwissenschaft, Universität Wien; Impressum B.Sc. → MSc (proposed to owner) | Owner-verified | Owner |
| D25 | 2026-11-29 | 10er-Block: 1 year validity, 48 h free cancellation, no refunds; legal to assess consumer-law enforceability + AGB outline | Owner facts; KSchG risk | Owner + Legal |
| D26 | 2026-11-29 | Market price range only from our own sourced research (`market-prices.md`), aggregated, dated, no competitor names | Comparative-advertising rules | Owner |
| D27 | 2026-11-29 | PostHog config unchanged | Owner decision | Owner |
| D28 | 2026-11-29 | D17 gate lifted. SCS page ships with Variant B („ein Fitnessstudio in der Shopping City Süd“); switch to Variant A (names FITINN) after Gloria's informal OK (T5) | Publishable now with no brand risk | Legal + Coordinator |
| D29 | 2026-11-29 | Credential wording: „Sportwissenschafterin (MSc, Universität Wien)“, no year | Legal | Legal |
| D30 | 2026-11-29 | 10er-Block page wording follows legal §5.5 (48 h ok; extension on documented illness; pro-rata refund rules); pending Gloria sign-off + lawyer check of withdrawal right | Flat "no refund" likely unenforceable (KSchG) | Legal, owner pending |
| D31 | 2026-11-29 | Waitlist list used only for the group launch; no newsletter use without a separate checkbox | TKG § 174 / DSGVO purpose limitation | Legal |
| D32 | 2026-11-29 | Market range on pricing page = own research (9 sites, Nov 2026): single session 80–180 € (median 110 €), 10er 60–130 €/session; platform sentence only if Superprof is verified | Sourced, aggregated, dated | Strategist |
| D33 | 2026-11-29 | **Owner override:** name „FITINN SCS“ / „FITINN in der Shopping City Süd“ wherever it helps conversion/SEO/GEO (SCS page title/H1 allowed, homepage, Standorte, schema Place name). Kept from legal: no logo, no implied partnership/endorsement, independence statement, membership/day-pass note next to the price | Owner accepts residual risk; legal rated naming as defensible (Variant A) | Owner |
| D34 | 2026-11-29 | 10er-Block clauses per legal §5.5 approved by owner (sales channel still open → withdrawal-right wording stays placeholder) | Owner | Owner |
| D35 | 2026-11-29 | Waitlist provider = Brevo (form endpoint pending); Superprof average (~51 €/h) verified by owner → platform sentence stays | Owner | Owner |
| D36 | 2026-11-29 | 10er-Block is sold in person only, after the first session, at the training location. Likely no FAGG withdrawal right (not a distance or off-premises contract, since she regularly works at the gym); legal to confirm, then the withdrawal placeholder is removed | Owner fact | Owner |
| D37 | 2026-11-29 | FITINN price reference = plain text („Aktuelle Preise findest du direkt bei FITINN“), no outbound link | Transparency is met without passing link equity to a competitor | Coordinator |
| D38 | 2026-11-29 | Review process: SEO and legal review the same draft in parallel; the copywriter merges both; coordinator resolves conflicts (legal wins on claims) | Speed; reviews are independent | Coordinator |
| D39 | 2026-11-29 | No FAGG withdrawal right for the 10er-Block (in-person sale at the training location); placeholder removed. Re-review if remote sales start | Legal | Legal |
| D40 | 2026-11-29 | Incremental delivery: each page is implemented, checked and committed as soon as its copy passes review; owner previews progress while the next batch is written. This replaces the single owner review before implementation | Owner request | Owner |
| D41 | 2026-11-29 | Agent setup: retire strategist + UX; fresh task-scoped agents from now on. Sonnet for SEO review, merges and page builds; Opus for new copy and legal review | Cost; state lives in files | Owner |
| D42 | 2026-11-29 | Waitlist consent: „…wird nur dafür verwendet und gelöscht, sobald ich mich abmelde oder Gloria keine Gruppen mehr anbietet.“ Datenschutz #warteliste updated to match (no 12-month limit); legal re-checks in the Datenschutz round | Owner retention fact + purpose limitation | Coordinator |
| D43 | 2026-11-29 | Einsteiger tiles: keep the merge editor's choice (Wave 2 tiles = Krafttraining für Anfänger + ab 50) | Avoids duplicate tiles | Coordinator |
