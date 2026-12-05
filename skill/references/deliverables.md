# Deliverables — What You Hand Over, and How You Show It Works

A rendered PNG proves that a design exists. It does not prove that the client got what they asked for: four separate panel files, a résumé that parsing software can read, slides that loop, a label that fits the printer's dieline. Decide what each deliverable must be before you start, and check it before you deliver.

## 1. Keep a deliverables list

One row per file the client expects, written at the start and updated at the end:

| Field | Example |
|---|---|
| ID and file name | `panel-03-schedule.png` |
| Size and format | 320 × 100 px PNG · A4 PDF with 3 mm bleed · 16:9 editable deck |
| State | **preview** (for review only) · **ready** (can be published or printed as is) · **missing** |
| Content source | client copy / sample content / placeholder (and what is still to be supplied) |
| Checked in | browser at 100% · phone preview · PDF text extraction · print proof |
| Open items | "photo to come", "dieline from printer needed", "legal text to approve" |

- **Compare expected with produced, file by file.** One contact sheet with four panels on it is not four panel files. A set of four slides drawn as images is not an editable deck.
- **Say the state plainly.** A flyer exported from a browser is a *preview* for print until it has bleed, the right colour handling and a proof; say so in the delivery note.
- **Keep the last render and the audit output** with the files, so anyone can re-check them.

## 2. What counts as proof, by kind of work

| Kind of work | Design for | Proof before calling it ready |
|---|---|---|
| Posters, flyers, menus, print | Real size and typical viewing distance; dates, addresses and offer terms read at real size. Menus: dish names, prices, allergy note, currency. | Print PDF at trim size with bleed and crop marks if needed, fonts embedded, images at enough resolution for the size; colour conversion noted (`media/print.md`). Otherwise label it *preview*. |
| Packaging, labels, apparel | Work back from the supplier's dieline, printable area or garment print spec: panels, front face, seams, curvature, seals, bleed. Regulatory text, warnings, batch, dates and barcodes come from an approved source. | Artwork placed on the actual dieline, with the dieline and any technical layers (varnish, foil, white ink) on their own layers. Front-of-pack *concept* and *production-ready artwork* are recorded separately. |
| Social, ads, platform images | For each placement: the first focal point within a second or two, the smallest readable text, the action, the crop and the platform's overlays. | One exported file per placement at the platform's size, checked with the safe-zone overlay (`scripts/audit.js --safe=…`) and in a phone-size preview. Count planned vs. exported files. |
| Slides, charts, screens and signage | One conclusion per slide title. Charts show units, the source, the sample and its period; claims match the numbers. Screens are read from the real distance for the real dwell time. | An editable deck in the requested app (or a PDF if that was asked), with speaker or loop order, timings and transitions if the brief mentions them; a source table for every figure. Financial and clinical claims need the client's approval before publishing. |
| Books, reports, proposals, résumés | Content map, page numbers, spreads, footnotes, line length. | The real PDF with every page in order. **ATS résumés:** a text PDF (not an image) in a single reading order; copy-paste the text out of the PDF and check that the fields come out in order. Proposals: check the requested sections are all there. |
| Email, product pages, responsive pages | Reflow at the real widths; on mobile the action comes first and is clearly a link or button. | Real HTML: links, alt text, unsubscribe and address; checked at narrow width, with images off and in dark mode (`media/email.md`). Product pages: images and claims match the actual product and supplied assets (`media/ecommerce.md`). |
| Two or more languages | One data table with shared item IDs and prices for every language. | Both language files rendered and compared side by side; translations marked as drafts until a native speaker signs off (`localization.md`). |

## 3. Delivery note additions

Add to the delivery note: the deliverables list (or a summary: "6 of 6 files ready; 2 are previews pending print proof"), every open item with who needs to supply it, and anything marked *pending verification*.
