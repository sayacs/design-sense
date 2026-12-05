# Typography & Type Scale

Read when choosing fonts, setting sizes, line height, or building a type hierarchy.

## 2. Typography

### 2.0 Functional First, Expressive on Purpose (after Chris Do / The Futur)

- Most everyday information (roughly 80–90%) should use **functional typography**: clear, readable, and set up so the reader gets the message without effort.
- **Expressive typography** (letterforms treated as image, unusual arrangement) belongs in a few places: a poster, a headline, a title. It works because it makes the reader pause and decode.
- Keep expressive type short. The longer the text, the more cognitive load it adds, so long text stays functional.
- **Deciding how much expression, the two-layer pattern, the expressive toolbox and failure modes → `type-modes.md`.** Read it before any poster, post, flyer or cover.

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
5. **Align to one axis**: see `fundamentals.md` §1.5.
6. **Pick a classic font**: prefer proven typefaces (see §2.6) over trendy display fonts.
7. **Group by using rules**: lines and color blocks can organize information.
8. **Avoid the corners**: see `fundamentals.md` §1.4.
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
