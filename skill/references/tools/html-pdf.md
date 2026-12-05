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
- **Fixed pages as a stack:** make the canvas a flex column and push the footer down with `margin-top: auto`, so leftover space lands in one chosen place (`../layout-spacing.md` §6.2e).
- **Decoration layer:** absolutely positioned decoration at a lower `z-index`; content `position: relative` above it. Write the rule so it cannot match the decoration itself (e.g., `.canvas > *:not(.deco)`), or it will override the decoration's `position: absolute`.
- **Short facts:** `white-space: nowrap` on phone numbers, prices, dates and web addresses; break headlines by hand with `<br>` where the phrase ends.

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

- Run `../../scripts/audit.js <file.html> <outprefix> <width> <height> [fullPage] [--canvas=<selector>] [--safe=top,right,bottom,left] [--keepout=x,y,w,h]` to screenshot and report font sizes, families, weights, minimum size, low-contrast text and overflow, plus layout faults: text outside the canvas or near its edge, text clipped by its container, text overlapping text, shapes or images covering text, outlines and SVG lines crossing text, text half on a shape, and how the content fills a fixed canvas (empty space at top and bottom, largest empty band). `--canvas` audits one fixed-size element (e.g., `--canvas=.poster`); use it when the page holds several artboards. `--safe` (margins in px) and `--keepout` (boxes in px, separated by `;`) mark areas the platform covers, such as story UI or a video thumbnail's duration badge; text inside them is reported. It also checks every date written with a weekday ("Saturday, 14 June 2027") against the calendar, and reports fonts that did not load (so a fallback is showing), files that failed to load, and text over images or gradients whose contrast must be checked by eye.
- **Exit code:** 0 = no hard faults; 1 = hard faults (text outside the canvas, clipped, covered, overlapping, in a reserved zone, a date with the wrong weekday, a missing font or file); 2 = the page could not be loaded or audited. Use it to stop an export script.
- `node ../../scripts/selftest.js` runs the audit on the planted faults in `scripts/fixtures/` and confirms each is caught; run it after changing the script.
- Read `warnings` first. The fill warnings are questions, not failures: a large empty band can be deliberate. Mark deliberate exceptions (bleeding type, intended overlap) with `data-audit-ignore`, and photo placeholders with `data-media` so they count as content.
- The script needs Playwright (`npm i playwright`, then `npx playwright install chromium`). If Playwright is installed in another folder rather than globally or next to the script, point Node to it first: `NODE_PATH=/path/to/that/node_modules node audit.js …`.
- Known limits: contrast over gradients, background images or pseudo-elements is read from the nearest solid background; text drawn inside an SVG, rotated outline shapes and pseudo-elements are not checked for collisions; ugly line breaks and a hidden idea cannot be detected at all. Verify those visually.
- Look at the screenshot yourself before delivering.
- **Check the fallback font too.** If the brand font is installed on your machine (or only loads in some environments), the render can look right while most viewers see the fallback. Temporarily force the fallback (e.g., `document.body.style.fontFamily = 'Nunito, sans-serif'`) and check wrapping, overflow and line breaks again.
- **No Playwright?** Headless Chrome can screenshot at an exact size: `"<Chrome binary>" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=W,H --virtual-time-budget=4000 --screenshot=out.png file:///path/page.html`. Run the audit checks by executing the audit's in-page script in any browser you can drive.
- **Sets and languages:** generate pages from one template and data (text per language), render them all, and review them side by side on one sheet.
- **Export each deliverable as its own file** (screenshot each artboard element separately); a review sheet is extra, never a substitute (`../deliverables.md`).
- **Text PDFs** (résumés for applicant-tracking systems, reports): export with `page.pdf()`, not a screenshot, and check the text layer: copy-paste or extract the text and confirm it comes out complete and in reading order.
