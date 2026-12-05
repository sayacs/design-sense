# Color & Contrast

Read when choosing a palette or placing text on any background. Contrast checks here are mandatory.

## 5. Color

### 5.1 Basics

- **Get the hierarchy right in grayscale first, then add color.** If the hierarchy fails in black and white, color won't save it.
- **60-30-10 rule**: dominant (background / neutrals) 60%, secondary 30%, accent 10%.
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
