// usage: node audit.js <html> <outprefix> <width> <height> [fullPage] [--canvas=<css selector>] [--safe=top,right,bottom,left]
//   Renders the page, saves <outprefix>.png and prints a JSON report.
//   --canvas=.poster   audits one fixed-size element instead of the viewport (and screenshots only it).
//   --safe=250,0,250,0 reserved margins in px (platform UI, duration badge…); text inside them is reported.
//                      A single box can be given as --keepout=x,y,w,h (repeatable with ;) e.g. a thumbnail's time badge.
//   Mark deliberate exceptions with data-audit-ignore (bleeding type, intended overlap) and photo placeholders with data-media.
//   Exit code: 0 = no hard faults, 1 = hard faults (text outside/clipped/covered/overlapping/in a reserved zone, date with the wrong weekday, missing font or file), 2 = could not load or audit.
const { chromium } = require('playwright');
const args = process.argv.slice(2), flags = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const [file, out, w, h, full] = args.filter(a => !a.startsWith('--'));
(async () => {
  if (!file || !out || !+w || !+h) { console.error('usage: node audit.js <html> <outprefix> <width> <height> [fullPage] [--canvas=sel] [--safe=t,r,b,l] [--keepout=x,y,w,h]'); process.exit(2); }
  const b = await chromium.launch();
  const fail = async msg => { console.error(msg); await b.close(); process.exit(2); };
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  const failedLoads = [];
  p.on('requestfailed', q => failedLoads.push(`${q.url().slice(-80)} (${q.failure() && q.failure().errorText})`));
  p.on('response', q => { if (q.status() >= 400) failedLoads.push(`${q.url().slice(-80)} (HTTP ${q.status()})`); });
  const fs_ = require('fs'), path = require('path'), target = /^https?:/.test(file) ? file : 'file://' + path.resolve(file);
  if (!/^https?:/.test(file) && !fs_.existsSync(path.resolve(file))) await fail('file not found: ' + file);
  try { await p.goto(target, { waitUntil: 'networkidle', timeout: 30000 }); } catch (e) { if (!/Timeout/.test(e.message)) await fail('could not load page: ' + e.message); failedLoads.push('page did not settle within 30 s (slow or hanging resource)'); }
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const canvasEl = flags.canvas ? await p.$(flags.canvas) : null;
  if (flags.canvas && !canvasEl) await fail('canvas selector not found: ' + flags.canvas);
  if (canvasEl) await canvasEl.screenshot({ path: out + '.png' }); else await p.screenshot({ path: out + '.png', fullPage: !!full });
  const r = await p.evaluate(([sel, fullPage, safe, keepout]) => {
    const parse = c => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : null; };
    const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    const bgOf = el => { while (el) { const c = parse(getComputedStyle(el).backgroundColor); if (c && (c.length < 4 || c[3] > 0.5)) return c; el = el.parentElement; } return [255, 255, 255]; };
    const root = sel ? document.querySelector(sel) : document.body;
    const C = sel ? root.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: fullPage ? document.documentElement.scrollHeight : innerHeight };
    C.width = C.right - C.left; C.height = C.bottom - C.top;
    const ignored = el => !!el.closest('[data-audit-ignore]');
    const label = (t, n = 28) => `"${t.replace(/\s+/g, ' ').slice(0, n)}"`;
    const name = el => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/)[0] : '');
    const sizes = new Set(), fams = new Set(), weights = new Set(); let minSize = 999, lowContrast = [], centeredLong = 0, longest = 0;
    const lines = [], outside = [], clipped = new Set(), uncheckable = new Set(), inReserved = new Set(); let minEdge = Infinity, edgeText = '';
    const zones = [];
    if (safe) { const [st, sr, sb, sl] = safe; if (st) zones.push([C.left, C.top, C.width, st]); if (sr) zones.push([C.right - sr, C.top, sr, C.height]); if (sb) zones.push([C.left, C.bottom - sb, C.width, sb]); if (sl) zones.push([C.left, C.top, sl, C.height]); }
    for (const [x, y, zw, zh] of keepout) zones.push([C.left + x, C.top + y, zw, zh]);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode, t = node.textContent.trim(); if (!t) continue;
      const el = node.parentElement, s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) continue;
      const fs = parseFloat(s.fontSize); sizes.add(Math.round(fs)); fams.add(s.fontFamily.split(',')[0].replace(/["']/g, '').trim()); weights.add(s.fontWeight);
      minSize = Math.min(minSize, fs);
      // Contrast against what is actually painted behind the text: sample the left, middle and right of the first line, keep the worst.
      const fg = parse(s.color), op = fg[3] ?? 1, r0 = document.createRange(); r0.selectNodeContents(node);
      const fr = r0.getClientRects()[0], pts = fr ? [[fr.left + 3, fr.top + fr.height / 2], [fr.left + fr.width / 2, fr.top + fr.height / 2], [fr.right - 3, fr.top + fr.height / 2]] : [];
      const under = ([x, y]) => { let img = false; for (const e of document.elementsFromPoint(x, y)) { if (e !== el && el.contains(e)) continue; const cs = getComputedStyle(e); if (cs.backgroundImage !== 'none' || /^(IMG|VIDEO|CANVAS)$/.test(e.tagName)) img = true; const c = parse(cs.backgroundColor); if (c && (c.length < 4 || c[3] > 0.5)) return [c, img]; } return [[255, 255, 255], img]; };
      const bgs = (pts.length ? pts.filter(([x, y]) => x >= 0 && y >= 0 && x < innerWidth && y < innerHeight).map(under) : []); if (!bgs.length) bgs.push([bgOf(el), false]);
      let cr = 99, onImage = false;
      for (const [bg, img] of bgs) { const fgm = op < 1 ? fg.slice(0, 3).map((v, i) => v * op + bg[i] * (1 - op)) : fg; const L1 = lum(fgm), L2 = lum(bg); const c0 = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); if (c0 < cr) cr = c0; onImage = onImage || img; }
      const large = fs >= 24 || (fs >= 18.66 && +s.fontWeight >= 700);
      if (onImage) uncheckable.add(label(t, 30));
      else if (cr < (large ? 3 : 4.5)) lowContrast.push(`${cr.toFixed(2)} ${label(t, 30)} ${Math.round(fs)}px`);
      if (s.textAlign === 'center' && t.length > 120) centeredLong++;
      const cpl = el.getBoundingClientRect().width / (fs * 0.5); if (t.length > 150) longest = Math.max(longest, Math.round(cpl));
      if (ignored(el)) continue;
      const rg = document.createRange(); rg.selectNodeContents(node);
      for (const lr of rg.getClientRects()) {
        if (lr.width < 2 || lr.height < 2) continue;
        lines.push({ r: lr, el, t });
        const d = fullPage ? Math.min(lr.left - C.left, C.right - lr.right) : Math.min(lr.left - C.left, C.right - lr.right, lr.top - C.top, C.bottom - lr.bottom); // scrolling pages: sides only
        if (d < -1) outside.push(`${Math.round(d)}px ${label(t)}`);
        if (d < minEdge) { minEdge = d; edgeText = t; }
        for (const [zx, zy, zw, zh] of zones) if (lr.right > zx + 1 && lr.left < zx + zw - 1 && lr.bottom > zy + 1 && lr.top < zy + zh - 1) inReserved.add(label(t));
      }
      // Clipped: part of a line hidden by a container with overflow other than visible (the canvas itself is covered by outsideCanvas).
      if (!el.closest('svg')) for (let a = el; a && a !== root && a !== document.body; a = a.parentElement) {
        const as = getComputedStyle(a); if (as.overflow === 'visible' && as.textOverflow !== 'ellipsis') continue;
        const A = a.getBoundingClientRect();
        if ([...rg.getClientRects()].some(lr => lr.right > A.right + 1 || lr.bottom > A.bottom + 1 || lr.left < A.left - 1 || lr.top < A.top - 1) || (as.textOverflow === 'ellipsis' && a.scrollWidth > a.clientWidth + 1)) clipped.add(`${label(t)} in ${name(a)}`);
        break;
      }
    }
    // Text lines overlapping other text lines (glyph area only).
    const textOverlap = new Set();
    for (let i = 0; i < lines.length; i++) for (let j = i + 1; j < lines.length; j++) {
      const A = lines[i], B = lines[j]; if (A.el === B.el || A.el.contains(B.el) || B.el.contains(A.el)) continue;
      const ia = A.r.height * 0.2, ib = B.r.height * 0.2;
      const ix = Math.min(A.r.right, B.r.right) - Math.max(A.r.left, B.r.left), iy = Math.min(A.r.bottom - ia, B.r.bottom - ib) - Math.max(A.r.top + ia, B.r.top + ib);
      if (ix > 2 && iy > 2) textOverlap.add(`${label(A.t, 18)} x ${label(B.t, 18)}`);
    }
    // Shapes covering text, lines/outlines crossing text, text straddling a shape's edge.
    const paints = (e, x, y) => {
      if (/^(IMG|VIDEO|CANVAS|PICTURE)$/.test(e.tagName)) return 'fill';
      if (e instanceof SVGElement) return e.tagName.toLowerCase() === 'svg' || e.tagName.toLowerCase() === 'g' ? null : 'stroke';
      const s = getComputedStyle(e), c = parse(s.backgroundColor);
      if ((c && (c.length < 4 || c[3] > 0.3)) || s.backgroundImage !== 'none') return 'fill';
      const bw = ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] !== 'none' ? parseFloat(s['border' + k + 'Width']) : 0);
      if (!bw.some(v => v > 0) || s.transform !== 'none') return null;
      const R = e.getBoundingClientRect();
      if (parseFloat(s.borderTopLeftRadius) >= Math.min(R.width, R.height) / 2 - 1) { // circle / ellipse outline
        const rx = R.width / 2, ry = R.height / 2, nx = (x - R.left - rx), ny = (y - R.top - ry), bwm = Math.max(...bw);
        const outer = (nx / rx) ** 2 + (ny / ry) ** 2, inner = (nx / Math.max(rx - bwm, 1)) ** 2 + (ny / Math.max(ry - bwm, 1)) ** 2;
        return outer <= 1 && inner >= 1 ? 'stroke' : null;
      }
      return (y - R.top < bw[0] || R.right - x < bw[1] || R.bottom - y < bw[2] || x - R.left < bw[3]) ? 'stroke' : null;
    };
    const covered = new Set(), crossed = new Set(), straddle = new Set();
    for (const L of lines) {
      if (L.el.closest('svg')) continue; // text drawn inside an SVG is artwork: judge it by eye
      const hits = new Map(), samples = [];
      for (let fx = 0.06; fx < 1; fx += 0.147) for (const fy of [0.3, 0.5, 0.7]) samples.push([L.r.left + L.r.width * fx, L.r.top + L.r.height * fy]);
      for (const [x, y] of samples) {
        if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) continue;
        // Walk the paint stack top-down; anything under an opaque fill (the text's own panel, the canvas) is hidden and ignored.
        let below = false;
        for (const e of document.elementsFromPoint(x, y)) {
          if (e === root || e.contains(root)) break;
          const mine = e === L.el || e.contains(L.el) || L.el.contains(e), kind = paints(e, x, y);
          if (mine) { below = true; if (kind === 'fill') break; continue; }
          if (!kind || ignored(e)) continue;
          const v = hits.get(e) || { above: !below, kind, n: 0 }; v.n++; hits.set(e, v);
          if (below && kind === 'fill') break;
        }
      }
      for (const [e, v] of hits) {
        if (v.above) covered.add(`${label(L.t, 22)} under ${name(e)}`);
        else if (v.kind === 'stroke') crossed.add(`${name(e)} crosses ${label(L.t, 22)}`);
        else if (v.n < samples.length * 0.85 && !e.contains(L.el)) straddle.add(`${label(L.t, 22)} half on ${name(e)}`);
      }
    }
    // How the content uses a fixed canvas (skipped for scrolling pages).
    let fill = null;
    if (!fullPage) {
      const media = [...root.querySelectorAll('img,svg,video,canvas,picture,[data-media]')].filter(e => !ignored(e) && !e.closest('svg svg')).map(e => e.getBoundingClientRect());
      const boxes = lines.map(l => l.r).concat(media).filter(r => r.width * r.height < 0.9 * C.width * C.height && r.bottom > C.top && r.top < C.bottom);
      if (boxes.length) {
        const iv = boxes.map(r => [Math.max(r.top, C.top), Math.min(r.bottom, C.bottom)]).sort((a, b) => a[0] - b[0]), merged = [iv[0].slice()];
        for (const [a, z] of iv.slice(1)) { const m = merged[merged.length - 1]; if (a <= m[1]) m[1] = Math.max(m[1], z); else merged.push([a, z]); }
        let gap = 0, gapAt = 0; for (let i = 1; i < merged.length; i++) if (merged[i][0] - merged[i - 1][1] > gap) { gap = merged[i][0] - merged[i - 1][1]; gapAt = merged[i - 1][1]; }
        const pct = v => +(v / C.height * 100).toFixed(1);
        fill = { topSpacePct: pct(merged[0][0] - C.top), bottomSpacePct: pct(C.bottom - merged[merged.length - 1][1]), largestEmptyBandPct: pct(gap), largestEmptyBandStartsAtPct: pct(gapAt - C.top) };
      }
    }
    // Dates written with a weekday: the weekday must match the date (catches invented sample dates too).
    const MONTHS = ['january','february','march','april','may','june','july','august','september','october','november','december'];
    const DAYS = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const mi = m => MONTHS.findIndex(x => x.startsWith(m.toLowerCase().slice(0, 3))), di = d => DAYS.findIndex(x => x.startsWith(d.toLowerCase().slice(0, 3)));
    const txt = root.innerText.replace(/\s+/g, ' '), wd = '(Mon|Tue|Tues|Wed|Thu|Thur|Thurs|Fri|Sat|Sun)[a-z]*\.?', mo = '(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?', dateMismatch = [];
    for (const [re, order] of [[new RegExp(`\\b${wd},? (\\d{1,2})(?:st|nd|rd|th)? ${mo},? (\\d{4})`, 'gi'), 'dmy'], [new RegExp(`\\b${wd},? ${mo} (\\d{1,2})(?:st|nd|rd|th)?,? (\\d{4})`, 'gi'), 'mdy']]) {
      for (const m of txt.matchAll(re)) {
        const [day, mon] = order === 'dmy' ? [+m[2], m[3]] : [+m[3], m[2]], dt = new Date(Date.UTC(+m[4], mi(mon), day));
        if (mi(mon) < 0 || dt.getUTCDate() !== day) { dateMismatch.push(`${label(m[0], 40)}: no such date`); continue; }
        if (dt.getUTCDay() !== di(m[1])) dateMismatch.push(`${label(m[0], 40)} is a ${DAYS[dt.getUTCDay()].replace(/^./, c => c.toUpperCase())}`);
      }
    }
    const report = {
      canvas: `${Math.round(C.width)}x${Math.round(C.height)}`,
      fontSizes: [...sizes].sort((a, b) => a - b), families: [...fams], weights: [...weights].sort(), minFontPx: minSize,
      lowContrastCount: lowContrast.length, lowContrast: lowContrast.slice(0, 8), centeredLongParagraphs: centeredLong, approxMaxCharsPerLine: longest,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      dateWeekdayMismatch: dateMismatch.slice(0, 6),
      fontsNotLoaded: [...fams].filter(f => !/^(serif|sans-serif|monospace|system-ui|cursive|fantasy|-apple-system)$/i.test(f) && !document.fonts.check(`16px "${f}"`)),
      contrastOnImageOrGradient: [...uncheckable].slice(0, 6), textInReservedZone: [...inReserved].slice(0, 6),
      outsideCanvas: outside.slice(0, 6), clipped: [...clipped].slice(0, 6), minEdgeDistancePct: +(minEdge / Math.min(C.width, C.height) * 100).toFixed(1), closestToEdge: edgeText.slice(0, 28),
      textOverlap: [...textOverlap].slice(0, 6), textCovered: [...covered].slice(0, 6), shapeCrossesText: [...crossed].slice(0, 6), textStraddlesShape: [...straddle].slice(0, 6), fill,
    };
    const warn = [];
    if (report.fontSizes.length > 6) warn.push(`${report.fontSizes.length} font sizes (aim for 4-6)`);
    if (report.families.length > 2) warn.push(`${report.families.length} typefaces`);
    if (report.lowContrastCount) warn.push(`${report.lowContrastCount} low-contrast text items`);
    if (uncheckable.size) warn.push(`${uncheckable.size} text items over an image or gradient: check contrast by eye`);
    if (inReserved.size) warn.push('text inside a reserved/safe zone');
    if (dateMismatch.length) warn.push('date and weekday do not match: ' + dateMismatch.join('; '));
    if (report.fontsNotLoaded.length) warn.push('font not loaded (fallback in use): ' + report.fontsNotLoaded.join(', '));
    if (outside.length) warn.push('text outside the canvas');
    if (clipped.size) warn.push('text clipped by its container');
    if (report.minEdgeDistancePct < 3 && !outside.length) warn.push(`text within ${report.minEdgeDistancePct}% of the edge`);
    if (textOverlap.size) warn.push('text overlapping text');
    if (covered.size) warn.push('text covered by a shape or image');
    if (crossed.size) warn.push('a line/outline/SVG crosses text');
    if (straddle.size) warn.push('text half on, half off a shape');
    if (fill && fill.largestEmptyBandPct > 18) warn.push(`empty band of ${fill.largestEmptyBandPct}% of the height: intended, or dead space?`);
    if (fill && fill.bottomSpacePct > 15) warn.push(`content ends ${fill.bottomSpacePct}% above the bottom: intended, or set too small?`);
    report.warnings = warn;
    return report;
  }, [flags.canvas || null, !!full && full !== 'false', flags.safe ? String(flags.safe).split(',').map(Number) : null, flags.keepout ? String(flags.keepout).split(';').map(k => k.split(',').map(Number)) : []]).catch(e => fail('audit failed: ' + e.message));
  r.failedLoads = [...new Set(failedLoads)].slice(0, 8);
  if (r.failedLoads.length) r.warnings.push('files failed to load: ' + r.failedLoads.length);
  const hard = r.outsideCanvas.length + r.clipped.length + r.textOverlap.length + r.textCovered.length + r.textInReservedZone.length + r.dateWeekdayMismatch.length + r.fontsNotLoaded.length + r.failedLoads.length;
  r.hardFaults = hard;
  console.log(JSON.stringify(r, null, 1));
  await b.close();
  process.exit(hard ? 1 : 0);
})();
