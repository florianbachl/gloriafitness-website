# PROGRESS: SEO/GEO rollout (read this first in a new session)

Branch: `feat/seo-geo-rollout` (remote). Commit after each finished page, then push. Never deploy without the owner's OK.
Preview: from `gloriafitness/`, `npx serve -l 56093 public` → http://localhost:56093 (port 5000 is taken by macOS).
Skills: `gf-copy-rules` (write/merge copy), `gf-review` (SEO/legal review), `gf-build-page` (implement a page). Give agents the skill name rather than the full guidelines.
Agent policy (D41): fresh agents per task; Sonnet for SEO review, merges and page builds; Opus for new copy and legal review. **At most 2 agents in parallel.** Don't resume agents unless the owner asks.

## Status per page (2026-11-30)
| Page | Copy | SEO review | Legal review | Merged (v2) | Built | Owner OK |
|---|---|---|---|---|---|---|
| home | ✔ | ✔ | ✔ | ✔ | built, unverified (screenshots + Lighthouse missing) | – |
| personal-training-kosten-wien | ✔ | ✔ | ✔ | ✔ | built, check 0 errors, LH 100/99/100/100 | – |
| krafttraining-fuer-frauen-wien | ✔ | ✔ | ✔ | ✔ | built, check 0 errors, LH 100 (mailto instead of waitlist form) | – |
| rueckenschmerzen-training-wien | ✔ | ✔ | ✔ | ✔ | built, check 0 errors, LH 100 (review added teasers/Quellen) | – |
| personal-training-einsteiger-wien | ✔ | ✔ | ✔ | ✔ | built, check 0 errors, LH 100 | – |
| krafttraining-wechseljahre-osteoporose-wien | ✔ | ✔ | ✔ v2 ok with notes | ✔ | built, check ok (title 61 chars), LH 100; quote/photo/S5 omitted | – |
| krafttraining-50plus-wien | ✔ | ✔ | ✔ v2 ok with notes | ✔ | built, check ok, LH 100; quote/photo/S5/Quelle 4 omitted | – |
| personal-training-scs | ✔ | ✔ | ✔ ok | ✔ | built, check ok, LH 100; F2, Anreise column omitted | – |
| ratgeber (hub) | ✔ | ✔ | ✔ ok | ✔ v2 | – (no article built yet) | – |
| ratgeber/uebungen-unterer-ruecken | ✔ | ✔ | ✔ ok | ✔ v2 | built, LH 100; dosage/photos/Leitlinie omitted | – |
| ratgeber/nackenverspannung-uebungen | ✔ | ✔ | ✔ | ✔ v2 | built, LH 100; dosage/Pausenplan/photos omitted | – |
| ratgeber/krafttraining-frauen | ✔ | ✔ | ✔ ok | ✔ v2 | built, LH 100; dosage/Praxissätze/photos omitted | – |
| ratgeber/osteoporose-uebungen | ✔ | ✔ | ✔ 1 blocking fixed | ✔ v2 | built, LH 100; dosage/fall tips/photos omitted | – |
| ratgeber/krafttraining-anfaenger | ✔ | ✔ | ✔ ok | ✔ v2 | built, LH 100; dosage/Praxissatz/photos omitted | – |
| ratgeber/haltung-verbessern-buerojob | ✔ | ✔ | ✔ 1 blocking fixed | ✔ v2 | built, LH 100; dosage/photos omitted | – |
| ratgeber/training-nach-bandscheibenvorfall | **missing** | – | – | – | – | – |
| datenschutz (§5 Calendly, waitlist section), impressum (MSc, Leopoldsdorf, Blattlinie) | legal texts exist | – | – | – | – | – |

## Phase: human review (started 2026-12-01)
Build stopped by owner. 16 content pages + legal pages exist in `public/`, nothing committed. Owner reviews design and copy, feedback comes back as change requests.
**Not built:** `/ratgeber` hub (hub v2 deck ready; build together with the 6 articles' hub re-adds: breadcrumb link, BreadcrumbList item, `isPartOf`), Bandscheibe article (no deck, D10 gate), Datenschutz/Impressum updates.
**Omitted everywhere pending Gloria/owner:** dosages (sets x reps, holds), Praxissätze/quotes, photos, Leitlinie/Cochrane year+DOI. Homepage still shows 5 yellow placeholders (first session, Öffis, parking, entrance, GBP URL).
**Open decisions:** Cochrane Q7 entry (kept on Wechseljahre, dropped on 50plus); Kosten table 3 (legal confirm); Rücken extras (teasers/Quellen); A/B plan table (Anfänger) and Dauer column (Haltung); "Crunches" in Osteoporose caution; renumber legal rule additions Ad-11..Ad-17 (duplicate numbers) before adding to guidelines-legal.md.

## Next steps (in order)
1. Verify the homepage (gf-build-page "Done means") → owner review link → commit.
2. Build the other 4 Wave 1 pages one at a time (Sonnet, gf-build-page) → owner link each → commit.
3. Finish the Wave 2 SEO reviews (UR, NA) → merge Wave 2 batch A (Sonnet, gf-copy-rules) → build.
4. Write the Bandscheibe article (Opus, gf-copy-rules) → review the 5 new articles → merge → build.
5. Datenschutz/Impressum updates → final QA → PR → owner decides deploy (Wave 1 / Wave 2).

Open owner items: `owner-todos.md`. Decisions: `decisions.md`.
