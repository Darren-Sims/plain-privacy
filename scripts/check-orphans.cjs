// Finds headings and paragraphs whose last line holds a single word (an orphan).
//
// Usage:
//   npx astro build && npx astro preview --port 4321 &
//   node scripts/check-orphans.cjs                      # all pages in dist/, at 1280px and 390px
//   node scripts/check-orphans.cjs /guides/some-page/   # one or more paths
//   BASE=http://localhost:4322 node scripts/check-orphans.cjs
//
// Exit code 1 if any orphans are found, so it can run in CI.
// Needs the 'playwright' package (the Chromium build it uses must be installed).

const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const BASE = process.env.BASE || 'http://localhost:4321';
const WIDTHS = [1280, 390];
const DIST = path.join(__dirname, '..', 'dist');

function allPaths() {
  const out = [];
  (function walk(dir) {
    for (const f of fs.readdirSync(dir)) {
      const p = path.join(dir, f);
      if (fs.statSync(p).isDirectory()) walk(p);
      else if (f === 'index.html') out.push('/' + path.relative(DIST, dir).split(path.sep).join('/') + (path.relative(DIST, dir) ? '/' : ''));
    }
  })(DIST);
  return out.sort();
}

// Runs in the browser. Groups each word by its visual line, then reports
// elements whose last line has only one word.
function scanInPage() {
  const results = [];
  for (const el of document.querySelectorAll('h1,h2,h3,p,li')) {
    if (el.closest('dialog, [hidden], footer, nav, header')) continue;
    const text = el.innerText.trim();
    if (!text || text.split(/\s+/).length < 3) continue;

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const words = [];
    let node;
    while ((node = walker.nextNode())) {
      const re = /\S+/g;
      let m;
      while ((m = re.exec(node.data))) {
        const r = document.createRange();
        r.setStart(node, m.index);
        r.setEnd(node, m.index + m[0].length);
        const rc = r.getBoundingClientRect();
        if (!rc.width) continue;
        words.push({ w: m[0], mid: (rc.top + rc.bottom) / 2 });
      }
    }

    const lines = [];
    for (const x of words.slice().sort((a, b) => a.mid - b.mid)) {
      const last = lines[lines.length - 1];
      if (last && Math.abs(x.mid - last.mid) < 8) last.words.push(x.w);
      else lines.push({ mid: x.mid, words: [x.w] });
    }
    if (lines.length < 2) continue;

    const lastLine = lines[lines.length - 1].words;
    if (lastLine.length !== 1) continue;

    // Document-order word before the orphan. If it is hyphenated (sign-in, second-hand),
    // the browser may have broken inside that compound, so flag it as "check by eye".
    const docWords = text.split(/\s+/);
    const orphan = docWords[docWords.length - 1];
    const before = docWords[docWords.length - 2] || '';
    results.push({
      tag: el.tagName,
      text,
      orphan,
      hyphenBefore: before.includes('-'),
      lastTwo: docWords.slice(-2).join(' '),
    });
  }
  return results;
}

(async () => {
  const paths = process.argv.slice(2).length ? process.argv.slice(2) : allPaths();
  const browser = await chromium.launch();
  const seen = new Map();

  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    for (const p of paths) {
      await page.goto(BASE + p, { waitUntil: 'load' });
      const found = await page.evaluate(scanInPage);
      for (const f of found) {
        if (f.text.includes('TODO')) continue; // unfinished placeholders are not copy problems
        const key = f.text;
        if (!seen.has(key)) seen.set(key, { ...f, widths: new Set(), paths: new Set() });
        seen.get(key).widths.add(width);
        seen.get(key).paths.add(p);
      }
    }
    await page.close();
  }
  await browser.close();

  const all = [...seen.values()];
  const real = all.filter((f) => !f.hyphenBefore);
  const hyphen = all.filter((f) => f.hyphenBefore);

  const fmt = (f) =>
    `  ${f.tag.padEnd(3)} [${[...f.widths].join('/')}px] ${[...f.paths].join(' ')}\n      "${f.lastTwo}"  ${f.text.slice(0, 100).replace(/\s+/g, ' ')}`;

  if (real.length) {
    console.log(`Orphans: ${real.length}`);
    console.log(real.map(fmt).join('\n'));
  } else {
    console.log('Orphans: none');
  }
  if (hyphen.length) {
    console.log(`\nCheck by eye (last word follows a hyphenated word, so the line may be a two-word break): ${hyphen.length}`);
    console.log(hyphen.map(fmt).join('\n'));
  }
  process.exit(real.length ? 1 : 0);
})();
