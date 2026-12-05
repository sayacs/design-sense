# Color & Contrast

Read when choosing a palette, placing color fields, or putting text on any background. Contrast checks here are mandatory. Read `content-analysis.md` first: color can only express a hierarchy that has already been decided.

## 5. Color

### 5.0 Color is hierarchy

Color is the fastest attention signal on a page. Before it means "brand" or "mood", it means **"look here"**. So every color decision is a hierarchy decision.

**What makes a color area heavy** (pulls the eye first), roughly strongest to weakest:

1. **Value contrast with its surroundings**: a dark field on a light page, or a light one on a dark page.
2. **Area**: a large field outweighs a small one of the same color.
3. **Saturation**: vivid outweighs muted.
4. **Temperature**: warm (red, orange) advances; cool (blue, green) recedes. Red reads as the heaviest hue, yellow as the lightest *in value*, but yellow pops by saturation.
5. **Isolation**: one colored thing among neutrals is very heavy.

**Rules:**
- **Put the heaviest color where the primary message is.** If the most visually powerful area is not the most important content, fix the color, not the content.
- **Equal content gets equal color.** Parallel items (products, offers, options) get the same treatment. Never give one of them a darker or more saturated field unless the brief features it.
- **A frame must be lighter than what it frames.** A campaign title or header band in a heavy color will outrank the content below it.
- **Ask of every colored area: what does this make the reader look at, and should they?**

### 5.1 Value first, then hue

- **Get the hierarchy right in grayscale first, then add color.** If the hierarchy fails in black and white, color won't save it.
- Most of the work is done by **value** (light/dark), not hue. Two different hues of the same value look flat together; a value step makes structure.
- **Check:** convert to grayscale or squint. The darkest and highest-contrast areas should be your primary level.

### 5.2 Area and proportion

Itten's *contrast of extension* (from Goethe): colors have different strength, so balance comes from **area**, not from using each color equally. A small area of a strong color balances a large area of a quiet one.

- **60-30-10** as a starting split: dominant (ground, usually light or neutral) about 60%, secondary about 30%, accent about 10%. Read it as an *attention* budget: the 10% accent goes on the most important elements.
- **Large dark or saturated fields are never neutral.** A dark band over a third of a fixed page becomes the subject of the page, whatever it contains.
- **On fixed formats** (A4, poster, social image, slide): prefer **one ground for the whole page** and put strong color *inside the content units* (price, badge, button, key word). Then the content carries the weight, not the background zones.
- **On scrolling formats** (web, email): full-width color bands can separate sections, because each screen is seen on its own. Still keep equal sections in equal colors.

### 5.3 Color fields group things

A background color around elements makes them one group and separates them from the rest (Gestalt *common region*, Palmer). Use this on purpose:

- A colored panel says "these belong together and are different from everything outside". Only put a panel around content that truly is one group.
- **Do not split a page into zones whose boundaries don't match the content structure** (e.g., a dark top zone holding the title and part of the offers, a white bottom zone holding the rest).
- For parallel items, either give **each unit the same panel** or **no unit a panel**: never some.
- Often spacing alone groups well enough (`fundamentals.md` §1.2). Reach for a field only when spacing isn't enough.

### 5.4 Distribution and rhythm

- **Repeat the brand or accent color in each parallel unit** (e.g., every price and every button in the same purple). Repetition creates rhythm and tells the reader the units are the same kind.
- Spread color through the page so the eye travels; don't pile all color in one region and leave the rest gray.
- On fixed pages, check balance: cover one half of the page. Does the other half feel much heavier? If so, redistribute.

### 5.5 Color is relative

The same color looks different depending on what surrounds it (Albers, *Interaction of Color*): a gray looks warm on blue and cool on orange, a color looks darker on white than on black, and a thin line of color shifts toward its neighbors.

- **Judge colors in place, at real size**, never as isolated swatches.
- Small areas of color look darker and less saturated than the same color as a large field. Brand colors often need adjusting between a large background and a small label.
- Text color and background color must be checked as a pair (§5.7), and the pair can look different in a different context.

### 5.6 Building a palette

- Per design: **1 primary (brand/accent) color + a neutral scale + functional colors as needed** (success green, warning amber, error red, info blue).
- **Choose a harmony on purpose:**
  - *Monochromatic* (one hue, several values): calm, safe, strongly branded. The easiest way to keep hierarchy clear.
  - *Analogous* (neighbors on the wheel): warm or cool families; harmonious, low tension.
  - *Complementary* (opposites): maximum energy; use one as the main color and the other in small amounts for the key accent.
  - *Split-complementary / triadic*: lively, for playful or kids' work; give one color the lead and keep the others small.
- **Give every color a role**: ground, text, primary accent, secondary accent, highlight. A color with no role is decoration; remove it.
- **Brand palettes are a set to choose from, not a list to use up.** Not every brand color has to appear, and light brand colors (yellow, cyan, pastel) often can't carry text on white: use them as fills, highlights or with dark text.
- Tint neutrals slightly toward the primary hue for cohesion.
- **Semantic consistency**: if red means error/danger or "sale", don't also use it as decoration.

### 5.7 Contrast & Accessibility (mandatory)

- Body text vs. background contrast **≥ 4.5:1** (WCAG AA).
- Large text (≥ 24px, or ≥ 18.66px bold), icons, and UI component boundaries **≥ 3:1**.
- **The 4.5:1 rule applies to ALL small text, not just paragraphs.** The most often-missed cases are tiny elements that feel decorative: badge and counter numbers, footnote markers, eyebrow labels, timestamps, captions, tags, placeholder text, legal footer text, and text inside colored pills. Small text needs *more* contrast, not less.
- **Colored backgrounds count too.** White text on a mid-tone accent (red, orange, green, light blue) often lands around 3–4.4:1 — fine for large text, failing for small text. For small text on an accent fill, darken the fill or use dark text instead.
- **Check every distinct text/background pair**, including text on gradients and images (test against the lightest/least favorable area behind the text). Don't eyeball it — calculate it.
- **Light gray text on white** is the most common failure: `#999` on white is only **2.85:1** — fails. Body gray should be no lighter than about `#595959` (7.0:1) to `#666` (5.74:1); secondary text no lighter than `#767676` (4.54:1, the AA minimum).
- **Never convey information by color alone** (color-blind users can't see it). Pair it with icons, text, shapes, or patterns.
- Text over images: add a dark overlay or gradient scrim, or place text on a clean area of the image. Contrast must still pass.

### 5.8 Neutrals, Black & White

- Pure `#000` on pure `#FFF` is harsh for long reading. Body text can be a near-black (e.g., `#111`–`#222`); backgrounds can be a slightly warm or cool white.
- Grays tinted slightly toward the primary hue (warm or cool) feel more cohesive than pure neutral gray.
- Dark mode: don't just invert. Use dark gray backgrounds (e.g., `#121212`), not pure black; reduce large areas of saturated color; use text slightly dimmer than pure white.

### 5.9 Color checklist

- [ ] In grayscale, the darkest / highest-contrast areas are the primary content.
- [ ] Equal items have equal color treatment; no accidental "featured" item.
- [ ] No large dark or saturated field outweighs the content it frames.
- [ ] Color zones (if any) match the content structure exactly.
- [ ] Accent appears only on the most important elements, repeated consistently across parallel units.
- [ ] Every color has a role; the harmony was chosen on purpose.
- [ ] Colors judged in place at real size; every text/background pair calculated.
