# Content Analysis — Read the Content Before You Lay It Out

Read for every task, right after extracting the brief. Most layout and color mistakes are analysis mistakes: the design gives weight to the wrong thing because nobody decided what the content's structure was.

Output of this step: a short **content map** (§6), written before any layout.

---

## 1. Read the source the user gave you

The user's draft, document or old version is not just text to copy. It tells you things the user didn't say:

- **Format.** A `.docx`/`.pdf` on A4 or Letter, a slide, a square image: the user is probably thinking in that format. If you plan a different one (e.g., a scrolling email instead of an A4 page), **confirm it first** or state the assumption loudly.
- **Order.** The sequence in the draft is usually the intended reading order.
- **Grouping.** Items the draft treats the same way (same block size, same pattern, repeated structure) are meant to be **equals**.
- **What repeats.** Repeated elements (a price + a badge + a feature row + a button, three times) define the core unit of the design.
- **What is frame vs. content.** A campaign name, a greeting or a closing line frames the content; the offers, products or facts *are* the content.

Keep the draft's structure unless you have a reason to change it, and name that reason in the delivery note.

**Check the requirements against the facts.** Briefs and spreadsheets are often assembled from older briefs. Before designing, compare every requested text and count with the product facts you have (product page, spec sheet, brand file):
- A requested claim that isn't true for this product (e.g., "wireless" for a wired product) → don't use it; flag it.
- Counts that don't match (4 tiles requested, 3 products exist) → design for the real count; flag it.
- A row that clearly belongs to another product or brief → don't make it; ask for the right content.
- A reference that doesn't contain what the brief says it contains → say so and state what you used instead.

**Reference images (including competitors')** show the *structure* the client wants (e.g., a range overview, a gift scene, a credentials panel). Borrow that structure, never the look, wording or claims. Numbers in a competitor's image (years, users, awards) belong to the competitor; use only facts the client can verify.

## 2. Identify the relationship between items

Before deciding sizes and colors, name how the content items relate to each other. Each relationship has a layout and color consequence:

| Relationship | Recognize it by | Layout | Color |
|---|---|---|---|
| **Parallel (equals)** | several products, offers, speakers, options, features of the same kind | same size, same structure, a grid or an even sequence | **same color treatment for each**; no unit gets its own special field |
| **Hierarchical** | one main message, then supporting details | size and position step down by level | the strongest color on the top level only |
| **Featured among equals** | "best seller", "recommended plan", a hero product the client names | same structure, one unit raised (bigger, highlighted) | the highlight color on that one unit only; *only if the brief says so* |
| **Sequential** | steps, timeline, agenda, before/after | a clear path: numbered, left-to-right or top-to-bottom | one color carried along the path; vary value to show progress if useful |
| **Comparative** | A vs. B, plans side by side, old vs. new | aligned columns so the same attributes line up | color only on the differences that matter |
| **Umbrella + items** | a campaign title over several offers | title as the frame, items as the body | the frame must not outweigh the items together |

**Never promote one of several equals by accident** — through a bigger image, a darker background, a unique color, or simply by being placed in a heavier area of the page. If the client wants one featured, they will say so; if unsure, ask.

## 3. Decide what deserves attention

Every design has an **attention budget**: the eye goes first to the heaviest area (dark, saturated, large, isolated, high-contrast). Rule:

- **The heaviest area must hold the primary message.** In a promotion, the primary message is usually the offers themselves (what you get, what it costs, until when), not the campaign name.
- **The frame should be lighter than what it frames.** A campaign title can be large and expressive, but if it sits on a heavy color block that outweighs the offers, the design is telling the reader the wrong thing.
- **Supporting info (terms, footer, legal) gets the least weight** while staying readable.

Squint test: blur your eyes. The first three things you see should be, in order, the levels in your content map.

## 4. Fixed page or scrolling page?

The format changes how weight works:

| | Fixed (A4/Letter flyer, poster, social image, slide, page of a PDF newsletter) | Scrolling (web page, email, long social carousel) |
|---|---|---|
| How it is seen | **all at once**; the eye compares every area | **in sequence**; one screen at a time |
| Weight | must be **balanced across the whole page** | each screen can have its own focus |
| Colored bands | a dark band over a third of the page dominates everything else | bands work as section breaks |
| Equal items | must look equal *when seen together* | can each get a full-width section |

In fixed formats, prefer **one ground color for the whole page** and put color inside the content units, so the units carry the weight, not the background zones. Use a colored zone only to group content that truly belongs together and shares one level.

## 5. Common analysis failures

- Designing for the wrong format (a web-style banded layout for an A4 page).
- Giving the campaign name or brand the heaviest area when the offers are the message.
- One of several equal items looking more important because of its position, image size or background.
- Mixing levels: a price and a feature list at the same visual weight.
- Copying text without reading its structure: losing the draft's grouping or order.
- Treating every brand color as something that must appear in large areas.

## 6. The content map (write this before layout)

A few lines, in the working notes or the delivery note:

```
Format:        A4 portrait, fixed (from the user's .docx) — confirmed / assumed
Primary:       3 offers, parallel (equal): Product A · Product B · Product C
Frame:         campaign title + period line (lighter than the offers)
Support:       terms, CTA, footer
Relationship:  parallel — same size, same structure, same color treatment
Attention:     heaviest areas = the three offer units; title second; terms last
```

Then check the finished design against it: does the squint test show the map, in this order?

## 7. Designing a set

Many jobs are sets: a listing's images, a carousel, a campaign across sizes, one design in four languages. A set is itself a parallel structure.

- **Write shared rules once, before the first image:** ground and background motif, type style and scale, color roles, margins, logo position, icon style, product scale and angle, order of variants.
- **Recurring items stay identical**: the same product appears at the same angle and a consistent scale; color variants appear in the same order everywhere.
- **Build from one master**: shared CSS/styles or components, with only content changing per image. Hand-tuning each image separately drifts.
- **Review the set side by side** at real size, not image by image. Inconsistencies only show when images sit together.
- Each image still needs its own hierarchy and one focal point; consistency is not sameness.
