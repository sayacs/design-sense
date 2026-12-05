---
version: alpha
name: "[Brand name]"
description: "[One line: who the brand is and how it should feel]"
colors:
  primary: "#1A1C1E"
  secondary: "#6C7278"
  accent: "#B8422E"
  background: "#FFFFFF"
  surface: "#F5F5F2"
  text: "#1A1C1E"
  text-muted: "#5B5E66"
typography:
  display:
    fontFamily: "[Display font]"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: "[Display font]"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "[Body font]"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "[Body font]"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0.06em
rounded:
  sm: 4px
  md: 8px
  lg: 16px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
omitted:
  - section: motion
    reason: "Mostly static marketing and print work"
---

# [Brand name] — Brand Design File

<!--
HOW TO USE THIS TEMPLATE
- This file follows Google's open DESIGN.md format (https://github.com/google-labs-code/design.md, Apache-2.0),
  so other AI tools that understand DESIGN.md can read it too.
- Replace every [bracketed] value and the example tokens above with your brand's real values.
- Delete sections you don't need. Keep the order of the standard sections.
- "Logo Usage" and "Print" are extra sections added by Design Sense for marketing and print work;
  the DESIGN.md spec says unknown sections are preserved by tools that read the format.
- Token sizes use px/em/rem (the spec's units). Print values (mm, CMYK, Pantone) go in the prose sections below.
-->

## Overview

[2–4 sentences: what the brand does, who it's for, and the feeling every design should give. Example: "Friendly, safe and bright tech for kids and their parents. Designs feel playful but tidy — never chaotic."]

**Personality:** [3–5 adjectives]
**Audience:** [who sees our designs]

## Colors

| Token | HEX | CMYK (print) | Pantone | Use for |
|---|---|---|---|---|
| primary | #1A1C1E | [C M Y K] | [—] | [headlines, main brand color] |
| accent | #B8422E | [C M Y K] | [—] | [CTAs and the single most important element only] |
| text-muted | #5B5E66 | [C M Y K] | [—] | [secondary text — passes 4.5:1 on white] |

- [Rules, e.g., "Accent covers at most ~10% of any layout." "Never put accent text on primary backgrounds."]

## Typography

- **Display:** [font, weights used, where to get it, license]
- **Body:** [font, weights used, where to get it, license]
- **Free fallback** (if the brand font is licensed and unavailable): [e.g., Nunito for a rounded sans]
- [Rules, e.g., "Headlines in sentence case." "Never use the display font below 18px."]

## Layout

- Spacing on a 4/8 grid (tokens above).
- [Margins, e.g., "Social posts: 64px margin on 1080px canvas." "Print: 5 mm safe area."]
- [Alignment preference, e.g., "Left-aligned by default; centered only for covers."]

## Shapes

- [Corner style, e.g., "Rounded corners (8px) on cards and buttons; photos square."]

## Voice & Content Strategy

- [Tone, e.g., "Warm, simple, encouraging. Short sentences. No jargon."]
- [Words we use / avoid]
- [Taglines that may appear in designs]

## Components

- [Reusable elements, e.g., "CTA button: accent fill, white label, 8px radius." "Badge: label style on surface color."]

## Do's and Don'ts

**Do**
- [e.g., "Use real product photos on white or soft brand-color backgrounds."]

**Don't**
- [e.g., "Don't recolor the logo." "Don't use more than one accent per layout." "Don't use emoji as icons."]

## Logo Usage

- **Files:** [where the official logo files are; preferred formats SVG/PDF; versions: full color / white / one-color]
- **Clear space:** [e.g., "At least the height of the 'm' on all sides."]
- **Minimum size:** [e.g., "24 mm wide in print, 120px on screen."]
- **Backgrounds:** [which version on light / dark / photo backgrounds]
- **Never:** [stretch, recolor, add effects, place on busy backgrounds without a panel]

## Print

- **Color:** [Brand CMYK/Pantone values — see Colors table.] Small black text = 100% K.
- **Preferred printer specs:** [bleed (default 3 mm), PDF preset (PDF/X-4), paper preferences]
- **Paper:** [e.g., "Matte 350 gsm for cards; uncoated for anything written or stamped on."]
- **Icons/illustration style:** [e.g., "Phosphor Duotone in brand colors" — see Design Sense icons guide]
