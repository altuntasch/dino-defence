// art/backgrounds/*.svg -> WebP (2 px / birim: 840x360 geniş harita -> 1680x720) (oyun arka planları ve ışık katmanları)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const DIR = path.resolve(__dirname, '..', 'art', 'backgrounds');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1680, height: 720 } });
  for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith('.svg'))) {
    let svg = fs.readFileSync(path.join(DIR, f), 'utf8');
    const [, vw, vh] = svg.match(/width="(\d+)" height="(\d+)"/), pw = Math.round(720 * vw / vh); // 2 px / harita birimi
    svg = svg.replace(/width="\d+" height="\d+"/, `width="${pw}" height="720"`);
    await p.setViewportSize({ width: pw, height: 720 });
    const png = path.join(DIR, f.replace('.svg', '.png'));
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await p.screenshot({ path: png, omitBackground: true });
    execFileSync('python3', ['-c', `from PIL import Image;im=Image.open('${png}');im.save('${png.replace('.png', '.webp')}',quality=82)`]);
    fs.unlinkSync(png);
    console.log('✓', f.replace('.svg', '.webp'));
  }
  await b.close();
})();
