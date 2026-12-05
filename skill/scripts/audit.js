// usage: node audit.js <html> <outprefix> <width> <height> [fullPage]
const { chromium } = require('playwright');
const [,, file, out, w, h, full] = process.argv;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await p.goto('file://' + file, { waitUntil: 'networkidle' }).catch(() => {});
  await p.waitForTimeout(800);
  await p.screenshot({ path: out + '.png', fullPage: !!full });
  const r = await p.evaluate(() => {
    const parse = c => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : null; };
    const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = el => { while (el) { const c = parse(getComputedStyle(el).backgroundColor); if (c && (c.length < 4 || c[3] > 0.5)) return c; el = el.parentElement; } return [255, 255, 255]; };
    const sizes = new Set(), fams = new Set(), weights = new Set(); let minSize = 999, lowContrast = [], centeredLong = 0, longest = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const t = walker.currentNode.textContent.trim(); if (!t) continue;
      const el = walker.currentNode.parentElement, s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) continue;
      const fs = parseFloat(s.fontSize); sizes.add(Math.round(fs)); fams.add(s.fontFamily.split(',')[0].replace(/["']/g, '').trim()); weights.add(s.fontWeight);
      minSize = Math.min(minSize, fs);
      const fg = parse(s.color), bg = bgOf(el); const op = fg[3] ?? 1;
      const fgm = op < 1 ? fg.slice(0, 3).map((v, i) => v * op + bg[i] * (1 - op)) : fg;
      const L1 = lum(fgm), L2 = lum(bg); const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      const large = fs >= 24 || (fs >= 18.66 && +s.fontWeight >= 700);
      if (cr < (large ? 3 : 4.5)) lowContrast.push(`${cr.toFixed(2)} "${t.slice(0, 30)}" ${Math.round(fs)}px`);
      if (s.textAlign === 'center' && t.length > 120) centeredLong++;
      const cpl = el.getBoundingClientRect().width / (fs * 0.5); if (t.length > 150) longest = Math.max(longest, Math.round(cpl));
    }
    return { fontSizes: [...sizes].sort((a, b) => a - b), families: [...fams], weights: [...weights].sort(), minFontPx: minSize, lowContrastCount: lowContrast.length, lowContrast: lowContrast.slice(0, 8), centeredLongParagraphs: centeredLong, approxMaxCharsPerLine: longest, horizontalOverflow: document.documentElement.scrollWidth > innerWidth };
  });
  console.log(JSON.stringify(r, null, 1));
  await b.close();
})();
