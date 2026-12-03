// Revisa las páginas generadas (dist/) contra las reglas de contenido de PRODUCT.md.
// Uso: npm run build && npm run check:copy
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) walk(p);
  else if (p.endsWith('.html')) files.push(p);
});
walk('dist');

const reglas = [
  [/—/g, 'guion largo (raya)'],
  [/–/g, 'guion medio'],
  [/arancel/gi, '"arancel"'],
  [/precio de la carrera/gi, '"precio de la carrera"'],
  [/versatilidad/gi, '"versatilidad"'],
  [/\b(observatorio|laboratorio de IA|wifi)\b/gi, 'algo que no existe hoy'],
];

let fallas = 0;
for (const f of files) {
  // solo el texto visible y atributos de texto, sin scripts ni estilos
  const html = readFileSync(f, 'utf8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  for (const [re, nombre] of reglas) {
    const m = html.match(re);
    if (m) { fallas++; console.log(`✗ ${f}: ${nombre} (${m.length})`); }
  }
}
console.log(fallas ? `\n${fallas} problema(s) en ${files.length} páginas.` : `✓ ${files.length} páginas sin problemas de copy.`);
process.exit(fallas ? 1 : 0);
