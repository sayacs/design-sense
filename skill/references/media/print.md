# Print

Read for anything printed: flyers, posters, business cards, postcards, invitations, booklets, menus, stickers, stamp cards, packaging inserts.

## Set up the file correctly

- **Work at final physical size** in mm/in (e.g., A5 = 148 × 210 mm). Never design print at screen pixel sizes and hope.
- **Bleed:** extend background colors and images **3 mm** past the trim on every side (many US printers use 0.125 in ≈ 3.2 mm). Ask the printer if unsure.
- **Safe area:** keep all text and important elements **at least 3–5 mm inside the trim** (more for booklets near the spine/fold — 6 mm+).
- **Crop marks** outside the bleed when exporting for a print shop.
- **Folds:** mark fold lines (non-printing guides); keep text ≥ 6 mm away from folds; on stock heavier than ~170 gsm, folds need creasing (tell the client).

## Color

- Printers print in **CMYK**. Bright screen colors (especially vivid blues, greens, oranges, RGB pure colors) can print duller. Warn the client and, when you know the brand's CMYK or Pantone values, use them.
- **Small black text: 100% K only** (not rich black) to avoid blurry registration. Large black backgrounds can use rich black (e.g., C40 M30 Y30 K100) — check the printer's spec.
- Keep total ink coverage within the printer's limit (often ~300%).
- HTML/CSS output is RGB. When delivering a PDF from HTML, state that it is RGB and that the print shop or a desktop tool should convert to CMYK — or produce the final file in a tool that supports CMYK (Illustrator, Affinity).

## Resolution & images

- Photos and raster images: **300 ppi at final printed size** (large posters viewed from distance: 150 ppi can be acceptable).
- Logos, icons and type: vector wherever possible (SVG, PDF, AI, EPS).
- Never upscale a small web image for print.

## Type & lines in print

- Body text 9–12 pt; captions/legal ≥ 6–7 pt; reversed (light on dark) text a bit larger and not too thin.
- Hairlines: no thinner than **0.25 pt** (~0.1 mm) or they may disappear.
- Embed fonts or convert to outlines in the final PDF.

## Common sizes

| Item | Size |
|---|---|
| A4 / A5 / A6 | 210×297 / 148×210 / 105×148 mm |
| A3 / A2 poster | 297×420 / 420×594 mm |
| US Letter / Tabloid | 8.5×11 in / 11×17 in |
| Business card | 85×55 mm (EU/Asia) · 90×54 mm (some regions) · 3.5×2 in (US) |
| Postcard | A6 or 4×6 in |
| DL flyer | 99×210 mm |

## Paper & finish (advise the client)

- Uncoated or matte stock: easy to write and stamp on; ink dries without smudging — best for forms, stamp cards, cards kids write on.
- Gloss: vivid photos, but pens and stamp ink can smear.
- Typical weights: flyers 130–170 gsm; cards/postcards 300–350 gsm.

## Export

- Print PDF: **PDF/X-1a** or **PDF/X-4** if the tool supports it; include bleed and crop marks; embed fonts.
- One page per side/panel unless the printer asks for spreads.
- Always state in the delivery note: final size, bleed, color mode, paper suggestion.

## Pre-press checklist

- [ ] Final size correct; bleed 3 mm on all sides; text inside the safe area.
- [ ] Images 300 ppi at final size; logos vector.
- [ ] Small black text 100% K; colors CMYK or flagged as RGB.
- [ ] No hairlines under 0.25 pt; fonts embedded/outlined.
- [ ] Fold/crease marks and non-printing guides off in the final file.
- [ ] Spell-check names, dates, prices, addresses, URLs — print can't be fixed after the fact.
