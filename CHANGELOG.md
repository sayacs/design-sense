# Changelog

## Unreleased
- New `references/design-systems.md`: working inside a user's design system or template library. Priority (platform and legal rules → brief → system → this skill → taste; stricter readability floor wins), what the system decides and which skill steps it replaces (no thumbnails or per-image idea; composition rules only for new templates), what to do when content doesn't fit, what the skill still adds (fact discrepancies listed, never silently corrected; missing assets make a preview; real-length copy; export and inspect; deliverables list), reporting the system's gaps. Linked from `SKILL.md` §1 (priority now starts with platform and legal rules), §4 and the checklist; `media/ecommerce.md` defers to a user-supplied platform spec; `tools/figma.md` gains "Working from the user's templates". Synced into `prompt/FULL.md` (priority list, 6.6, new Section 11).
- From an independent review of the 100-brief test (an external model scored all 223 images; design average 82/100, weakest: creative specificity 6.9/10; text problems in 47.5% of images):
  - `content-analysis.md` §1: list every input with its status; check facts against each other, the calendar and arithmetic (weekdays, totals, units, derived figures with the formula and rounding), including self-written sample content; stop at brief/content conflicts; mark unverifiable values *pending verification*. (Caught in the review: two wrong weekdays, a payback rounded down, a label that drifted from the brief's product.)
  - `content-analysis.md` §2: causal and quantity relationships; choose the form from the relationship (path, common baseline, relation diagram; equal columns only for equals); three thumbnails for creative-led work.
  - New `references/deliverables.md`: deliverables list (expected vs. produced, ready / preview / missing, open items) and what counts as proof per kind of work (print, packaging, social, slides and screens, documents and ATS résumés, email and product pages, languages).
  - `SKILL.md`: fact check in §1; workflow steps 1, 2 and 6; new MUST rules (facts recalculated, must-read secondary info readable at real size), new NEVER rules (equal columns by default, contact sheet counted as files), checklist and delivery-note items. Weight rule judged by eye across families (`typography.md` §2.1).
  - `anti-patterns.md`: new "Facts & deliverables" group; two analysis items.
  - `scripts/audit.js`: `--safe` and `--keepout` reserved zones; contrast sampled from what is actually painted behind the text (text over images or gradients listed for a manual check); fonts that did not load; failed file loads; exit codes (0 / 1 hard faults / 2 could not run). New `scripts/selftest.js` and `scripts/fixtures/` (9 planted faults, all caught).
  - `tools/html-pdf.md`: one file per deliverable; text PDFs checked by extracting the text.
  - Synced into `prompt/FULL.md` (new Section 10: Deliverables).
- `scripts/audit.js`: dates written with a weekday are checked against the calendar (hard fault); new fixture `wrong-weekday.html`. (The review noted the fact-check rule already existed but was not followed; this makes the check mechanical.)
- From the review's per-image data (missing assets were the top main problem in 62 of 223 images; data and action problems next): `content-analysis.md` §1 "when a key asset is missing"; `media/slides.md` "Figures and claims" (unit, period and source with the number, honest scales, target vs. result, visible sample labels); `SKILL.md` MUST rules on keeping qualifiers next to what they qualify and on missing assets; three anti-patterns. Synced into `prompt/FULL.md` (Sections 0 and 6.7).
- From a test of 100 real client briefs (first drafts: dead space 37 faults, collisions 21, overflow and bad line breaks 22, out of about 106):
  - `layout-spacing.md` §6.2e: fill the canvas and measure before committing (size from the canvas, full pages end near the bottom margin, where spare space goes, pin the ends, re-lay out per ratio, every fix is a new draft); §6.2f: decoration below the text, no text straddling a shape, re-check positions after shared style changes, the idea must be visible.
  - `typography.md` §2.5b: line breaks in short text (break by sense, short facts never wrap, no one-word last lines, no hyphenated names).
  - `anti-patterns.md`: new "Execution" group listing these faults first.
  - `SKILL.md`: workflow steps 6, 9 and 10 (look for the frequent faults first; re-render after every fix), three new MUST rules, one new NEVER rule, three checklist items.
  - `scripts/audit.js`: `--canvas=<selector>` for one artboard; new checks for text outside the canvas or near its edge, clipped text, text over text, shapes or images covering text, outlines and SVG lines crossing text, text half on a shape, and canvas fill (empty top/bottom space, largest empty band); a `warnings` summary; `data-audit-ignore` and `data-media` attributes.
  - `tools/html-pdf.md`: fixed pages as a flex stack, a decoration layer that shared rules can't override, `nowrap` for short facts; new audit options and limits.
  - All of the above synced into `prompt/FULL.md`.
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
