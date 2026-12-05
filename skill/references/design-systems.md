# Working Inside a Design System or Template Library

Read when the user supplies a design system, a template library, a brand book with layouts, a playbook for AI or a platform specification, and asks you to produce work with it. A system like that has already made most of the visual decisions. Your job changes: follow the decisions the system has made, fill the gaps it leaves, and check the result.

## 1. Who decides what

Priority, highest first:

1. **Platform, legal and safety rules**, including the system's own compliance rules. The brief can't override them; if it asks for something they forbid, say so and suggest an allowed alternative.
2. **The brief for this job**: content, facts, platform, quantities, sizes.
3. **The design system**: everything visual it specifies.
4. **This skill**: whatever the system does not cover.
5. **Your own taste.**

- **Readability floors:** where the system and this skill both set a minimum (contrast, smallest text size, safe area), use the stricter one. If an instruction would go below it, comply only if the user explicitly says so, and flag the risk.
- **Where the system decides, its rule wins even where this skill would choose differently** (number of sizes, weight steps, layout pattern, colour use). Don't "improve" a system rule inside a job; note it as feedback instead (§4).
- **Where the system contradicts itself or looks out of date** (two pages disagree, a platform rule has changed since the system's research date), don't pick silently: flag it, follow the stricter reading, and continue.

## 2. What the system decides: follow it

- **Which images or pages exist and what each one does** (slot plan, page plan), which template each uses, and how variations are made.
- **Layout, grid, margins, safe zones and platform overlay zones.**
- **Type styles, colour tokens or variables, radii, icons and components.** Use them as they are: don't detach components, hand-set colours or add sizes outside the system's scale.
- **File naming, export size, format and file-size limits.**

Skip the steps of this skill that the system replaces:

- **No three thumbnails and no new "idea" per image.** In a template workflow the idea is the slot's job ("show the size", "answer the top concern"). Make variations the way the system says (another template, another style mode, another image angle).
- **Composition rules** (fill the canvas, no default equal columns) apply to the templates only when you make a new template, or when a template visibly fails with this content.

**When the content doesn't fit the template:** choose another template from the system, or shorten the copy (and tell the user what you cut). Don't shrink type below the system's minimum or squeeze spacing. If no template fits, say so and propose a new one following the system's own process for adding templates.

## 3. What this skill still adds

These are the parts template systems most often leave out:

- **Facts before filling.** Check the brief's facts as in `content-analysis.md` §1: units and conversions, totals, "up to" claims and their test conditions, claims against the product's specifications, counts against the package contents. A system that says "copy the brief word for word" still means *correct* words: **copy as written, and list every discrepancy for the user to confirm. Never correct a fact silently.**
- **Missing assets.** If a required asset is missing (cutout, lifestyle photo, logo), the image can be laid out, but it is a *preview*: the placeholder is never exported as final and never stands in for the product. Name what is needed in the open items (`content-analysis.md` §1).
- **Fit of real content.** Check the real copy in the template at its real length, including the longest language. Check headline breaks by sense (`typography.md` §2.5b).
- **Render and look.** Export each image and look at it at the real display size, as well as the system's own checks: text over faces, hands or the product; text crossing a shape; overflow; bad line breaks; key content in an overlay zone; a placeholder still visible. `scripts/audit.js` checks HTML only. For Figma, Illustrator or Affinity, export the image and inspect it, and turn the system's guide or overlay layer on to check the zones.
- **Deliverables list.** One row per file the job needs, with ready / preview / missing and the template and style used; count planned vs exported files (`deliverables.md`).
- **New templates.** When you add a template to the system, the whole of this skill applies, then the system's own rules for naming and documenting it.

## 4. Report the gaps

Each job shows where the system is silent. List the rules you had to make up (a missing size, an unclear case, a template that didn't fit the content) in the delivery note so the system's owner can add them. Don't change the system's source files unless the user asks.

## 5. Delivery note additions

- The system (and its version or date) you worked from.
- For each file: template, style mode, state (ready / preview / missing).
- Facts to confirm, missing assets, and who needs to supply them.
- Any departure from the system and why; gaps found (§4).
