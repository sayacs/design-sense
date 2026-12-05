# Route: HTML/CSS → PNG / PDF (default)

Use when the user has no design software, or wants a file they can open anywhere. Every AI with code execution or artifact support can do this.

## Setup

- One self-contained HTML file; CSS inline in `<style>`; assets by relative path (`assets/…`) or embedded.
- Fonts: free fonts (e.g., Google Fonts). For offline/print reliability, download the font file and load it with `@font-face`. Check the license before using any font commercially.
- Icons: inline SVG from one library (see `../icons.md`). Don't hotlink from CDNs in final deliverables.

## Layout techniques

- **Equal units with unequal content** (`../layout-spacing.md` §6.2d): put the units in one CSS grid and let each unit use `grid-template-rows: subgrid` spanning the section rows, so sections align across units. Use `align-self: end` on a row whose key figure must line up.
- **White-background product photos on a tinted panel:** `mix-blend-mode: multiply` on the image removes the white box. It also darkens very light product areas slightly, so compare with the original; for final print art prefer a real cut-out.
- **Type sizes:** define the scale once as CSS variables and use only those; before delivery, list the sizes actually rendered (the audit script reports them).

## Social / screen graphics

- Make the canvas a fixed-size element at the exact pixel size (e.g., `width:1080px; height:1350px`), `body{margin:0}`.
- Render with a headless browser (e.g., Playwright/Chromium) and screenshot the element to PNG. Use `deviceScaleFactor: 2` for a sharper 2× export if the platform accepts it.

## Print

- Set the page in physical units: `@page { size: 154mm 216mm; margin: 0 }` (= A5 148×210 + 3 mm bleed each side).
- Build each panel as a box of trim size + bleed; place crop marks outside the bleed if the printer needs them.
- Show trim, safe-area and fold guides on screen only (`@media print { .guide { display:none } }`).
- Export with the browser's print-to-PDF (`page.pdf({ preferCSSPageSize: true, printBackground: true })`).
- **Limitation:** browser PDFs are RGB with no PDF/X compliance. Say so in the delivery note; recommend the print shop or Illustrator/Affinity convert to CMYK, or rebuild the final art there.

## Check

- Run `../../scripts/audit.js <file.html> <outprefix> <width> <height> [fullPage]` to screenshot and report font sizes, families, weights, minimum size, low-contrast text and horizontal overflow.
- The script needs Playwright (`npm i playwright`, then `npx playwright install chromium`). If Playwright is installed in another folder rather than globally or next to the script, point Node to it first: `NODE_PATH=/path/to/that/node_modules node audit.js …`.
- Known false positives: text over gradients/background images or pseudo-elements (the script reads the nearest solid background), and scaled SVG text. Verify those visually.
- Look at the screenshot yourself before delivering.
- **Check the fallback font too.** If the brand font is installed on your machine (or only loads in some environments), the render can look right while most viewers see the fallback. Temporarily force the fallback (e.g., `document.body.style.fontFamily = 'Nunito, sans-serif'`) and check wrapping, overflow and line breaks again.
- **No Playwright?** Headless Chrome can screenshot at an exact size: `"<Chrome binary>" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=W,H --virtual-time-budget=4000 --screenshot=out.png file:///path/page.html`. Run the audit checks by executing the audit's in-page script in any browser you can drive.
- **Sets and languages:** generate pages from one template and data (text per language), render them all, and review them side by side on one sheet.
