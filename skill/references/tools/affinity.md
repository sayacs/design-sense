# Route: Affinity

Use when the user designs in Affinity (Designer/Publisher, or the unified Affinity app).

> **To verify before relying on this file:** what scripting or automation the user's Affinity version supports. Until confirmed, use the file-handoff route below.

## File handoff (works with any version)

- Produce a layered **SVG** (for single graphics) or a **PDF** (multi-page/print) that Affinity can open and edit. Name groups/layers meaningfully.
- Provide a short **build sheet** alongside: size, bleed, margins, color swatches (HEX + CMYK if known), text styles (font, size, leading, weight), and the layer structure — so the user can rebuild or finish natively.

## Build it properly (when working natively)

- Document at final size; for print set **CMYK**, **3 mm bleed**, and margins = safe area.
- Global colors in a document palette for brand colors.
- Text styles for each type level.
- Master pages (Publisher) for repeated layouts such as booklets or carousels.

## Export

- Print: PDF with the **PDF/X-4** (or X-1a) preset, include bleed and crop marks.
- Screen: PNG at 1× and 2×.
