// art/backgrounds/*.svg -> 1280x720 WebP (oyun arka planları ve ışık katmanları)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { chromium } = require('playwright');
const DIR = path.resolve(__dirname, '..', 'art', 'backgrounds');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith('.svg'))) {
    const svg = fs.readFileSync(path.join(DIR, f), 'utf8').replace(/width="\d+" height="\d+"/, 'width="1280" height="720"');
    const png = path.join(DIR, f.replace('.svg', '.png'));
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await p.screenshot({ path: png, omitBackground: true });
    execFileSync('python3', ['-c', `from PIL import Image;im=Image.open('${png}');im.save('${png.replace('.png', '.webp')}',quality=82)`]);
    fs.unlinkSync(png);
    console.log('✓', f.replace('.svg', '.webp'));
  }
  await b.close();
})();
