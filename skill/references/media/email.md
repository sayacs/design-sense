# Email Newsletters & Promotional Emails

Read for newsletters, promotional emails, announcements and email headers.

> **Email clients change often** and support differs widely. The points below are common working knowledge (last reviewed Dec 2026). For a real send, test in the main clients your audience uses (or a testing service such as Litmus or Email on Acid) and say in the delivery note what was and wasn't tested.

## First: is it really an email?

If the user gave you a document (an A4 `.docx`, a PDF), ask or confirm before turning it into a scrolling email: they may want a fixed page (a PDF newsletter, a printed flyer, an image to attach). See `../content-analysis.md` §1 and §4.

## Working sizes

| Item | Value | Notes |
|---|---|---|
| Content width | 600–640px | The common safe width for desktop clients |
| Mobile | stack to one column at ~480px and below | Many people read email on phones first |
| Side padding | 24–40px desktop, 16–24px mobile | |
| Body text | 16px minimum (14px absolute minimum for small print) | Phones don't scale email text up |
| Buttons | ≥ 44px tall, full words ("Shop the R2", not "Click here") | Easy to tap |

## How email differs from a web page

- **Layout:** many clients have weak CSS support. Production emails use table-based layout and inlined CSS. A design comp in modern HTML/CSS is fine for review, but say it must be rebuilt (or built with an email framework) before sending.
- **Fonts:** many clients ignore web fonts (Gmail and Outlook on Windows, for example). **Most readers will see the fallback font.** Pick a fallback that keeps the design working and **check the design in the fallback**, not only in the brand font. A brand font installed on your own machine can hide problems.
- **Images:** some clients block images until the reader allows them. Every image needs meaningful `alt` text, and **key information (offer, price, date, CTA) must be live text, never only inside an image.**
- **Dark mode:** some clients invert or partly invert colors. Avoid text baked into images on transparent backgrounds; check logos on dark backgrounds; don't rely on a white background being white.
- **Background images and effects** (gradients, overlays, CSS positioning) are unreliable, especially in Outlook. Keep effects decorative, never carrying meaning.
- **Size:** keep the HTML light (Gmail clips long messages); compress images.

## Structure that works

1. Preheader text (the preview line after the subject): one useful sentence.
2. Logo, small.
3. **Lead with the offer or the main news**, not a decorative banner. The first screen must show what the email is about.
4. Content units (products, articles, events). Parallel units look the same (`../content-analysis.md` §2).
5. One primary CTA per unit, and one main CTA for the email.
6. Footer: sender name, physical address, unsubscribe link, why they're receiving it.

## Color in email

- A scrolling email can use full-width color bands as section breaks (`../color.md` §5.2), but **a heavy colored header must not outweigh the offers** below it. Keep the strongest color for the offers and CTAs.
- Use solid colors, not gradients, for anything behind text.

## Legal and deliverability (check for each market)

- Include an unsubscribe link and the sender's physical address; many markets require them (e.g., CAN-SPAM in the US; consent rules such as GDPR/ePrivacy in the EU). Major inbox providers also expect easy one-click unsubscribe for bulk senders.
- Don't invent urgency or claims ("only 3 left", "best-selling") unless the client confirms them.
- Mark legal footer content as placeholders if you don't have it.

## Common mistakes

- Designing a beautiful header and leaving the offer below the first screen.
- Price, date or CTA only inside an image.
- Checking only in the brand font.
- A desktop layout that doesn't stack on mobile.
- Light gray small print that fails contrast.
