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

**List every input and its status before the first artboard.** Purpose, audience, viewing time and place, channel, sizes, number of pieces and their order, file formats, required content and assets. Mark each one: *provided* · *sample is fine* · *to be supplied* · *to confirm* · *conflict*. Keep a note of where each required value came from. If the job is a reduced test or a first round (e.g., "the full brochure is 8 pages; this round is the cover and 2 pages"), write down both the full scope and this round's scope.

**Check the facts against each other, the calendar and arithmetic.** This applies equally to sample content you write yourself.
- **Dates and weekdays:** compute the weekday for every date (don't guess; `scripts/audit.js` flags written dates whose weekday is wrong); check times, time zones and that sequences run in order (doors before start, deadline before event).
- **Numbers:** totals add up; percentages vs. percentage points are not mixed; currency and units are stated and consistent (net weight, volume, servings).
- **Derived figures** (savings, payback, growth): calculate them, and keep the formula, the inputs and the rounding rule in the working notes. A threshold counted in whole events takes the first whole number that reaches it: $2.90 ÷ ($0.38 − $0.06) = 9.06 → it pays back after **10** uses, not 9.
- **Title vs. content:** if the brief names one thing and the content describes another (a "powder" label whose ingredients describe a cream), stop and ask, or design for the brief and flag it. Never resolve it silently.
- **Unverifiable or unapproved values** (licences, regulatory text, clinical or financial claims) stay as visible placeholders, and the delivery note marks the piece *pending verification*.
- Arithmetic that checks out is not proof that a claim is true: "the three contributions add up to the total" says nothing about whether each contribution is right.

Check the facts before the type and the composition: a wrong date or price costs more than a weak layout.

**When a key asset is missing** (product photo, logo, portrait, the client's chart data), the design must still work without it. Missing assets were the most frequent main problem in an independent review of 100 test designs: an empty box in the hero position leaves nothing to judge.
- **Prefer a layout the type and content can carry**, with the photo in a supporting role, unless the brief is about the image (a property flyer, a product cover). Then say plainly that the piece can't be judged until the photo arrives.
- **Label every placeholder with what goes there:** subject, crop, orientation and who supplies it (`[Photo: house at dusk, full bleed, landscape. Client supplies]`), at the exact size it will occupy.
- **Nothing the reader acts on depends on a placeholder.** Keep the address, phone number and booking details as live text, not inside a logo or image you don't have.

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
| **Causal** | problem → solution, cause → effect, input → result | a relation diagram: arrows or connected blocks that show what leads to what | the result carries the strongest color |
| **Quantities compared** | figures, before/after numbers, shares | a chart on a **common baseline** (bars from one axis, aligned numbers), never separate cards that make the reader compare by eye | color only on the figure that carries the point |

**Choose the form from the relationship, not from habit.** Steps get a path, comparisons get a common baseline, causes get a relation diagram, and only parallel items get equal columns. A row of three or four equal columns under a big title is the most overused layout in AI-made decks and posts: it shows that items exist, not how they relate. If the relationship is not "equals", don't use it.

**Try three thumbnails for creative-led work.** Before committing on a poster, cover, campaign image or a slide that tells a story, sketch three small grayscale compositions from different starting points (the product's or brand's shape, the structure of the content, a scene from the reader's life). Pick by: is the primary message seen first, do the required assets fit, is it specific to this brief, does it still read as a thumbnail. Function-first jobs (an ATS résumé, a brand template that already exists) skip this and use the restrained structure the job needs.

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
- Taking dates, totals and derived figures on trust, including your own sample content.
- Using equal columns for content that is a sequence, a cause or a comparison.
- Shrinking must-read secondary information (price, time slot, address, sample size, the next step) to footnote size because it isn't the headline.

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
