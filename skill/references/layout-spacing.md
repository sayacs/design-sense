# Layout & Spacing

Read when composing a layout, setting margins and gaps, aligning, or placing images and UI components.

## 4. Spacing System

- Use a **4pt / 8pt grid**: all spacing and sizes are multiples of 4 or 8.
  ```
  4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128
  ```
- **Spacing expresses relationships** (proximity):
  - Tightly related (label + input, title + subtitle): 4–8
  - Elements within a group: 12–16
  - Between groups: 24–48
  - Between sections: 64–128
- **Headings sit close to what follows and far from what precedes**: space above a heading ≈ 2× the space below it.
- **Don't make all spacing equal** — uniform spacing destroys hierarchy and grouping.
- Button padding: horizontal ≈ 2× vertical (e.g., `12px 24px`).
- Minimum touch target: **44×44pt (iOS) / 48×48dp (Android)**.
- Margins: mobile 16–24px; desktop content max-width ~1200–1440px; reading column max ~680–720px (~65 characters, or `max-width: 65ch`).

---

## 6. Layout

### 6.1 Composition

- **Reading paths**: left-to-right readers scan in a **Z pattern** (visual, few elements) or **F pattern** (text-heavy pages). Put the most important thing top-left or at the visual center.
- **Symmetry vs. asymmetry**: symmetry feels stable and formal; asymmetry feels modern and dynamic. Balance asymmetry with white space and visual weight.
- **Rule of thirds**: place key elements near third-line intersections rather than dead center or in corners.
- **Visual weight**: large, dark, saturated, and complex elements are "heavier." Distribute weight intentionally.
- Keep **one clear primary alignment line**; avoid every element aligning to a different place.

### 6.2 Choosing Alignment

- Default: **everything left-aligned**.
- Center: only for short headings, covers, single-focus posters, empty states. **Never mix left and center alignment in the same block.**
- Right: numbers and prices in table columns, or deliberate editorial layouts.
- Justified: only in wide columns with good hyphenation, mainly in print. Not on the web without `hyphens: auto`, and never in narrow columns.

### 6.2b Start With Blocks, Then Add Detail (after Chris Do / The Futur)

- At the sketch stage, treat elements as **abstract blocks** (color fields or outlines) and test where they sit and where the eye travels. A gentle "S"-shaped path through the layout is a good target.
- **Subtract first**: remove elements, then unify type size and weight. Add detail and decoration only after the structure works.

### 6.2c Optional Aid: a Fibonacci Grid

- Use the sequence 1, 1, 2, 3, 5, 8, 13, 21 to divide the canvas into proportional areas and guide lines. Place **one anchor element first**, then relate the other elements to it by these proportions.
- The grid is a tool, not a rule. Good layout comes from the relationships between elements; do not force elements onto a grid line if the result looks worse.

### 6.2d Equal Units With Unequal Content

Parallel items rarely have the same amount of content: one offer has two gifts, another has none; one product lists seven features, another five.

- **Give every unit the same sections in the same order** (e.g., image, name, price, extras, features) and **align each section across the units**, so prices sit on one line and feature lists start on one line. The reader compares across, not down.
- **A missing item leaves its slot empty or holds that unit's own note** (a condition, a remark). Never invent content to fill it, and never let the next section slide up.
- **Keep items inside a section stacked naturally**; align the section starts, not every single line. Stretching boxes to equal height leaves odd holes inside them.
- **Uneven remaining space goes to the bottom of the unit**, not between sections.
- Align the key figure itself (the price numerals) across units, even when one unit has an extra label such as "Now only" above it.

### 6.2e Fill the Canvas, and Measure Before You Commit

On a fixed canvas (post, poster, flyer, page, slide, label, card) the most common first-draft fault is not too much content but too little: type set too small, a top-heavy page, an empty band between groups. The next most common is the opposite: a headline or page sized by eye that runs past the edge. (In a test of 100 real client briefs, 37 of about 106 first-draft faults were dead space and 11 were overflow or text against the edge.)

- **Size from the canvas, not from habit.** Start with the primary element at a size that uses the space (a headline across most of the content width, a key number readable from the stated viewing distance), then size the rest from it.
- **Measure, then decide.** After rendering, read the real sizes (in HTML, `getBoundingClientRect()`; in design software, the object's bounds): does the longest headline line fit inside the margins, and does the content end where it should?
- **Full-page documents** (résumés, letters, menus, newsletters, text-heavy flyers): the content should end close to the bottom margin. Past the page = overflow: cut or tighten spacing first, shrink type last and never below the medium's minimum. Ending well short (roughly the last fifth of the page empty) = too sparse: enlarge type and spacing, or add the content the brief asked for. Never invent filler.
- **Large empty space is fine only on purpose.** Space with a shape and a job (it frames the focal point) is design; a gap that is just where the content ran out is dead space. Give it to the primary element (make it bigger) or close it up.
- **Where spare space goes:** to the primary element first, then between groups (never inside them), then the bottom margin. Spread evenly, it makes everything float.
- **Pin the ends.** Build fixed pages as a vertical stack with the footer pushed to the bottom (in CSS: a flex column, `margin-top: auto` on the footer), so leftover space lands in one chosen place instead of at the bottom by accident.
- **Re-lay out for every ratio.** A 1:1 layout stretched into 9:16 leaves a hole; move and resize the blocks for each format.
- **Every fix is a new draft.** Changing one size, line or block moves everything after it. Re-render and re-check the whole canvas after each fix, not just the spot you changed: enlarging a headline to fill space is the most common way to create a new overflow.

### 6.2f Decoration Below, Idea Visible

- **Decoration never crosses text.** Shapes, rules, rings, arcs, big background numerals and illustrations sit on a layer below the content (in CSS: the decoration at a lower `z-index`, the content `position: relative` above it) and are placed so no part of them runs through a word. Outline-only shapes and SVG lines are the usual offenders, and are easy for automated checks to miss: look at the render.
- **Text never straddles the edge of a shape.** A word half on a colored shape and half off it loses contrast on one side. Keep the text fully on or fully off.
- **Re-check positions after any shared style change.** A general rule (e.g., "every child is `position: relative`") can silently override a decoration's absolute position and drop it into the text flow.
- **The idea must be visible in the result.** If the plan says "a lit window under the title" or "a heartbeat line through the numbers", confirm in the render that it is there, uncovered, and large enough to read at real size. A planned idea that ends up hidden counts as no idea.

### 6.3 Images & Graphics

- Preserve aspect ratio; **never stretch or squash images**. Crop (`object-fit: cover`) instead.
- Images in a set share the same aspect ratio, corner radius, and treatment.
- **Product photos on a white background** placed on a tinted panel show a white box. Use a cut-out with transparency, keep the panel white, or blend the white away (see `tools/html-pdf.md`). Check the edges at real size.
- Icons: see `icons.md` — one library, one style per design.
- Keep illustration and photo styles consistent; don't mix multiple styles.

### 6.4 Components & UI Details

- Corner radii: one global set (e.g., 4 / 8 / 16). Nested radii: **outer radius = inner radius + padding**.
- Shadows: light, soft, consistent direction (one light source). Use sparingly; avoid heavy stacked shadows.
- Border **or** shadow — usually not both.
- Avoid cards inside cards inside cards.
- Button hierarchy: **one primary button per view** (solid accent); others are secondary (outline / tinted) or text buttons.
- Forms: labels above inputs, left-aligned; never use placeholder text as the only label.
- Tables: numbers right-aligned, text left-aligned; minimize vertical lines; use zebra stripes or thin horizontal rules; clear contrast between header and body.
