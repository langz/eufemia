// Controlled environment: real component markup rendered from source + CSS compiled from the PR base (before) and head (after).
// usage: node shots.cjs <pr> <case> <targetSelector> <state:rest|hover> [theme]
const pw = require('<eufemia checkout>/node_modules/playwright');
const fs = require('fs');
const FFX = '<path to Playwright firefox-1564 (Firefox 158)>';
const [pr, cs, target, state = 'rest', theme = 'ui'] = process.argv.slice(2); const cssPr = process.env.CSSPR || pr;
const markup = JSON.parse(fs.readFileSync('markup.json', 'utf8'))[cs];
fs.mkdirSync('shots', { recursive: true });
const html = (css) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style>
<style>body{margin:0;padding:24px 32px;background:#fff} #case{display:inline-block;padding:8px} *{transition:none !important;animation:none !important}</style></head>
<body><div class="eufemia-theme eufemia-theme__${theme} eufemia-theme__color-scheme--light dnb-core-style"><div id="case">${markup}</div></div>
<script>/* same as Checkbox.tsx:192 (internalRef.current.indeterminate = indeterminate) for the two checkboxes rendered with indeterminate */ document.querySelectorAll('.dnb-checkbox__input:not([checked])').forEach(i => i.indeterminate = true)</script></body></html>`;
for (const side of ['before', 'after']) fs.writeFileSync(`shots/${pr}-${side}.html`, html(fs.readFileSync(`css/${cssPr}-${side}/${theme}.css`, 'utf8')));
(async () => {
  const meta = {};
  for (const e of ['chromium', 'firefox', 'webkit']) {
    const b = await pw[e].launch(e === 'firefox' ? { executablePath: FFX } : {});
    const p = await b.newPage({ deviceScaleFactor: 2, viewport: { width: 760, height: 400 } });
    for (const side of ['before', 'after']) {
      await p.goto('file://' + __dirname + `/shots/${pr}-${side}.html`);
      await p.evaluate(() => document.fonts.ready);
      await p.mouse.move(1, 1);
      const t = p.locator(target).first();
      if (state === 'hover') await t.hover();
      await p.waitForTimeout(300);
      const caseBox = await p.locator('#case').boundingBox();
      const tb = await t.boundingBox();
      const info = await t.evaluate((el) => { const c = getComputedStyle(el); return { boxShadow: c.boxShadow.slice(0, 120), bgImage: c.backgroundImage.slice(0, 80), deco: c.textDecorationLine + ' ' + c.textDecorationThickness, indeterminate: !!document.querySelector('input:indeterminate') }; });
      await p.screenshot({ path: `shots/${pr}-${e}-${side}-full.png`, clip: caseBox });
      const pad = 6; await p.screenshot({ path: `shots/${pr}-${e}-${side}-zoom.png`, clip: { x: tb.x - pad, y: tb.y - pad, width: tb.width + 2 * pad, height: tb.height + 2 * pad + (cs.match(/anchor|button|termdef/) ? 8 : 0) } });
      meta[`${e}-${side}`] = info;
    }
    await b.close();
  }
  fs.writeFileSync(`shots/${pr}-meta.json`, JSON.stringify(meta, null, 1));
  console.log(pr, 'done', JSON.stringify(meta['firefox-before']), '->', JSON.stringify(meta['firefox-after']));
})();
