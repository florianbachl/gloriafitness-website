# PROGRESS: SEO/GEO rollout (read this first in a new session)

Branch: `feat/seo-geo-rollout` (remote). Commit after each finished page, then push. Never deploy without the owner's OK.
Preview: from `gloriafitness/`, `npx serve -l 56093 public` → http://localhost:56093 (port 5000 is taken by macOS).
Skills: `gf-copy-rules` (write/merge copy), `gf-review` (SEO/legal review), `gf-build-page` (implement a page). Give agents the skill name rather than the full guidelines.
Agent policy (D41): fresh agents per task; Sonnet for SEO review, merges and page builds; Opus for new copy and legal review. **At most 2 agents in parallel.** Don't resume agents unless the owner asks.

## Status per page (2026-11-30)
| Page | Copy | SEO review | Legal review | Merged (v2) | Built | Owner OK |
|---|---|---|---|---|---|---|
| home | ✔ | ✔ | ✔ | ✔ | built, unverified (screenshots + Lighthouse missing) | – |
| personal-training-kosten-wien | ✔ | ✔ | ✔ | ✔ | – | – |
| krafttraining-fuer-frauen-wien | ✔ | ✔ | ✔ | ✔ | – | – |
| rueckenschmerzen-training-wien | ✔ | ✔ | ✔ | ✔ | – | – |
| personal-training-einsteiger-wien | ✔ | ✔ | ✔ | ✔ | – | – |
| krafttraining-wechseljahre-osteoporose-wien | ✔ | ✔ (check completeness) | ✔ 1 blocking | – | – | – |
| krafttraining-50plus-wien | ✔ | ✔ (check) | ✔ 3 blocking | – | – | – |
| personal-training-scs | ✔ | ✔ (check) | ✔ ok | – | – | – |
| ratgeber (hub) | ✔ | ✔ (check) | ✔ ok | – | – | – |
| ratgeber/uebungen-unterer-ruecken | ✔ | **missing** | ✔ ok | – | – | – |
| ratgeber/nackenverspannung-uebungen | ✔ | **missing** | ✔ 1 blocking | – | – | – |
| ratgeber/krafttraining-frauen | ✔ | – | – | – | – | – |
| ratgeber/osteoporose-uebungen | ✔ | – | – | – | – | – |
| ratgeber/krafttraining-anfaenger | ✔ | – | – | – | – | – |
| ratgeber/haltung-verbessern-buerojob | ✔ (check lengths) | – | – | – | – | – |
| ratgeber/training-nach-bandscheibenvorfall | **missing** | – | – | – | – | – |
| datenschutz (§5 Calendly, waitlist section), impressum (MSc, Leopoldsdorf, Blattlinie) | legal texts exist | – | – | – | – | – |

## Next steps (in order)
1. Verify the homepage (gf-build-page "Done means") → owner review link → commit.
2. Build the other 4 Wave 1 pages one at a time (Sonnet, gf-build-page) → owner link each → commit.
3. Finish the Wave 2 SEO reviews (UR, NA) → merge Wave 2 batch A (Sonnet, gf-copy-rules) → build.
4. Write the Bandscheibe article (Opus, gf-copy-rules) → review the 5 new articles → merge → build.
5. Datenschutz/Impressum updates → final QA → PR → owner decides deploy (Wave 1 / Wave 2).

Open owner items: `owner-todos.md`. Decisions: `decisions.md`.
