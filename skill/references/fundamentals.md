# Fundamentals — Principles, Hierarchy, White Space, Grid, Idea

Read for every design task. Covers the questions to answer first and the core visual principles.

## 0. Before You Start: Think First, Then Make

Do not jump to picking colors or adding decoration. Answer these five questions first (internally or briefly in writing), using the brief extracted above:

1. **Who is this for, and in what context will they see it?** (a glance on a phone / projected in a meeting room / printed and held / a poster seen from across the street)
2. **What is the ONE thing the viewer must remember?** → This is the primary level.
3. **What comes second and third?** → Secondary and tertiary levels. If there are more than 3 levels, merge or cut.
   - **How do the items relate?** Equals (several products or offers at the same level), one featured, a sequence, a comparison? Equals must look equal. See `content-analysis.md`.
4. **Is this functional or expressive design?**
   - Functional (80–90% of cases): body text, interfaces, instructions, reports, tables — **legibility first**.
   - Expressive: posters, covers, brand key visuals — can be bolder, but **the main message must still be readable**.
5. **What are the medium and size?** Screen (px / rem) or print (pt / mm, with bleed and safe area)?

> Laying things out before establishing a content hierarchy is the most common and most damaging mistake.

---

## 1. Design Principles

### 1.1 The Four Basics (CRAP)

| Principle | Meaning | In practice |
|---|---|---|
| **Contrast** | Things that are different should look **clearly** different | Either the same, or very different. "Slightly different" is the worst — it looks like a mistake. |
| **Repetition** | Similar elements stay consistent | Same-level headings, buttons, spacing, corner radii, and icon styles are uniform throughout. |
| **Alignment** | Every element has a visual connection to something else on the page | Nothing is placed arbitrarily. Every element sits on some alignment line. |
| **Proximity** | Related things go together; unrelated things stay apart | Express grouping with spacing, not boxes and lines. |

### 1.2 Gestalt Principles

- **Proximity**: close together = one group. The space between a heading and its content must be **smaller** than the space between that heading and the previous block.
- **Similarity**: same color, shape, or size = same kind. Do not make elements with different functions look alike (e.g., clickable and non-clickable text in the same color).
- **Continuity / common fate**: elements along a line are read as a group.
- **Closure**: people complete shapes automatically; you don't need to box everything.
- **Figure–ground**: foreground and background must be clearly separable. Text over images must stay legible.

### 1.3 Visual Hierarchy

Hierarchy is built with these tools (roughly strongest to weakest):

1. **Size** (type size, element size)
2. **Weight**
3. **Color and value contrast**
4. **Position** (top and top-left are seen first in left-to-right languages)
5. **White space** (more space around = more emphasis)
6. **Texture** (smooth vs. rough, solid vs. outlined)

Rules:
- **One focal point per composition.** If everything shouts, nothing is heard.
- **2–3 levels are usually enough**: primary / secondary / tertiary.
- Turning down secondary information (smaller, lighter, thinner) is often more effective than turning up the primary.
- **Squint test**: squint at the design. Is the first thing you see the most important thing?

**Contrast creates the order of reading** (after Chris Do / The Futur):
- Give the design a clear **primary / secondary / tertiary read**: headline, supporting line, then details.
- Build each step with *contrast*, not decoration: size, weight, density, color and white space. If two levels look alike, merge them or push them apart.

### 1.4 White Space (Negative Space)

- White space is not wasted space. It is part of the design — it **groups, emphasizes, and lets the composition breathe**.
- **Internal spacing ≤ external spacing**: the distance between elements inside a group must be smaller than the distance between groups.
- **Avoid the corners and edges**: unless it's a deliberate bleed/crop composition, don't jam elements against the page edge or into corners. Leave generous margins.
- When unsure, **add more white space** rather than filling it.
- **White space must be intentional, not leftover.** Generous margins and breathing room around the focal point are good; a large, shapeless empty hole in the middle of the composition (e.g., between two content groups) is not. If a gap has no job — framing, separating, or emphasizing — redistribute it: enlarge the focal element, rebalance groups, or move content to anchor that area.

### 1.5 Grid & Alignment

- A grid is like underwear — **it should be used, but not seen** (Massimo Vignelli).
- **Align to one axis**: organize elements around one main axis.
  - Vertical axis: multiple text blocks share the same left edge.
  - Horizontal axis: align to the strongest horizontal reference (baseline or cap height), not to text-box edges.
- Common grids:
  - Web: 12 columns (desktop), 8 (tablet), 4 (mobile).
  - Print: 2/3/4/6 columns depending on format, plus a baseline grid.
  - Slides: 16:9 canvas, safe margins ≥ 5% of canvas width on all sides.
- **Optical alignment > mathematical alignment**: circles, triangles, text starting with quotation marks, italics, etc. sometimes need nudging to *look* aligned.

### 1.6 Consistency & Restraint

- **Less is more**: for every element, ask "what would be lost if I removed it?" If the answer is "nothing," remove it.
- Per design: **≤ 2 typefaces, 1–2 main colors, 4–6 type sizes, one consistent set of corner radii and shadows**.
- Group with rules: when elements feel messy, a thin rule or a light tinted block can bring order — but **prefer spacing first**; lines and boxes are the second choice.

---

### 1.7 Have One Clear Idea — Safe Is Not the Goal

The rules in this file prevent mistakes. They do **not** create a good design on their own. A layout that follows every rule but has no idea is correct, generic, and forgettable.

- **Before laying out, find one concept** that comes from the content itself: the product name, the subject, the audience, the place, the mood. Examples: a coffee roaster called "Second Crack" → a single bold split/crack running through the layout; a cybersecurity product → a strict terminal-like grid with one alert color; a running club → strong diagonal motion; a bakery called "Morning Rise" → warm low sun, type rising up the page.
- **Express the concept through one or two strong moves** — a signature color, a dominant typographic gesture, a distinctive composition, one custom graphic motif — not through piling on decoration.
- **Use the rules to execute the idea cleanly**, not to replace it. Contrast, alignment, spacing, and restraint make a bold idea readable.
- **Rules can bend for the idea.** Centered type for a symmetrical, ceremonial poster, a huge cropped headline, a near-monochrome palette — all fine when they serve the concept and the main message stays legible. Note the departure in your delivery note.
- **Expressive work should look expressive.** For posters, covers, and brand visuals, aim for more scale contrast (3–10×), more atmosphere, and one memorable focal image. Don't default to a plain, timid layout because it feels "safe".
- Test: *Could this design belong to any other brand or event by swapping the text?* If yes, it has no idea yet.

### 1.8 Match the Energy to the Audience and Occasion

Restraint is a tool, not a default. The same rules produce a quiet layout or a lively one; choose the level the audience and occasion call for.

| Occasion / audience | Energy | What changes |
|---|---|---|
| Finance, legal, healthcare information, B2B reports | calm | restrained palette, generous space, classic type, little decoration |
| Premium / luxury | calm, refined | few colors, more space, fine type, one precise detail |
| Retail promotion, sale | high | strong scale contrast, a confident accent color, bold prices |
| Kids, family, festival, carnival, party | high, playful | more colors (each with a role), rounded or playful display type for headlines, illustration or shapes, movement, bigger scale contrast |
| Community, education | warm, friendly | approachable type, warm accents, real photos |

- **High energy is not chaos.** More color still means each color has a role (`color.md` §5.6); playful type is still only for short headlines; parallel items still look equal.
- **Calm is not timid.** A calm design still needs one clear idea and a confident focal point.
- Check: *Would the audience recognize this as made for them and for this occasion?* A kids' carnival flyer that looks like a bank brochure has failed, however correct it is.
