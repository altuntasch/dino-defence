// Gardırop aksesuarlarını (art/cosmetics/*.svg) 2x PNG'ye çevirir. Çalıştır: python3 tools/art_cosmetics.py && node tools/render-cosmetics.cjs
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const DIR = path.resolve(__dirname, '..', 'art', 'cosmetics');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 256, height: 256 } });
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.svg'));
  for (const f of files) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8').replace('width="128" height="128"', 'width="256" height="256"');
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await p.screenshot({ path: path.join(DIR, f.replace('.svg', '.png')), omitBackground: true, clip: { x: 0, y: 0, width: 256, height: 256 } });
  }
  console.log(`✓ ${files.length} aksesuar PNG`); await b.close();
})();
