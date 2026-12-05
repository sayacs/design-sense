# Route: Figma

Use when the user works in Figma and a Figma connection (e.g., the official Figma MCP server or a plugin bridge) is available in your environment. If the connection provides its own skill or instructions, read and follow them first.

## Build it like a designer would

- One frame per deliverable at the exact size (e.g., 1080×1350 for a 4:5 post; physical sizes for print at the export resolution).
- **Text styles** for every level of the type scale; **color styles/variables** for every palette role — no one-off values.
- **Auto Layout** for stacks and groups, with spacing on the 4/8 grid.
- **Components** for anything repeated (stamp slots, cards, badges, carousel slide templates).
- Name layers and frames meaningfully (`Headline`, `CTA`, `Stamp / Zone 1`), not `Rectangle 34`.
- Use layout grids for margins and columns; keep content inside safe zones.
- If the user has a design system or brand library in Figma, search and reuse it before creating anything new.

## Working from the user's templates

- Duplicate the template frame into the working page and rename it by the system's naming rule; never edit the original template.
- Change text, visibility and icons through component properties; set modes on the frame's variables. Don't detach instances or override fills by hand.
- Put images into the system's image slots (cutouts fit, photos fill) and hide placeholders and guides before export.
- Who decides what, and what to still check (facts, missing assets, render) → `../design-systems.md`.

## Print from Figma

- Figma works in RGB and has no native bleed. Extend backgrounds 3 mm (at export resolution) beyond the trim frame, export PDF, and tell the user to have the printer or a CMYK tool handle color conversion.

## Deliver

- Screenshot the frames to check them visually.
- Delivery note: file/page/frame names, styles created, anything the user must finish manually (e.g., licensed fonts, final photos).
