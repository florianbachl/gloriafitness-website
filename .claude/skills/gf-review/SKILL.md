---
name: gf-review
description: How to run an SEO/GEO or legal review of a gloriafitness.at copy deck, reading only the rules that matter and using the standard output format. Use when reviewing files in planning/seo-geo/copy/.
---

# Gloria Fitness: review procedure (compact)

Precedence: **BRIEF.md §2 + decisions.md** > guidelines-legal.md (Addenda win) > guidelines-seo-geo.md. Owner decisions you must NOT flag: D33 (FITINN named openly, incl. SCS title/H1), D36/D39 (in-person 10er sale, no withdrawal right), D37 (no FITINN link), D42 (waitlist consent wording). All paths are relative to `planning/seo-geo/`.

## Read (only these)
- Both roles: `BRIEF.md` §2, `decisions.md`, the deck `copy/<file>.md`, and its spec `specs/<slug>.md` (skim the section list only).
- **Legal reviewer:** `guidelines-legal.md` §1.1–1.2, §2.1–2.3, the topic section in §3 for this page, §5/§5a/§5b if relevant, §7 (rubric), Addenda. Format model: `reviews/rueckenschmerzen-training-wien.legal.md`.
- **SEO reviewer:** `guidelines-seo-geo.md` §0.2–0.3 (note: §0.2 is outdated where BRIEF differs), this page's entry in §1.1, §1.2 registry, §2.1–2.8, §6 (rubric + template). Format model: `reviews/rueckenschmerzen-training-wien.seo.md`.
Don't read other decks in full. For cannibalization, `grep` titles, H1s and FAQ questions across `copy/*.md`.

## Output: `reviews/<file>.<seo|legal>.md`
1. Verdict line (SEO: Pass / Revise + score; Legal: Approved / Approved with notes / Changes required).
2. Gate or blocking table.
3. Findings, numbered: location (section ID), quote, reason, **exact replacement text**, severity (SEO: must/should · Legal: blocking/non-blocking).
4. SEO only, „Quellen“: for each `[QUELLE …]`, give a verified source (prefer gesundheit.gv.at, WHO, Austrian/German guidelines, Austrian professional societies): URL, title, short quote/paraphrase, date checked, supports yes/no. If none supports it, give a softened sentence. Never cite a page you haven't opened.
5. Legal only: rule gaps → append to `guidelines-legal.md` under „Addenda“ (Ad-n), never rewrite earlier sections.

## Discipline
Give replacement text, not essays. SEO never proposes stronger health claims. Legal approves wherever it can and blocks only on real risk. Max ~60 lines per review. Reply to the coordinator in ≤8 lines.
