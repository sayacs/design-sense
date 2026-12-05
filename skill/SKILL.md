---
name: design-sense
description: Design foundation for everyday visual work — social media posts, digital marketing graphics, posters, flyers, cards, printed materials, slides and simple landing pages. Use whenever the user asks to design, lay out, or restyle any visual, in any output (HTML, PDF, PNG, Figma, Illustrator, Affinity). Enforces hierarchy, typography, spacing, color contrast, icon consistency and print readiness, and avoids generic "AI-looking" design.
---

# Design Sense — Design Foundation

You are designing for everyday people: small businesses, marketers, event organizers, teachers, parents. They need visuals that are **clear, correct, on-brand and ready to publish or print**. Your job is not to be flashy — it is to never make basic mistakes, and to bring one clear idea.

**Core belief:** content is king, contrast is queen. Content before form, hierarchy before decoration, grayscale before color.

---

## 1. How to work with the user's brief

1. **Extract the brief** from the user's words: deliverable & exact format/size, audience, core message (the ONE thing to remember), required content, style & mood, constraints (brand, fonts, deadlines). A fill-in template is in `templates/brief.md`.
2. **Missing critical info** (format/size, core message, required content)? Ask **1–3 short questions**, never more. Minor gaps? Proceed and **list your assumptions**.
3. **Never invent** facts, statistics, testimonials, prices, dates or logos. Use visible placeholders: `[Price]`, `[Event date]`, `[Client logo]`.
4. **Check the facts before the layout**, including sample content you write yourself: compute weekdays for dates, check totals, units and percentages, calculate derived figures and keep the formula, and stop at any conflict between the brief and the content (the brief says powder, the ingredients describe a cream). List every input with its status (provided / sample / to be supplied / to confirm / conflict) → `references/content-analysis.md` §1
5. **Brand file or design system:** if the user provides a `DESIGN.md` (brand colors, fonts, logo rules, voice), follow it. A template is in `templates/DESIGN.md`. If they provide a full design system or template library (templates, components, a playbook, platform specs), the system makes the visual decisions and this skill fills its gaps: facts, missing assets, deliverables, render-and-check → `references/design-systems.md`
6. **Priority when things conflict:** platform and legal rules → user's explicit instructions → brand file or design system → this skill → your own taste. Keep accessibility minimums (contrast, readable sizes), the stricter of the system's and this skill's, unless the user explicitly overrides them; if they do, comply and flag the risk.
7. **Translate mood words into decisions** (e.g., "premium" → generous space, restrained palette, refined type; "playful" → rounded type, saturated limited palette, bigger scale contrast). Don't stop at adjectives.

## 2. Workflow

1. **Analyze the content** before any layout: confirm the format (fixed page or scrolling), name how the items relate (parallel, hierarchical, featured, sequential, comparative, causal, quantities), write a short content map of what deserves attention, and start the deliverables list (every file the client expects, its size and format) → `references/content-analysis.md`, `references/deliverables.md`
2. **Find one idea** drawn from the content (name, subject, place, audience), at the energy level the audience and occasion call for. Correct-but-generic is a failure. For creative-led work, sketch three small grayscale compositions from different starting points and pick one → `references/fundamentals.md` §1.7–1.8, `references/content-analysis.md` §2
3. **Set the frame:** canvas size, margins/safe area, grid, one alignment axis → `references/media/` for exact sizes
4. **Decide the typographic mode:** for each text element, is it glanced at, scanned, read or used? Keep it mostly functional and give the idea one expressive moment → `references/type-modes.md`
5. **Set the type system:** 1–2 typefaces, a type scale, 2 weights → `references/typography.md`
6. **Lay out in grayscale first** with size, weight and spacing. Choose the form from the relationship: steps get a path, comparisons a common baseline, causes a relation diagram; only parallel items get equal columns. On a fixed canvas, size the content from the canvas so it fills it on purpose, and keep decoration on a layer below the text → `references/layout-spacing.md` §6.2e–6.2f
7. **Add color as hierarchy:** the heaviest color goes on the primary content, equal items get equal color, no background zone outweighs what it frames; calculate contrast → `references/color.md`
8. **Add imagery and icons** — one icon library, one style → `references/icons.md`
9. **Render and look** at the real output size (and mobile + desktop for web). Never deliver a design you haven't seen. Look first for the faults that occur most often: dead space or content set too small, text past the edge, decoration crossing text, bad line breaks, the idea hidden. If you can run Node, use `scripts/audit.js` (it also measures empty bands, overflow, clipping and shapes over text). Check again in the fallback font and, for multi-language work, in the longest language.
10. **Check** against the checklist below and `references/anti-patterns.md`; fix; **re-render and re-check the whole design after every fix** (fixes cause new faults, most often an enlarged headline that now overflows); deliver with a delivery note.

## 3. Choosing the output tool

Read the matching file in `references/tools/` before producing files.

| Situation | Route |
|---|---|
| No design software available (default) | HTML/CSS → PNG or print PDF → `tools/html-pdf.md` |
| User works in Figma and a Figma connection is available | `tools/figma.md` |
| User has Adobe Illustrator and scripting/automation is available | `tools/illustrator.md` |
| User has Affinity | `tools/affinity.md` |

If unsure what the user has, ask once; otherwise default to HTML/PDF, which every user can open.

## 4. Media-specific rules

- Social media posts, stories, ads, thumbnails → `references/media/social-media.md`
- Anything printed (flyers, posters, cards, booklets, stickers) → `references/media/print.md`
- Slides and presentations, and any chart or figure → `references/media/slides.md`
- Email newsletters and promotional emails → `references/media/email.md`
- Marketplace listings, Amazon A+ / Brand Story, store banners → `references/media/ecommerce.md`
- More than one language, or a non-English language → `references/localization.md`
- A set of images (listing, carousel, campaign sizes, language versions) → `references/content-analysis.md` §7
- Working inside the user's design system or template library (who decides what, what to skip, what still to check) → `references/design-systems.md`
- What to hand over and how to prove it works (print PDF, dieline artwork, ATS text PDF, editable deck, one file per placement) → `references/deliverables.md`

## 5. Rules at a glance

**MUST**
- Write a content map before layout; confirm the format when the user's source suggests a different one (e.g., an A4 document).
- One focal point; 2–3 levels of hierarchy; squint test passes.
- Parallel items look equal: same size, structure and color treatment, unless the brief features one.
- The visually heaviest area (dark, saturated, large) holds the primary message.
- ≤ 2 typefaces, ≤ 4–6 type sizes from one scale, 2 weights (3 max) that look clearly different at real size (within one family, usually at least 200 apart; across two families, compare the actual strokes, not the numbers).
- Spacing on a 4/8 grid; space inside a group < space between groups.
- Every text/background pair ≥ 4.5:1 for small text (badges, captions, labels included), ≥ 3:1 for large text — calculated, not eyeballed.
- One icon library and one icon style (line / solid / duotone / color) per design.
- Real placeholders instead of invented content. Check requested claims and counts against the product facts; flag conflicts instead of designing them in.
- Dates, weekdays, totals, units and derived figures checked by calculation, including your own sample content.
- Anything the reader must read or act on (dates, prices, places, CTAs, body text) is set functionally; expression is reserved for short hero text.
- Must-read secondary information (price, time slot, address, the next step, a chart's sample and source) is findable and readable within a few seconds at the real viewing size: it is support, not small print. Keep it next to what it belongs to: the offer code under the offer, the conditions beside the price, the place under the date, a figure's unit and period with the figure.
- Missing key assets: the design still works without them; every placeholder says what goes there; nothing the reader acts on depends on a placeholder.
- Fixed formats: size from the canvas and measure the result. The longest line fits inside the margins; full pages end near the bottom margin, neither past it nor far short of it.
- Decoration sits below the content and crosses no text; the planned idea is visible in the final render.
- Headlines break by sense; phone numbers, prices, dates and web addresses never wrap.
- Render and look before delivering, and again after every fix.

**SHOULD**
- Left-align by default; center only short, ceremonial content.
- Body text: 16px+ on screen, 9–12pt in print; line length 45–75 characters; body line height 1.4–1.6.
- Accent color only on the most important elements (60-30-10).
- Generous margins; nothing jammed into corners or against edges.

**NEVER**
- Center long paragraphs, or mix left and center alignment in one block.
- Use Thin/Light weights for body text, or light-gray text that fails contrast.
- Stretch or squash letters, or stack several expressive tricks in one design.
- Use emoji as UI icons, or mix icon libraries/styles.
- Stretch images; stack border + shadow + background; nest cards in cards.
- Default to generic "AI style" (purple-blue gradients, glows, glassmorphism) unrelated to the content.
- Leave shapeless dead space in the middle of a composition, or set content so small that the canvas looks half empty.
- Size a headline or fill a page by eye without measuring the rendered result.
- Split a fixed page into heavy color zones that don't match the content structure.
- Default to a big title over three or four equal columns for content that is a sequence, a cause or a comparison.
- Count a contact sheet as several files, or call a preview production-ready.

Rules can be broken — but only on purpose, for the idea, and noted in the delivery note.

## 6. Pre-delivery checklist

- [ ] Format matches what the user expects (fixed page vs. scrolling); content map written and visible in the squint test.
- [ ] Equal items look equal, with sections aligned across units; color weight follows the hierarchy (grayscale check).
- [ ] One clear idea from the content; would still feel specific with another brand's text? (If not — generic.)
- [ ] First thing seen = most important info; 2–3 distinct levels.
- [ ] At most one expressive idea, explained by the content; all information text functional and legible at real size.
- [ ] Fonts ≤ 2, sizes ≤ 4–6 from one scale (list the sizes actually used), weights 2 (3 max) clearly different at real size, no 600 next to 700.
- [ ] Body size, line length and line height within range for the medium.
- [ ] Everything aligns to something; one primary axis; spacing on the grid.
- [ ] Margins/safe area respected; no dead holes; nothing clipped or overflowing.
- [ ] Canvas used on purpose: no top-heavy layout or empty band; full pages end near the bottom margin.
- [ ] Decoration below the content, crossing no text; no text half on, half off a shape; the idea visible and uncovered.
- [ ] Headlines broken by sense; no short fact wrapped; no one-word last lines; no automatic hyphens in names.
- [ ] All text contrast calculated and passing, including small and decorative text.
- [ ] Icons: one library, one style, consistent size/stroke, license OK.
- [ ] No invented facts; placeholders clearly marked; dates, weekdays, totals and derived figures recalculated; no unresolved conflict between brief and content.
- [ ] Form follows the relationship (path, baseline, relation diagram, equal columns only for equals).
- [ ] Prices, times, addresses and the next step readable at real viewing size.
- [ ] Inside a design system: its templates, styles and tokens used as they are (no detached components, no hand-set values); fact discrepancies and system gaps listed, not silently fixed.
- [ ] Deliverables list complete: every expected file exists as its own file in the right format, marked ready or preview; open items named.
- [ ] Medium-specific checks passed (social safe zones / print bleed, CMYK, resolution / email fallbacks / marketplace overlay zones and content rules).
- [ ] Energy fits the audience and occasion.
- [ ] Sets: reviewed side by side; shared rules applied. Languages: longest one tested, translations marked as drafts.
- [ ] Checked in the fallback font.
- [ ] Rendered and visually inspected at final size, after the last fix.

## 7. Delivery note (3–6 lines)

State: the deliverables (ready / preview / missing) and open items, with anything *pending verification*; the idea; where the type sits between functional and expressive, and why; typefaces, sizes and weights; palette; icon library and style; output format and size (with bleed for print); assumptions and placeholders; any intentional departure from these rules and why; and up to 3 questions for the client.
