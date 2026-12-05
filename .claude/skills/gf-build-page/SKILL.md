---
name: gf-build-page
description: Implement one finished copy deck as a static page on gloriafitness.at (mobile first, existing design system, schema, QA, screenshots, Lighthouse). Use when building or updating any page in gloriafitness/public/.
---

# Gloria Fitness: build one page (compact)

## Read (only these)
1. `planning/seo-geo/dev-handover.md` (commands, templates, partials, components, image fallbacks, schema locations, gotchas). It is the source of truth for how.
2. `planning/seo-geo/copy/<file>.md`: the FINAL copy, the source of truth for all text, meta, FAQ, alt texts and links. Use it verbatim.
3. `planning/seo-geo/specs/<slug>.md`: section order and layout.
4. `planning/seo-geo/guidelines-seo-geo.md` §3: **only** the schema subsection for this page type (+ §3.2 global nodes if the handover doesn't already cover them).
Look at `gloriafitness/scripts/styleguide.html` for components. Don't read the other guidelines.

## Rules
- **Change only what the deck and spec require.** No global style changes (fonts, spacing, colors) and don't remove existing elements unless the spec says so. If something seems needed, report it instead of doing it.
- Existing tokens and components only. No frameworks, dependencies or third-party scripts. No web fonts.
- Mobile first. The new page goes through `node scripts/new-page.mjs` (see the handover); shared header/footer via partials.
- JSON-LD FAQ text = visible text, word for word. Canonical/og:url on the apex `https://gloriafitness.at`.
- Open `[PLACEHOLDER]`/`[VERIFY]` items stay visibly marked (per the handover convention) and are listed in your reply.
- Don't delete caches or build output while a server is running. The preview server is `npx serve -l 56093 public` from `gloriafitness/` (port 5000 is taken by macOS). Start it only if it isn't running, and stop it when you're done if you started it.

## Done means (all of these, before you report)
1. `npm run build` and `npm run check` (from `gloriafitness/`): 0 errors apart from the expected placeholder failures.
2. Screenshots at 390 px and 1280 px, at the top and after scrolling (headless Chrome/Playwright). Check for clipping, centering, background colors, nested scrollbars, the sticky header and the Calendly section.
3. Lighthouse mobile ≥ 95 in all categories, LCP < 2.0 s, CLS < 0.05.
4. Nothing else in `public/` changed unintentionally (`git diff --stat`).
Don't commit. Reply in ≤8 lines: scores, visible placeholders, deviations from deck/spec, and the files changed.
