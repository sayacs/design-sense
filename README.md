# Design Sense

**A design foundation for AI — so everyday people get clear, correct, on-brand visuals for social media, marketing and print.**

Most "design skills" for AI target developers building web front-ends. Design Sense is for small businesses, marketers, event organizers and anyone who needs a post, flyer, poster, card or deck — produced by an AI as HTML/PDF/PNG, or in Figma, Illustrator or Affinity when available.

## What it does
- Makes the AI extract a proper brief, ask at most 3 questions, never invent facts, and check dates, totals and derived figures by calculation.
- Makes the AI choose the layout from how the content relates (steps, comparisons, causes, equals) and list every deliverable with proof that it works.
- Enforces fundamentals: hierarchy, type scale, spacing, contrast (calculated), one icon style.
- Requires one clear design idea — not "correct but generic".
- Teaches the difference between functional and expressive typography: when type should disappear and when it should perform.
- Covers media specifics: social safe zones, print bleed/CMYK/resolution, slides, email newsletters, marketplace images (Amazon A+ / Brand Story), and multi-language work.
- Makes the AI render, audit and check before delivering, starting with the faults AI drafts make most often: dead space, overflow, decoration crossing text and bad line breaks, and re-check after every fix.

## Evidence
Same brief, same model, fresh agents — with and without the foundation. See `examples/`.

| Landing page test | No foundation | v1 | v2 | v3 |
|---|---|---|---|---|
| Font sizes used | 15 | 7 | 7 | 6 |
| Smallest text | 9px | 12px | 12px | 14px |
| Contrast failures | 29 | 0 | 2 | 0 |
| Invented stats/logos | yes | no | no | no |
| Clear design idea | yes | weak | yes | yes |

(Single runs — indicative, not statistical.)

## Use it
- **As an Agent Skill:** copy `skill/` into your agent's skills folder (e.g., `~/.claude/skills/design-sense/`).
- **As a prompt:** paste `prompt/FULL.md` (or the upcoming `LITE.md`) at the start of a chat.
- **With your brand:** fill in `skill/templates/DESIGN.md` and give it to the AI with your request.

## License
Apache-2.0. See `NOTICE.md` for credits.
