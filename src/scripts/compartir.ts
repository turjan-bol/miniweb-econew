/**
 * Genera la imagen vertical 1080x1920 del resultado del test para historias
 * y la comparte (o la descarga si el navegador no permite compartir archivos).
 */
const NAVY = '#193251', LIME = '#A1C945', WHITE = '#FFFFFF', MIST = '#D9E2EC';

function loadImg(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const i = new Image();
    i.onload = () => res(i);
    i.onerror = rej;
    i.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxW: number) {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}

export async function dibujarResultado(nombre: string, sector: string) {
  await Promise.all(['800 120px Outfit', '600 48px Outfit', '400 40px Outfit'].map((f) => document.fonts.load(f)));
  const c = document.createElement('canvas');
  c.width = 1080; c.height = 1920;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = NAVY; ctx.fillRect(0, 0, 1080, 1920);

  // Anillos de marca
  const ring = (x: number, y: number, r: number, w: number, color: string) => {
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.lineWidth = w; ctx.strokeStyle = color; ctx.stroke();
  };
  ring(1000, 120, 330, 34, LIME);
  ring(1000, 120, 420, 3, 'rgba(255,255,255,0.25)');
  ring(700, 1960, 520, 40, LIME);
  ctx.beginPath(); ctx.arc(700, 1960, 430, 0, Math.PI * 2); ctx.fillStyle = '#24456C'; ctx.fill();

  try {
    const img = await loadImg('/img/modelos/brenda-pantoja-1600.webp');
    const h = 1000, w = (img.width / img.height) * h;
    ctx.drawImage(img, 700 - w / 2, 1920 - h, w, h);
  } catch { /* sin foto también funciona */ }

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = LIME; ctx.font = '600 48px Outfit';
  ctx.fillText('Tu perfil', 90, 300);

  ctx.fillStyle = WHITE; ctx.font = '800 128px Outfit';
  const lines = wrap(ctx, nombre, 900);
  lines.forEach((l, i) => ctx.fillText(l, 84, 440 + i * 128));
  let y = 440 + (lines.length - 1) * 128 + 90;

  ctx.font = '700 44px Outfit';
  const pw = ctx.measureText(sector).width + 64;
  ctx.fillStyle = LIME;
  ctx.beginPath(); ctx.roundRect(90, y - 2, pw, 76, 38); ctx.fill();
  ctx.fillStyle = NAVY; ctx.fillText(sector, 122, y + 52);
  y += 160;

  ctx.fillStyle = WHITE; ctx.font = '800 60px Outfit';
  ctx.fillText('Con Economía Vos Podés.', 90, y);

  // Pie: llamado a hacer el test
  ctx.fillStyle = 'rgba(16,34,58,0.92)';
  ctx.beginPath(); ctx.roundRect(90, 1680, 900, 140, 70); ctx.fill();
  ctx.fillStyle = MIST; ctx.font = '400 40px Outfit';
  ctx.textAlign = 'center';
  ctx.fillText('Haz el test en', 540, 1740);
  ctx.fillStyle = LIME; ctx.font = '700 46px Outfit';
  ctx.fillText(location.host, 540, 1796);
  ctx.textAlign = 'left';

  return new Promise<Blob>((res) => c.toBlob((b) => res(b!), 'image/png'));
}

export async function compartirResultado(nombre: string, sector: string): Promise<'share' | 'descarga'> {
  const blob = await dibujarResultado(nombre, sector);
  const file = new File([blob], 'mi-perfil-economia.png', { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: nombre, text: `Me salió ${nombre}. Haz el test en ${location.host}` });
      return 'share';
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return 'share';
    }
  }
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: file.name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'descarga';
}
