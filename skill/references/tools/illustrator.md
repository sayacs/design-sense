# Route: Adobe Illustrator

Use when the user has Illustrator and you can either run scripts on their machine or hand them a script to run.

## Ways to automate

- **ExtendScript (`.jsx`, JavaScript)** — the long-standing, widely supported route. The user runs it via *File → Scripts → Other Script…*, or places it in Illustrator's Scripts folder. It can create documents (with CMYK color mode and bleed), artboards, text frames, paragraph/character styles, swatches, shapes, and place linked images.
- **An Adobe/Illustrator MCP or automation bridge**, if one is available in your environment — follow its own instructions.
- **No automation available:** produce an SVG or PDF the user can open in Illustrator, with named groups/layers, and list manual finishing steps.

## Build it properly

- Document in **CMYK** for print, at final size, with **3 mm bleed** set in the document setup.
- Artboard per panel/side; name artboards.
- **Swatches** (global) for brand colors, using the brand's CMYK/Pantone values when known.
- **Paragraph and character styles** for each type level.
- Layers: `Guides` (non-printing), `Text`, `Art`, `Background`.
- Keep text live for editing; outline fonts only in a separate final print file if the printer requires it.
- Link images at 300 ppi final size.

## Export

- Print: *Save As → Adobe PDF* with the **PDF/X-4** (or X-1a) preset, bleed and crop marks on.
- Screen: *Export for Screens* → PNG at 1× and 2×.

## Script safety

- Test a script on a new, empty document first; never run it on the user's only copy of a file.
- Explain in plain words what the script will create before the user runs it.
