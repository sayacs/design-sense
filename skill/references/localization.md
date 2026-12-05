# Localization — Designing for Several Languages

Read when a design will exist in more than one language, or in a language other than English.

## 1. Plan for the longest language

- **Text expands.** Compared with English, German, French and Spanish text is often 15–35% longer; short labels and single words can grow much more (sometimes double). Some languages are shorter.
- **Design the layout with the longest language first**, or at least test it early. If German fits, English usually does.
- Give text boxes room to grow: avoid layouts where the headline exactly fills its space in English.
- Decide in advance what may flex: the headline can go to two lines, the box can grow downward, the type can drop **one** step on the scale. Don't shrink type per language until it's unreadable.
- Keep **one master layout** and change only the text, so all language versions stay consistent. Build text in variables or a table, not hand-typed into each file.

## 2. Line breaks and spacing

- Use **non-breaking spaces** between numbers and units ("85&nbsp;dB", "10&nbsp;h"), inside standards and model names ("EN&nbsp;50332-2", "Model&nbsp;X2"), and before the last short word of a headline when it would sit alone.
- Check every line break in every language. Don't leave a separator ("·", "–", "|") at the end of a line.
- Long compound words (German) may need a shorter synonym, a manual break point, or a soft hyphen (`&shy;`). Never let a word overflow its box.

## 3. Typographic conventions

| | English | German | French | Spanish |
|---|---|---|---|---|
| Decimal / thousands | 1,250.50 | 1.250,50 | 1 250,50 | 1.250,50 |
| Number + unit | 85 dB (some brands write 85dB) | 85 dB | 85 dB | 85 dB |
| Quotes | “ ” | „ “ | « » (with narrow spaces) | « » or “ ” |
| Space before : ; ! ? | no | no | yes (narrow no-break space) | no; ¿ ¡ open questions and exclamations |
| Capitalization | Title Case is common in headlines | nouns always capitalized; otherwise sentence case | sentence case | sentence case |
| Dates | 15 September / Sept 15 | 15. September | 15 septembre | 15 de septiembre |

- **Don't carry English Title Case into other languages.** Use each language's normal capitalization.
- Pick one unit style per brand and apply it consistently, noting where the brand's own style differs from the language norm.

## 4. Fonts

- Check that the typeface has every character needed: ä ö ü ß, é è ê à ç œ, ñ á í ó ú ¿ ¡, plus the language's quotes and dashes. Missing glyphs fall back to another font and look broken.
- For non-Latin scripts (Arabic, Hebrew, Chinese, Japanese, Korean, Thai, Cyrillic…) choose a font family designed for that script and review with a native designer. Right-to-left languages mirror the layout; that is beyond this skill's default rules.

## 5. Text in images

- Prefer live text where the platform allows it (web, email, store pages): it can be translated, searched and read by screen readers.
- When text must be baked into images (marketplace modules, social posts), produce one image per language from the same master, and keep the text short.
- Provide alt text in each language where the platform supports it.

## 6. Translation and review

- Never invent claims while translating. Translate meaning, keep facts and numbers identical.
- Marketing translations made by AI or non-native speakers are **drafts**. Say so in the delivery note and ask for native review before publishing.
- Keep product and feature names (e.g., a named app feature) as the brand writes them unless the brand has official translations.

## Checklist

- [ ] Longest language tested in the real layout; nothing overflows or shrinks below the scale.
- [ ] Every line break checked in every language; non-breaking spaces where needed.
- [ ] Number, date, quote and capitalization conventions follow each language.
- [ ] The font covers every character used.
- [ ] Translations marked as drafts until reviewed by a native speaker.
