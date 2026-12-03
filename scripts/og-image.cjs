// Genera public/og.png (1200x630), public/favicon-32.png y public/apple-touch-icon.png.
// Uso: npm run build && node scripts/og-image.cjs   (requiere Playwright con Chromium)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const astro = path.join(root, 'dist', '_astro');
const font = (w) => path.join(astro, fs.readdirSync(astro).find((f) => f.startsWith(`outfit-latin-${w}-normal`) && f.endsWith('.woff2')));
const url = (p) => 'file://' + p;

const html = `<!doctype html><html><head><style>
@font-face{font-family:O;font-weight:800;src:url(${url(font(800))})}
@font-face{font-family:O;font-weight:600;src:url(${url(font(600))})}
html,body{margin:0}
.og{width:1200px;height:630px;background:#193251;position:relative;overflow:hidden;font-family:O}
.r1{position:absolute;right:-60px;bottom:-330px;width:640px;height:640px;border-radius:50%;border:34px solid #98C72B}
.r2{position:absolute;right:20px;bottom:-250px;width:480px;height:480px;border-radius:50%;background:#24456C}
.r3{position:absolute;left:-180px;top:-180px;width:360px;height:360px;border-radius:50%;border:2px solid rgba(255,255,255,.25)}
img{position:absolute;right:120px;bottom:0;height:600px}
h1{position:absolute;left:72px;top:140px;margin:0;color:#fff;font-weight:800;font-size:104px;line-height:.95;letter-spacing:-3px;width:620px}
h1 span{color:#98C72B}
.b{position:absolute;left:76px;bottom:64px;display:flex;align-items:center;gap:14px;color:#fff;font-weight:600;font-size:28px;line-height:1.1}
.b small{display:block;color:#D9E2EC;font-size:18px;letter-spacing:1.5px}
</style></head><body><div class="og"><div class="r3"></div><div class="r1"></div><div class="r2"></div>
<img src="${url(path.join(root, 'public/img/modelos/paulina-1600.webp'))}">
<h1>Economía, <span>tu mejor opción.</span></h1>
<div class="b"><svg width="54" height="54" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16.5" fill="none" stroke="#98C72B" stroke-width="5"/><path d="M12 24.5l5.5-5.5 4 3.5 7-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><div>Carrera de Economía<small>FCEE · UAGRM</small></div></div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const tmp = path.join(root, 'dist', 'og-src.html');
  fs.writeFileSync(tmp, html);
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(url(tmp));
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(root, 'public/og.png') });
  for (const [s, n] of [[32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
    const q = await b.newPage({ viewport: { width: s, height: s } });
    await q.setContent(`<style>html,body{margin:0}</style><img src="${url(path.join(root, 'public/favicon.svg'))}" style="width:${s}px;height:${s}px;display:block">`);
    await q.waitForTimeout(150);
    await q.screenshot({ path: path.join(root, 'public', n), omitBackground: true });
  }
  fs.unlinkSync(tmp);
  await b.close();
  console.log('og.png y favicons generados');
})();
