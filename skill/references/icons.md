# Icons

Read whenever a design uses icons or pictograms.

## Icons

### Rules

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

### Open-source icon libraries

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

### Default choices (when the user doesn't specify)

- General web / app UI → **Lucide** (line). Need filled states too → **Tabler** (outline + filled).
- Need several weights or a duotone option from one family → **Phosphor**.
- Android / Google-style products → **Material Symbols**.
- Kids, events, festive → **Phosphor Duotone** or **Phosphor Fill** in brand colors; or **Fluent Emoji Flat** when full-color pictograms fit the brief.
- State the library and style in your delivery note (e.g., "Icons: Lucide, line, 24px, 2px stroke").
