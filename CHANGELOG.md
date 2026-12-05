# Changelog

## Unreleased
- `tools/html-pdf.md`: how to run `audit.js` when Playwright is not installed globally (`NODE_PATH`).
- `layout-spacing.md` §6.2d: equal units with unequal content (same sections, aligned across units, empty slots stay empty); §6.3: white-background product photos on tinted panels.
- `typography.md` §3.3: choose and name the type scale before layout; list every size before delivery.
- `tools/html-pdf.md`: layout techniques (CSS subgrid for aligned units, multiply blend, scale as variables). Synced into `prompt/FULL.md`. (From redoing the promotion test as a fixed A4 page.)
- Consistency pass: `prompt/FULL.md` workflow and checklist brought in line with `SKILL.md` (content analysis, typographic mode, color as hierarchy, fallback font); `anti-patterns.md` gains an "Analysis & structure" group.
- New media guides: `media/email.md` (newsletters: width, fallback fonts, images-off, dark mode, legal footer) and `media/ecommerce.md` (marketplace modules and overlay zones, main-image rules, A+ content restrictions, listing consistency, competitor references).
- New `localization.md`: text expansion, non-breaking spaces, per-language typographic conventions, glyph coverage, text in images, translation review.
- `content-analysis.md`: check requirements against product facts; how to use reference/competitor images; designing a set (§7).
- `fundamentals.md` §1.8: match the energy to the audience and occasion.
- `tools/html-pdf.md`: check the fallback font; headless-Chrome rendering without Playwright; rendering sets and languages from one template.
- `SKILL.md`, `prompt/FULL.md`, `README.md` updated accordingly. (From two tests: a promotion newsletter and an Amazon Brand Story image set.)
- New `skill/references/content-analysis.md`: read the user's source for format and structure, name item relationships (parallel, hierarchical, featured, sequential, comparative, umbrella), attention budget, fixed vs. scrolling formats, content map.
- `color.md` rewritten around color as hierarchy: visual weight, value first, area and proportion, color fields as grouping, distribution and rhythm, relativity, palette roles and harmonies, color checklist. Contrast rules kept.
- `SKILL.md`, `fundamentals.md`, `templates/brief.md`, `prompt/FULL.md`: content-analysis step, new MUST/NEVER rules and checklist items. (From a newsletter test where a dark header band outweighed three equal offers.)
- New `skill/references/type-modes.md`: functional vs. expressive typography — the spectrum, how text is met (glance/scan/read/use), deciding how expressive to be, the two-layer pattern, an expressive toolbox with guard rails, functional quality, medium guide, failure modes, checklist and a short history.
- `SKILL.md`: new workflow step "decide the typographic mode", new MUST/NEVER rules, checklist item and delivery-note line.
- Added functional vs. expressive type, contrast-driven reading order, block-first workflow and Fibonacci grid notes (after Chris Do / The Futur); synced into `prompt/FULL.md`.
- `NOTICE.md`: credits with verified YouTube links and typographic theory sources.

## 0.1.0 — draft (unreleased)
- Split the single-file foundation into an Agent Skill: `SKILL.md` + references (fundamentals, typography, color, layout & spacing, icons, anti-patterns), media guides (social media, print, slides), tool routes (HTML/PDF, Figma, Illustrator, Affinity).
- Brand template in Google DESIGN.md format with Logo Usage and Print extensions.
- Design brief template.
- `scripts/audit.js`: screenshot + checks for font sizes, families, weights, minimum size, contrast, overflow.
- Examples: A/B/C/D tests (jazz poster, Margin landing page).
