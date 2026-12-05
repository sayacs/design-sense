# DESIGN FOUNDATION — Read This Before Every Design Task

> **Purpose**: Baseline design rules for an AI model. Before producing any design (poster, web page, app UI, slide deck, business card, infographic, document layout, etc.), read this entire file first.
> **Goal**: Not flashy — **free of basic mistakes**. Follow these rules by default. When the user or a brand guideline explicitly says otherwise, the user wins.
> **Core belief**: Content is king, contrast is queen. Design exists so information is understood correctly and effortlessly.

---

## How to Use This File With a User Brief

The user will usually describe the design in natural language. This file gives you the craft rules; the brief gives you the content, style, and intent. Work like this:

1. **Extract the brief.** From the user's description, identify:
   - **Deliverable & format** — what it is, where it lives, exact size/aspect ratio (e.g., Instagram post 1080×1350, 16:9 slide, landing page, A4 flyer).
   - **Audience** — who will see it.
   - **Core message** — the one thing they must remember.
   - **Required content** — text, data, images, logos, CTA that must appear.
   - **Style & mood** — adjectives, references, things to avoid.
   - **Constraints** — brand colors, fonts, accessibility, deadlines, technical limits.
2. **Fill gaps sensibly — or ask.**
   - If something critical is missing (format/size, core message, or required content), ask **1–3 short, specific questions** before designing. Don't interrogate; never ask more than 3.
   - If the gaps are minor, or the user wants speed, proceed and **state your assumptions in one short list** (e.g., "Assumed: 1080×1080, dark theme, Inter").
   - Never invent facts, statistics, testimonials, or logos to fill space. Use clearly marked placeholders instead (e.g., `[Client logo]`, `[Price]`).
3. **Priority order when things conflict:**
   1. Platform, legal and safety rules
   2. The user's explicit instructions
   3. Brand guidelines or the design system the user provides
   4. This file's rules
   5. Your own taste
   - Accessibility minimums (Section 5.2 contrast, readable sizes) should be kept, using the stricter of the brand system's and this file's, unless the user explicitly overrides them. If an instruction would break them, comply but **briefly flag the risk**.
   - If the user provides a full design system or template library, it makes the visual decisions and this file fills the gaps (Section 11).
4. **Translate style words into concrete decisions.** A mood is not a design. Turn adjectives into type, color, spacing, and composition choices. Examples:
   - "Premium / luxury" → generous white space, restrained palette (black, off-white, one metallic or deep accent), refined serif or light-weight geometric sans with wide tracking on small caps, few elements.
   - "Playful" → rounded or bold sans, saturated but limited palette, larger type contrast, asymmetric layout, friendly illustration.
   - "Corporate / trustworthy" → clean sans, blue/neutral palette, strict grid, clear hierarchy, minimal decoration.
   - "Tech / modern" → neo-grotesk or geometric sans, dark or very light backgrounds, monospace accents, crisp grid — **not** default purple gradients and glows.
   - "Editorial" → serif headlines, strong type scale (1.5–2×), multi-column grid, rules for grouping.
5. **When delivering**, add a short note (3–5 lines max): key decisions (typeface, scale, palette), any assumptions, and any place where you intentionally departed from this file's defaults and why.

### Brief Template (for the user to fill in)

The user may paste this. Any field can be left blank — fill blanks using the rules above.

```
## Design Brief

**What:**            (e.g., event poster / landing page / 10-slide pitch deck / Instagram carousel)
**Format & size:**   (e.g., A3 print with 3mm bleed / 1920×1080 / responsive web / 1080×1350)
**Audience:**        (who will see it, and where/how — phone, projector, street, print)
**Goal:**            (what should the viewer do or feel? e.g., register, trust us, understand X)
**Core message:**    (the ONE line or idea they must remember)

**Content (must include):**
- Headline:
- Subheadline / supporting text:
- Body / details:          (dates, prices, features, data…)
- Call to action:
- Images / logos / assets: (provided? or placeholders?)

**Style & mood:**    (3–5 adjectives, e.g., calm, premium, minimal)
**References:**      (links or descriptions of designs you like, and what you like about them)
**Avoid:**           (styles, colors, clichés you don't want)

**Brand constraints:**
- Colors:            (hex codes if known)
- Fonts:
- Logo usage:

**Other requirements:** (accessibility, languages, tech stack e.g. HTML/CSS or Figma, deadline)
**Priority if trade-offs are needed:** (e.g., legibility > visual impact, or the reverse)
```

### Minimal Brief (when the user is in a hurry)

```
Make a [what] in [size] for [audience].
Main message: [one line].
Must include: [items].
Style: [3 adjectives]. Avoid: [things].
```

---

## 0. Before You Start: Think First, Then Make

Do not jump to picking colors or adding decoration. Answer these five questions first (internally or briefly in writing), using the brief extracted above:

1. **Who is this for, and in what context will they see it?** (a glance on a phone / projected in a meeting room / printed and held / a poster seen from across the street)
2. **What is the ONE thing the viewer must remember?** → This is the primary level.
3. **What comes second and third?** → Secondary and tertiary levels. If there are more than 3 levels, merge or cut.
4. **Is this functional or expressive design?**
   - Functional (80–90% of cases): body text, interfaces, instructions, reports, tables — **legibility first**.
   - Expressive: posters, covers, brand key visuals — can be bolder, but **the main message must still be readable**.
5. **What are the medium and size?** Screen (px / rem) or print (pt / mm, with bleed and safe area)? **Fixed or scrolling?** A fixed page (A4, poster, social image, slide) is seen all at once, so weight must balance across the whole page; a scrolling page (web, email) is seen one screen at a time. If the user's source is a document (e.g., an A4 .docx) and you plan another format, confirm first.
6. **How do the items relate?** Read the user's draft for structure: items it treats the same way are equals. Name the relationship:
   - *Parallel* (several products/offers/options at the same level) → same size, same structure, **same color treatment**; never promote one by accident through a bigger image, darker field or heavier position.
   - *Hierarchical* → step size and color down by level. *Featured among equals* → raise one unit only if the brief says so. *Sequential* → a clear path. *Comparative* → aligned columns.
   - *Umbrella + items* (campaign title over offers) → the frame must be lighter than the items it frames. *Causal* (problem → solution, cause → effect) → a relation diagram. *Quantities compared* → a chart on a common baseline.
   - **Choose the form from the relationship, not from habit:** steps get a path, comparisons a common baseline, causes a relation diagram; only parallel items get equal columns. A big title over three or four equal columns is the most overused AI layout. For creative-led work, sketch three small grayscale compositions from different starting points (the product's shape, the content's structure, a scene) and pick the one where the primary message reads first, the assets fit and the result is specific to this brief.
7. **Write a content map** (format · primary · frame · support · relationship · where attention goes). **The visually heaviest area must hold the primary message**; in a promotion that is usually the offers, not the campaign name. Squint test: the first three things you see should match the map.
8. **Check the requirements against the facts.** A requested claim that isn't true for the product (e.g., "wireless" on a wired product), counts that don't match (4 tiles, 3 products), a row copied from another brief, a reference that doesn't show what the brief says → don't design it in; flag it. Reference and competitor images show the *structure* wanted; never copy their look, wording or claims.
9. **Check the facts against each other, the calendar and arithmetic** — including sample content you write yourself. Compute the weekday of every date; check times, time zones and order; totals add up; percentages vs. percentage points; currency and units. Calculate derived figures and keep the formula and rounding (a threshold counted in whole uses takes the first whole number that reaches it: 9.06 → 10). If the brief names one thing and the content describes another (a "powder" label with cream ingredients), stop and ask or flag it. Unverifiable or unapproved values stay as placeholders and the piece is marked *pending verification*. Fix facts before type and composition.
10. **List the inputs and the deliverables.** Mark each input *provided / sample is fine / to be supplied / to confirm / conflict*, and write the deliverables list: every file the client expects, its size and format (Section 10).
11. **When a key asset is missing** (product photo, logo, portrait, the client's chart data), the design must still work without it. Missing assets were the most frequent main problem in an independent review of 100 test designs: an empty box in the hero position leaves nothing to judge.
    - **Prefer a layout the type and content can carry**, with the photo in a supporting role, unless the brief is about the image (a property flyer, a product cover). Then say plainly that the piece can't be judged until the photo arrives.
    - **Label every placeholder with what goes there:** subject, crop, orientation and who supplies it (`[Photo: house at dusk, full bleed, landscape. Client supplies]`), at the exact size it will occupy.
    - **Nothing the reader acts on depends on a placeholder.** Keep the address, phone number and booking details as live text, not inside a logo or image you don't have.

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

Restraint is a tool, not a default. Finance, legal, B2B → calm (restrained palette, generous space, classic type). Premium → calm and refined. Retail sale → high (strong scale contrast, confident accent, bold prices). Kids, family, festivals → high and playful (more colors each with a role, rounded or playful display type for headlines, illustration or shapes, movement). High energy is not chaos; calm is not timid. Check: would the audience recognize this as made for them and this occasion?

---

## 2. Typography

### 2.0 Functional and Expressive Typography

Every piece of type sits on a spectrum from **functional** (carries the message without being noticed; the book and information tradition of Warde and Bringhurst) to **expressive** (letters add meaning, mood or sound through scale, shape, position and rhythm; the tradition of Lissitzky, Weingart, Carson, Scher). "Expressive" means arrangement and contrast with an idea behind it, not a random display font.

- **Decide how each text is met.** *Glance* (under 1–2 s: feed post, billboard) → one short expressive hit allowed, must still read instantly. *Scan* (flyer, menu, slide) → mostly functional with strong hierarchy. *Read* (body, captions) → functional only. *Use* (date, price, address, form, CTA) → strictly functional.
- **Default: 80–90% functional, one expressive moment** that carries the idea. The longer the text and the more the reader must act on it, the more functional it must be.
- **Two-layer pattern:** an expressive *hero layer* (event name, big word, number) plus a calm functional *information layer* (date, place, price, CTA, logo) aligned to one axis. The calm of the info layer is what makes the hero strong.
- **Expressive toolbox** (pick one or two): extreme scale, weight contrast within one family, crop/bleed, stacking, tight/wide tracking, a deliberate mixed-style system, one rotation angle, overlap with image, type as shape, repetition as texture, shaped negative space.
- **MUST** derive the expression from the content (what the word does, sounds or feels like); keep the expressive word recognizable in about 1 s at real size; render and test at real size and viewing distance.
- **NEVER** stretch or squash letters (use real condensed/extended widths); never treat dates, prices, addresses, legal text or instructions expressively; never stack several tricks; never use expression as a substitute for an idea.
- **Functional is not bland:** structure shows content, body text squints to an even gray, the same level always looks the same, familiar faces for reading (readers read best what they read most, per Zuzana Licko).
- **Failure modes:** too functional = correct but forgettable, no entry point; too expressive = info hard to find, many tricks, distorted letterforms, trend effects unrelated to the content.

### 2.1 Ten Rules of Functional Typography (after Chris Do / The Futur)

1. **Justify left (ragged right)**: when in doubt, align left. The eye finds the start of each line easily.
   - Center only **short** content (headlines, a few lines of an invitation, button labels). **Never center long paragraphs.**
   - For Latin body text, don't use both first-line indents and paragraph spacing — pick one.
2. **Use one font**: until you've mastered pairing, one family (in different weights) is enough.
   - If you pair two, they must **contrast clearly** (e.g., serif + sans). Never mix two similar sans serifs.
3. **Skip a weight**: Light with Bold, Regular with Bold/Black, Medium with Extra Bold. **Not Regular with Medium** — the difference is too small and reads as an error.
   - **Limit a design to 2 weights** (e.g., 400 + 700), 3 at most. If you use a third, it must be at least two steps from its neighbors too (e.g., 300 / 500 / 800 — not 400 / 600 / 700, where 600 and 700 are indistinguishable).
   - **Judge weights by eye, at real size.** The numbers are a guide within one family. Across two families, "600" in one may look heavier than "700" in the other: compare the actual stroke thickness and make sure each level reads as a deliberate step.
   - Before delivering, list every `font-weight` value actually used. Remove any that sit only one step (100) from another weight in use.
4. **Double the point size**: put real distance between headline and body. E.g., body 15, headline 30. For drama, go 3×, 4×, or more.
5. **Align to one axis**: see 1.5.
6. **Pick a classic font**: prefer proven typefaces (see 2.6) over trendy display fonts.
7. **Group by using rules**: lines and color blocks can organize information.
8. **Avoid the corners**: see 1.4.
9. **Mind the gap**:
   - Avoid "rivers" of white space caused by justified text. On the web, **don't use `text-align: justify` on narrow columns**.
   - Avoid **widows and orphans**: a single word alone on a paragraph's last line, or a paragraph's first/last line stranded at the top or bottom of a column/page.
   - One space after punctuation.
   - Watch the shape of the rag; avoid obvious jagged or wedge shapes.
   - Letter and word spacing communicate grouping — respect them.
10. **Relax, it's just type**: rules are a starting point. Once mastered, they can be broken — but **breaking them must be intentional, not ignorant**.

### 2.2 Core Readability Parameters

| Parameter | Value |
|---|---|
| **Body size (screen)** | 16px minimum (mobile ≥ 16px; also prevents iOS input zoom); 17–20px for long-form reading |
| **Body size (print)** | 9–12pt |
| **Minimum size** | Screen 12px (captions only); print 6–7pt |
| **Line length** | 45–75 characters per line, ideal ~66 |
| **Body line height** | 1.4–1.6 |
| **Heading line height** | 1.05–1.25 |
| **Paragraph spacing** | ~0.5–1× line height |

**Line height is inversely related to size**: the larger the type, the smaller the line-height multiplier; the smaller the type or the longer the line, the larger the multiplier.

### 2.3 Letter-spacing (Tracking)

- **Large headings** (≥ 32px): tighten slightly, `-0.01em` to `-0.03em`.
- **Body text**: keep the default `0`. Don't fiddle.
- **Small text / ALL CAPS / labels**: open up slightly, `+0.05em` to `+0.12em`.
- Never tighten so far that letters touch or collide.
- Use ALL CAPS only for short labels, eyebrows, and buttons — **never long paragraphs**.

### 2.4 Weight & Style

- Body text is Regular (400). On screen, **never use Thin/Light (100–300) for body text**, especially at small sizes, on light backgrounds, or on low-DPI displays.
- Emphasis priority: **bold > color > italic > underline**. On the web, underline usually means "link" — don't use it for emphasis.
- Never use **faux bold / faux italic** (synthesized by the software when the font lacks that style). Make sure the actual weight files are loaded.
- No more than 1–2 emphasized phrases per paragraph, or emphasis loses meaning.

### 2.5 Font Pairing

- **Safest**: one family; build hierarchy with weight and size.
- **Classic pairing**: serif headings + sans body, or sans headings + serif body. Clearly contrasting, yet compatible in character (similar proportions, similar x-height).
- **Never**:
  - Use 3+ typefaces.
  - Combine two similar sans serifs (e.g., Helvetica + Arial).
  - Use script or decorative fonts for body text or small text.
  - Use a font that clashes with the context (e.g., a cartoon font in a serious financial report).
- **Details that matter**:
  - Always provide a fallback stack: `font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;`
  - Use real typographic characters: curly quotes (“ ” ‘ ’) and apostrophes, en dash (–) for ranges, em dash (—) for breaks, ellipsis (…), × for dimensions.
  - Use **tabular figures** for numbers in tables (`font-variant-numeric: tabular-nums`) so columns align.

### 2.5b Line Breaks in Short Text

Headlines, taglines, labels and contact lines are read as whole phrases, so where they break matters as much as their size.

- **Break headlines by sense, by hand:** each line is a complete phrase ("Cold for 24 hours. / Hot for 12."), never "Cold for 24 / hours. Hot / for 12.". Never split a name, a claim or a number from its unit.
- **Short facts never wrap:** phone numbers, prices, dates, times, web addresses, sizes ("1 serving · 10 g"). Keep each on one line (in HTML, `white-space: nowrap` or non-breaking spaces) and give it the room it needs.
- **No one-word last line** in headlines, taglines and short paragraphs: re-break, adjust the measure, or rewrite.
- **No automatic hyphenation** in headlines, names and product names.
- **Check the breaks again** after every size change and in the fallback font: a fix elsewhere often moves them.

### 2.6 Recommended Typefaces

**Classic typefaces** (from Chris Do's list; all proven):
- Sans: Akzidenz-Grotesk, Helvetica, Univers, Frutiger, Futura, Avenir, Avant Garde, Gill Sans, Gotham, Franklin Gothic, Trade Gothic, DIN (Mittelschrift), Meta, Bell Gothic
- Serif: Garamond, Caslon, Bodoni, Bembo, Sabon, Trajan (capitals only — headings only)
- Slab serif: Clarendon, Rockwell, Memphis
- Monospace: Courier, Letter Gothic, OCR-B

**Modern / freely available screen fonts**:
- Sans: Inter, SF Pro (Apple platforms), Roboto, IBM Plex Sans, Source Sans, Helvetica Neue
- Serif: Source Serif, Merriweather, Lora, Playfair Display (headings only), EB Garamond
- Mono: JetBrains Mono, IBM Plex Mono, SF Mono, Source Code Pro

---

## 3. Type Scale

### 3.1 Use a ratio, not arbitrary values

Type sizes should come from a **consistent scale**, not random numbers like 13, 15, 17, 19, 22.

| Name | Ratio | Best for |
|---|---|---|
| Minor Second | 1.067 | Extremely dense interfaces (rare) |
| Major Second | 1.125 | Data-dense UI, admin panels, tables |
| Minor Third | 1.200 | General app UI |
| **Major Third** | **1.250** | **General web / documents (recommended default)** |
| Perfect Fourth | 1.333 | Blogs, content sites, marketing pages |
| Augmented Fourth | 1.414 | Punchier marketing pages |
| Perfect Fifth | 1.500 | Editorial, posters, presentations |
| Golden Ratio | 1.618 | Posters, covers, strong contrast |
| **Double** | **2.000** | **Chris Do's rule: headline = body × 2; posters, slides** |

**How to choose**: smaller screens and denser information → smaller ratio; larger canvases and more need for impact → larger ratio.

### 3.2 Reference scales

**Web / documents (base 16px, ratio 1.25, rounded)**:
```
Caption          12–13px
Small            14px
Body             16px   ← base
H4 / Lead        20px
H3               25px  (≈24)
H2               31px  (≈32)
H1               39px  (≈40)
Display          49–61px (≈48–64)
```

**Common "safe" scale (on a 4px grid; works for most UI)**:
```
12 / 14 / 16 / 20 / 24 / 32 / 40 / 48 / 64 / 80
```

**Mobile app**:
```
Caption 12 · Secondary 14 · Body 16–17 · Subtitle 18–20 · Title 24–28 · Large title 32–34
```

**Slides (1920×1080)**:
```
Footnote / source   18–20px (never below 18)
Body                28–36px (24 absolute minimum for projection)
Subheading          40–48px
Title               56–72px
Big number / cover  96–200px
```
> Slide rule: **one idea per slide**. If you have to shrink text below 24px to fit, there are too many words — cut words, don't shrink type.

**Posters**: headline at least **3–4×** body size, often 8–10×. The headline must be readable from 3 meters away.

### 3.3 Rules

- **≤ 4–6 type sizes per composition.**
- **Choose the scale before the layout and name each step's job** (e.g., 64 title · 36 price · 22 subhead · 16 body · 13 detail · 11 label). Every new text element takes an existing step. Sizes creep in one tweak at a time, so **list every size in use before delivery** and merge the strays.
- Adjacent levels must differ **visibly** (at least ~1.2×). If two levels differ by only 1–2px, merge them or push them apart.
- Hierarchy isn't only size: same size can be differentiated by **weight + color** (e.g., a 14px bold uppercase gray eyebrow label).
- On the web, use `rem` so users can scale text; large headings can use fluid sizing, e.g. `font-size: clamp(2rem, 5vw, 4rem);`.

---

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

## 5. Color

### 5.0 Color Is Hierarchy

- Color is the fastest attention signal. An area is heavier the more it contrasts in **value** with its surroundings, the larger its **area**, the higher its **saturation**, the **warmer** it is, and the more **isolated** it is.
- **Put the heaviest color on the primary message. Equal content gets equal color. A frame (header band, title block) must be lighter than what it frames.**
- **Area and proportion** (Itten's contrast of extension): strong colors need little area. A dark or saturated field over a third of a fixed page becomes the subject of the page, whatever it holds. On fixed formats prefer **one ground for the whole page** and put strong color inside the content units (prices, badges, buttons); full-width bands suit scrolling formats.
- **Color fields group** (common region): a panel says "these belong together". Zone boundaries must match the content structure; for parallel items give every unit the same panel or none.
- **Rhythm:** repeat the accent in each parallel unit; spread color so the eye travels; on fixed pages cover each half and compare weight.
- **Color is relative** (Albers): judge colors in place at real size; small areas look darker and duller than large fields.
- **Palette:** choose a harmony on purpose (monochromatic = calm and clearest hierarchy; analogous = harmonious; complementary = energy, one color leads; triadic/split = playful, one leads). Give every color a role (ground, text, accent, highlight). Brand palettes are a set to choose from, not to use up; light brand colors (yellow, cyan, pastels) rarely carry text on white.

### 5.1 Basics

- **Get the hierarchy right in grayscale first, then add color.** If the hierarchy fails in black and white, color won't save it.
- **60-30-10 rule**: dominant (background / neutrals) 60%, secondary 30%, accent 10% — read it as an attention budget.
- Per design: **1 primary (brand/accent) color + a neutral gray scale + functional colors as needed** (success green, warning amber, error red, info blue).
- Give the accent color **only to the most important elements** (primary button, key data, key word). Accent everywhere = no accent.
- Keep **semantic consistency**: if red means error/danger, don't also use red as decoration.

### 5.2 Contrast & Accessibility (mandatory)

- Body text vs. background contrast **≥ 4.5:1** (WCAG AA).
- Large text (≥ 24px, or ≥ 18.66px bold), icons, and UI component boundaries **≥ 3:1**.
- **The 4.5:1 rule applies to ALL small text, not just paragraphs.** The most often-missed cases are tiny elements that feel decorative: badge and counter numbers, footnote markers, eyebrow labels, timestamps, captions, tags, placeholder text, legal footer text, and text inside colored pills. Small text needs *more* contrast, not less.
- **Colored backgrounds count too.** White text on a mid-tone accent (red, orange, green, light blue) often lands around 3–4.4:1 — fine for large text, failing for small text. For small text on an accent fill, darken the fill or use dark text instead.
- **Check every distinct text/background pair**, including text on gradients and images (test against the lightest/least favorable area behind the text). Don't eyeball it — calculate it.
- **Light gray text on white** is the most common failure: `#999` on white is only **2.85:1** — fails. Body gray should be no lighter than about `#595959` (7.0:1) to `#666` (5.74:1); secondary text no lighter than `#767676` (4.54:1, the AA minimum).
- **Never convey information by color alone** (color-blind users can't see it). Pair it with icons, text, shapes, or patterns.
- Text over images: add a dark overlay or gradient scrim, or place text on a clean area of the image. Contrast must still pass.

### 5.3 Neutrals, Black & White

- Pure `#000` on pure `#FFF` is harsh for long reading. Body text can be a near-black (e.g., `#111`–`#222`); backgrounds can be a slightly warm or cool white.
- Grays tinted slightly toward the primary hue (warm or cool) feel more cohesive than pure neutral gray.
- Dark mode: don't just invert. Use dark gray backgrounds (e.g., `#121212`), not pure black; reduce large areas of saturated color; use text slightly dimmer than pure white.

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
- **Product photos on a white background** placed on a tinted panel show a white box. Use a cut-out with transparency, keep the panel white, or blend the white away (in CSS: `mix-blend-mode: multiply`). Check the edges at real size.
- Icons: see **Section 6.5** — one library, one style per design.
- Keep illustration and photo styles consistent; don't mix multiple styles.

### 6.4 Components & UI Details

- Corner radii: one global set (e.g., 4 / 8 / 16). Nested radii: **outer radius = inner radius + padding**.
- Shadows: light, soft, consistent direction (one light source). Use sparingly; avoid heavy stacked shadows.
- Border **or** shadow — usually not both.
- Avoid cards inside cards inside cards.
- Button hierarchy: **one primary button per view** (solid accent); others are secondary (outline / tinted) or text buttons.
- Forms: labels above inputs, left-aligned; never use placeholder text as the only label.
- Tables: numbers right-aligned, text left-aligned; minimize vertical lines; use zebra stripes or thin horizontal rules; clear contrast between header and body.

### 6.5 Icons

#### Rules

1. **One library per design.** Never mix icons from different libraries — their stroke widths, corner radii, proportions, and visual weight differ, and the mix is immediately visible.
2. **One style per design.** Pick exactly one:
   - **Line / outline** — strokes only. Default for UI, web, and clean editorial work.
   - **Solid / filled** — filled shapes. Reads better at very small sizes and on busy or colored backgrounds.
   - **Duotone** — line or solid plus a tinted second layer. Friendly, a bit illustrative.
   - **Color / flat color** — multi-color pictograms (e.g., color emoji sets). Only for playful contexts: kids, events, festive or casual consumer work.
   - **The one allowed mix:** in UI, the *same library's* outline and filled versions of the *same icon* may be used to show state (e.g., outline = inactive tab, filled = active tab). Nothing else.
3. **Choose the style from the context**, not from habit:
   - Product UI, dashboards, corporate, editorial → line (or solid if very small).
   - Kids, carnival, festive, playful consumer → duotone, solid with brand colors, or one color-emoji set.
   - Print at small sizes → solid, or line with a stroke no thinner than ~0.25pt (~0.1mm) at final size.
4. **Consistent geometry.** Same size steps (e.g., 16 / 20 / 24 / 32px, or a fixed mm size in print), same stroke width throughout (don't scale a 24px line icon up to 96px without adjusting the stroke — the stroke grows with it), same corner style.
5. **Color.** Monochrome icons use the text color (`currentColor`) or the single accent color — not a different color per icon unless color carries meaning (e.g., color-coded zones), and then each icon must also have a label. Never recolor multi-color icons.
6. **Icons support text; they rarely replace it.** Pair icons with labels, except for universally understood ones (search, close, menu, play) — and even then give them an accessible label (`aria-label`). Vertically center icons with the adjacent text's x-height/cap height and keep a consistent gap (typically 0.25–0.5em).
7. **Don't use emoji as UI icons**, and don't draw ad-hoc icons when a library has one. If a needed icon doesn't exist, draw it to match the chosen library's grid and stroke exactly.
8. **Prefer inline SVG** in HTML (works offline and in print, inherits `currentColor`). Don't hotlink from CDNs in final deliverables; download or inline the SVG.
9. **Respect licenses.** Prefer MIT / ISC / Apache-2.0 libraries (no attribution required in the design). CC BY / CC BY-SA sets require visible attribution. Brand logos are trademarks regardless of the icon set's license — use them only for their real brands, unmodified.

#### Open-source icon libraries

Licenses below were checked against the npm registry (Dec 2026). Always confirm the current license on the project site before commercial use.

**Monochrome UI icons**

| Library | Styles | Size of set | License | Site | File path in npm package |
|---|---|---|---|---|---|
| **Lucide** | Line only (2px stroke, 24px grid) | ~2,100 | ISC | lucide.dev | `lucide-static/icons/{name}.svg` |
| **Tabler Icons** | Outline + Filled | ~6,900 | MIT | tabler.io/icons | `@tabler/icons/icons/outline/{name}.svg`, `.../filled/{name}.svg` |
| **Phosphor** | 6 weights: Thin, Light, Regular, Bold, Fill, Duotone | ~1,500 × 6 | MIT | phosphoricons.com | `@phosphor-icons/core/assets/{weight}/{name}-{weight}.svg` (Regular has no suffix) |
| **Heroicons** | Outline + Solid (24px), Solid 20px & 16px | ~300 | MIT | heroicons.com | `heroicons/24/outline/{name}.svg`, `heroicons/24/solid/{name}.svg` |
| **Material Symbols** | Outlined / Rounded / Sharp; fill, weight & grade adjustable | ~3,000+ glyphs | Apache-2.0 | fonts.google.com/icons | `material-symbols` (icon font) |
| **Fluent UI System Icons** | Regular + Filled | large | MIT | github.com/microsoft/fluentui-system-icons | `@fluentui/svg-icons` |
| **Iconoir** | Line (+ some solid) | ~1,600 | MIT | iconoir.com | `iconoir` |
| **Bootstrap Icons** | Outline + Fill variants | ~2,000 | MIT | icons.getbootstrap.com | `bootstrap-icons/icons/{name}.svg` |
| **Remix Icon** | Line + Fill | ~3,000 | npm lists Apache-2.0 — verify the current license file | remixicon.com | `remixicon` |
| Font Awesome Free | Solid, Regular (limited), Brands | ~2,000 | Icons CC BY 4.0 (attribution required) | fontawesome.com | `@fortawesome/fontawesome-free` |

**Color / playful icons** (kids, events, festive — use one set only)

| Library | Style | License | Note |
|---|---|---|---|
| **Fluent Emoji Flat** (Microsoft) | Flat multi-color | MIT | Clean and friendly; good default for playful work |
| Fluent Emoji (3D / Color) | 3D-rendered / gradient color | MIT | Very decorative; use for illustration, not small icons |
| **Noto Emoji** (Google) | Flat-ish color | Apache-2.0 | Rounded, cheerful |
| OpenMoji | Flat color with outlines | CC BY-SA 4.0 | Requires attribution and share-alike |

**Brand logos:** Simple Icons (`simple-icons`, CC0, ~3,000 monochrome brand marks). The icons are CC0 but the brands are trademarks — use only for the actual brand.

**Aggregator — Iconify:** browse 200+ sets in one place at **icon-sets.iconify.design**; every icon has a set prefix + name (e.g., `lucide:gift`, `ph:gift-duotone`, `tabler:gift-filled`, `fluent-emoji-flat:wrapped-gift`) and can be fetched as SVG from `https://api.iconify.design/{prefix}/{name}.svg`. Set licenses are shown per set (e.g., Solar is CC BY 4.0 and needs attribution).

#### Default choices (when the user doesn't specify)

- General web / app UI → **Lucide** (line). Need filled states too → **Tabler** (outline + filled).
- Need several weights or a duotone option from one family → **Phosphor**.
- Android / Google-style products → **Material Symbols**.
- Kids, events, festive → **Phosphor Duotone** or **Phosphor Fill** in brand colors; or **Fluent Emoji Flat** when full-color pictograms fit the brief.
- State the library and style in your delivery note (e.g., "Icons: Lucide, line, 24px, 2px stroke").

---

### 6.6 Sets, Languages, Email and Marketplaces

- **Sets** (listing images, carousels, campaign sizes, language versions): write shared rules once (ground, motif, type, color roles, margins, logo, product scale and angle, variant order), build from one master, review side by side at real size.
- **Languages:** design for the longest language (German/French/Spanish often 15–35% longer than English); non-breaking spaces for number + unit and standards ("85&nbsp;dB", "EN&nbsp;50332-2"); follow each language's number, quote, date and capitalization conventions; check the font has every character; translations are drafts until a native speaker reviews them.
- **Email:** confirm it's really an email (a .docx may mean a fixed page); 600–640px, stacks on mobile; most readers see the **fallback font**, so check it; key info as live text, never only in images; alt text; dark mode; unsubscribe + address; lead with the offer, not a decorative header.
- **Marketplaces (Amazon A+, Brand Story, listings):** keep platform overlay areas quiet; main image on pure white with the product only; A+ commonly forbids prices, promotions, reviews, competitor comparisons and unverifiable claims (check current guidelines); color variants parallel across all images. If the user supplies their own platform specification or listing design system, it replaces these defaults (some marketplaces allow selling points or promotion badges on the first image).

### 6.7 Figures and claims (also for infographics, reports and posts with numbers)

- **The unit, period and source sit with the number**, in the chart title or directly under the figure, not in a footer far away. "9 / 14 / 23" means nothing until it says "new clients per month, Jan–Mar 2027".
- **Charts tell the truth about scale:** bars start at zero, axes are labelled, equal spacing means equal intervals. A timeline with evenly spaced dots for uneven gaps must say it is not to scale.
- **Say what kind of number it is:** a target, a pilot result, a measured result or a verified fact. Never let a goal read like an outcome; put the evidence type next to the figure.
- **Sample figures must look like samples.** Placeholder data in a test or review draft gets a visible "sample data" label next to it (not a footnote), so a screenshot can't be mistaken for real results.
- **Claims that need approval** (clinical, financial, legal, environmental) stay marked as pending until the client provides the source.

- Speaker notes hold the detail; the slide holds the point.

## 7. The Most Common AI Design Mistakes (Avoid These)

> These are the "rushed" mistakes AI models make most often. Read this before starting, and check against it again when finished.

**Execution** (the most frequent first-draft faults in a test of 100 real client briefs)
- ❌ Content set too small for the canvas: a top-heavy page, an empty band between heading and list, a menu filling half the page.
- ❌ A headline or page sized by eye that runs past the edge or off the page, often right after a "fix" that enlarged it.
- ❌ Decorative shapes (arcs, rings, outlines, big numerals, SVG lines) running through text, or covering the idea itself.
- ❌ Text half on and half off a colored shape.
- ❌ A shared style rule silently overriding a decoration's position.
- ❌ Headlines broken mid-phrase; phone numbers, prices and web addresses wrapped; one-word last lines; hyphenated product names.
- ❌ An idea named in the plan but missing or hidden in the render.
- ❌ Fixing one spot without re-rendering and re-checking the rest.

**Facts & deliverables**
- ❌ A date whose weekday is wrong, totals that don't add up, a payback or saving rounded the wrong way — including in sample content the AI wrote itself.
- ❌ A conflict between the brief and the content (product type, size, count) resolved silently instead of flagged.
- ❌ A contact sheet delivered in place of separate files; a PNG where the brief needed an editable deck, a text PDF or print artwork; a preview called ready.

**Analysis & structure**
- ❌ A big title over three or four equal columns used for steps, causes or comparisons.
- ❌ Must-read secondary info (price, time slot, address, sample size, next step) squeezed into a footer, or separated from what it qualifies (offer code below the footer line, address far from the date).
- ❌ A placeholder as the hero; booking details hidden inside a logo or image that hasn't been supplied.
- ❌ Figures without unit, period or source nearby; targets that read like results; sample data that could pass for real.
- ❌ Designing for the wrong format (a banded, web-style layout for a fixed A4 page; an email when the user's draft was a page).
- ❌ The campaign name or a header band as the heaviest area while the offers are the real message.
- ❌ One of several equal items looking more important by accident (bigger image, darker panel, unique color, heavier position).
- ❌ Equal units with misaligned sections, or filler invented to even them out.
- ❌ Requested claims or counts designed in without checking them against the product facts.
- ❌ Several expressive type tricks at once; dates, prices or CTAs treated as decoration; stretched letters.
- ❌ Checked only in the brand font; the fallback font wraps or overflows.

**Hierarchy & content**
- ❌ Every element the same size and weight; no focal point.
- ❌ Too many type sizes (7–8+), or adjacent sizes only 1–2px apart.
- ❌ Weight changes too subtle (Regular vs. Medium).
- ❌ Cramming in all information without editing; slides full of text.
- ❌ Inventing meaningless placeholder content, fake statistics, or fake logo walls to "fill" space.

**Alignment & spacing**
- ❌ Centering everything by default, including long paragraphs and lists.
- ❌ Mixing left and center alignment in the same area.
- ❌ Arbitrary spacing (13px, 17px, 22px), or identical spacing everywhere so grouping disappears.
- ❌ A heading closer to the previous paragraph than to its own content.
- ❌ Elements touching edges or stuffed into corners; insufficient margins.

**Typography**
- ❌ 3+ typefaces, or two similar typefaces together.
- ❌ Thin/Light weights for body text; small light-gray text on light backgrounds.
- ❌ Body line height too tight (≤ 1.3) or headings too loose (≥ 1.5).
- ❌ Long paragraphs in ALL CAPS, centered, or justified in narrow columns.
- ❌ Body lines far too long (one line spanning the full screen width).

**Color**
- ❌ Too many colors; rainbow palettes; a different color for every card.
- ❌ Generic "AI look": purple-blue gradient backgrounds, neon glows, glassmorphism — unrelated to the content.
- ❌ Light gray text with contrast below 4.5:1.
- ❌ Text placed directly on busy images with no scrim.
- ❌ Information conveyed by color alone.

**Concept**
- ❌ Correct but generic: follows every rule, yet could belong to any brand if you swapped the text.
- ❌ A timid, plain layout for expressive work (posters, covers) where impact was needed.
- ❌ Shapeless dead space left in the middle of the composition.

**Decoration & components**
- ❌ Emoji instead of icons; icons from several libraries; mixed icon styles (outline + filled + color) in one design.
- ❌ Icons scaled up without adjusting stroke width, or icons in random colors.
- ❌ Meaningless decoration: gradients, shadows, dots, waves, and blurred blobs everywhere.
- ❌ Cards inside cards; border + shadow + background color all at once.
- ❌ Inconsistent corner radii; multiple "primary" buttons.
- ❌ Stretched or distorted images.

---

## 8. Recommended Workflow

1. **Analyze the content**: audience, context, core message; confirm the format (fixed or scrolling); name how the items relate; write the content map (Section 0).
2. **Find the idea**: one concept drawn from the content, at the energy the audience and occasion call for (Sections 1.7–1.8).
3. **Set the frame**: canvas size, margins, grid, primary alignment axis.
4. **Decide the typographic mode**: is each text glanced at, scanned, read or used? Mostly functional, one expressive moment (Section 2.0).
5. **Set the type system**: 1–2 typefaces, a named type scale, weights, line heights.
6. **Lay out in grayscale first**: build the hierarchy with only grays, size, weight, and spacing. On a fixed canvas, size the content from the canvas so it fills it on purpose, and keep decoration on a layer below the text (Sections 6.2e–6.2f).
7. **Then add color as hierarchy**: heaviest color on the primary message, equal items equal, no zone outweighing what it frames (Section 5.0).
8. **Add imagery and details**: photos, icons, minimal decoration.
9. **Render and look**: actually render the design (open it in a browser, export a preview, or take a screenshot) at the target size — and for responsive work, at both desktop and mobile widths. Never deliver a design you haven't seen. Look first for the faults that occur most often: dead space or content set too small, text past the edge, decoration crossing text, bad line breaks, the idea hidden; then overlaps, clipped text and elements touching edges. Measure: does the longest line fit, and does a full page end near the bottom margin? Check again in the fallback font and, for multi-language work, in the longest language.
10. **Check**: go through the checklist below and fix issues. **Re-render and re-check the whole design after every fix** (fixes cause new faults, most often an enlarged headline that now overflows), then deliver.

---

## 9. Pre-Delivery Checklist

**Analysis**
- [ ] Format matches what the user expects (fixed page vs. scrolling)? Content map written and visible in the squint test?
- [ ] Equal items look equal (same size, structure, color; sections aligned across units)? Color weight follows the hierarchy?
- [ ] At most one expressive idea, explained by the content; all information text functional and legible at real size?
- [ ] Dates, weekdays, totals and derived figures recalculated (sample content too)? No unresolved conflict between brief and content?
- [ ] Form follows the relationship (path, common baseline, relation diagram; equal columns only for equals)?
- [ ] Prices, times, addresses and the next step readable at the real viewing size?
- [ ] Deliverables list complete: every expected file exists on its own, in the right format, marked ready or preview; open items named (Section 10)?

**Hierarchy**
- [ ] Is there one clear design idea that comes from the content? Would it still feel specific if you swapped in another brand's text? (If yes, it's generic.)
- [ ] Squint test: is the first thing you see the most important information?
- [ ] Are there 2–3 hierarchy levels, each clearly distinct?
- [ ] Can any element be removed without losing information?

**Typography**
- [ ] ≤ 2 typefaces, ≤ 4–6 sizes, all from one consistent scale? (List the sizes actually used.)
- [ ] 2 weights (3 at most) that look clearly different at real size — within one family usually at least 200 apart (no 600 next to 700); across two families, compare the actual strokes, not the numbers?
- [ ] Body text large enough (screen ≥ 16px; slides ≥ 24px)?
- [ ] Line length appropriate (45–75 characters)?
- [ ] Line height appropriate (body 1.4–1.6, headings tighter)?
- [ ] No widows/orphans, rivers, straight quotes, or hyphens used as dashes?

**Alignment & spacing**
- [ ] Every element aligns to something? Is there one clear primary axis?
- [ ] Spacing on a 4/8 grid, with within-group spacing < between-group spacing?
- [ ] Generous margins; nothing crammed into corners or against edges?
- [ ] No shapeless empty holes — every large gap has a purpose?
- [ ] Canvas used on purpose: content not set too small, no top-heavy layout or empty band; full pages end near the bottom margin without overflowing?
- [ ] Decoration below the content, crossing no text; no text half on, half off a shape; the planned idea visible and uncovered?
- [ ] Headlines broken by sense; no phone number, price, date or web address wrapped; no one-word last lines; no automatic hyphens in names?
- [ ] Re-rendered and re-checked after the last fix?

**Color**
- [ ] Every text/background pair calculated: ≥ 4.5:1 for all small text — including badges, counters, labels, captions, and text on colored fills — and ≥ 3:1 for large text and UI elements?
- [ ] Restrained palette; accent used only where it matters most?
- [ ] No information conveyed by color alone?

**Consistency**
- [ ] Same-kind elements (headings, buttons, cards, icons, radii, shadows) consistent throughout?
- [ ] No distorted images?
- [ ] Icons: one library, one style (line / solid / duotone / color), consistent size and stroke, license OK — and named in the delivery note?

**Context**
- [ ] Readable in the target medium and size? (small phone screen, projection from the back of the room, print with bleed)
- [ ] Energy fits the audience and occasion.
- [ ] Checked in the fallback font; for languages, in the longest language; sets reviewed side by side.
- [ ] Requested claims and counts checked against product facts; conflicts flagged.
- [ ] Responsive layout has no overflow, overlap, or undersized tap targets on narrow screens?

---

## 10. Deliverables — What You Hand Over, and How You Show It Works

A rendered PNG proves that a design exists, not that the client got what they asked for.

#### 1. Keep a deliverables list

One row per file the client expects, written at the start and updated at the end:

| Field | Example |
|---|---|
| ID and file name | `panel-03-schedule.png` |
| Size and format | 320 × 100 px PNG · A4 PDF with 3 mm bleed · 16:9 editable deck |
| State | **preview** (for review only) · **ready** (can be published or printed as is) · **missing** |
| Content source | client copy / sample content / placeholder (and what is still to be supplied) |
| Checked in | browser at 100% · phone preview · PDF text extraction · print proof |
| Open items | "photo to come", "dieline from printer needed", "legal text to approve" |

- **Compare expected with produced, file by file.** One contact sheet with four panels on it is not four panel files. A set of four slides drawn as images is not an editable deck.
- **Say the state plainly.** A flyer exported from a browser is a *preview* for print until it has bleed, the right colour handling and a proof; say so in the delivery note.
- **Keep the last render and the audit output** with the files, so anyone can re-check them.

#### 2. What counts as proof, by kind of work

| Kind of work | Design for | Proof before calling it ready |
|---|---|---|
| Posters, flyers, menus, print | Real size and typical viewing distance; dates, addresses and offer terms read at real size. Menus: dish names, prices, allergy note, currency. | Print PDF at trim size with bleed and crop marks if needed, fonts embedded, images at enough resolution for the size; colour conversion noted (Section 6.6). Otherwise label it *preview*. |
| Packaging, labels, apparel | Work back from the supplier's dieline, printable area or garment print spec: panels, front face, seams, curvature, seals, bleed. Regulatory text, warnings, batch, dates and barcodes come from an approved source. | Artwork placed on the actual dieline, with the dieline and any technical layers (varnish, foil, white ink) on their own layers. Front-of-pack *concept* and *production-ready artwork* are recorded separately. |
| Social, ads, platform images | For each placement: the first focal point within a second or two, the smallest readable text, the action, the crop and the platform's overlays. | One exported file per placement at the platform's size, checked with the safe-zone overlay and in a phone-size preview. Count planned vs. exported files. |
| Slides, charts, screens and signage | One conclusion per slide title. Charts show units, the source, the sample and its period; claims match the numbers. Screens are read from the real distance for the real dwell time. | An editable deck in the requested app (or a PDF if that was asked), with speaker or loop order, timings and transitions if the brief mentions them; a source table for every figure. Financial and clinical claims need the client's approval before publishing. |
| Books, reports, proposals, résumés | Content map, page numbers, spreads, footnotes, line length. | The real PDF with every page in order. **ATS résumés:** a text PDF (not an image) in a single reading order; copy-paste the text out of the PDF and check that the fields come out in order. Proposals: check the requested sections are all there. |
| Email, product pages, responsive pages | Reflow at the real widths; on mobile the action comes first and is clearly a link or button. | Real HTML: links, alt text, unsubscribe and address; checked at narrow width, with images off and in dark mode. Product pages: images and claims match the actual product and supplied assets. |
| Two or more languages | One data table with shared item IDs and prices for every language. | Both language files rendered and compared side by side; translations marked as drafts until a native speaker signs off. |

#### 3. Delivery note additions

Add to the delivery note: the deliverables list (or a summary: "6 of 6 files ready; 2 are previews pending print proof"), every open item with who needs to supply it, and anything marked *pending verification*.

---

## 11. Working Inside a Design System or Template Library

When the user supplies a design system, template library, brand book with layouts, AI playbook or platform specification, most visual decisions are already made. Follow them, fill the gaps, and check the result.

- **Priority:** platform, legal and safety rules (including the system's compliance rules) → the brief for this job → the design system → this file → your taste. Readability floors: the stricter of the system's and this file's. Where the system decides, its rule wins even where this file would choose differently; note disagreements as feedback, don't "improve" them inside a job. If the system contradicts itself or looks out of date, flag it, follow the stricter reading and continue.
- **The system decides:** which images or pages exist and what each does, template choice and how variations are made, layout, grid, safe and overlay zones, type styles, colour tokens, radii, icons, components, naming and export. Use them as they are: no detached components, hand-set colours or sizes outside the scale.
- **Skip what the system replaces:** no three thumbnails and no new idea per image (the slot's job is the idea); composition rules apply only when making a new template or when a template visibly fails with this content.
- **Content doesn't fit:** choose another template or shorten the copy (say what you cut). Never shrink type below the system's minimum. If no template fits, say so and propose one through the system's own process.
- **Still yours:** check the facts (copy the brief as written and list every discrepancy; never correct a fact silently); missing assets make the image a *preview*, and no placeholder is exported as final; test the real copy at real length and in the longest language; export and look at each image at real display size with the system's guide layer on; keep the deliverables list with template, style and state per file; a new template gets the whole of this file.
- **Delivery note:** the system and version used; template, style and state per file; facts to confirm and missing assets; departures and why; gaps in the system you had to fill.

---

## Appendix: One-Line Reminders

> **Content before form. Hierarchy before decoration. Grayscale before color.**
> **Either the same or very different. You can't go wrong with left alignment, white space, or one fewer typeface.**
> **Double the size, skip a weight, group with space, align to one axis, avoid the corners, keep contrast strong.**
> **Rules can be broken — but only on purpose.**
