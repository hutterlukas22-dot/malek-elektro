// Značka Málek Elektro — zdrojové soubory od grafika v brand/, odtud do dist/assets/brand + inline verze pro web.
// Spuštění: node tools/logo.mjs
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'brand');
const out = join(root, 'dist/assets/brand');
mkdirSync(out, { recursive: true });

const INK = '#111820';
const read = f => readFileSync(join(src, f), 'utf8');
const strip = s => s.replace(/ id="[^"]*"| data-name="[^"]*"/g, '');
// čisté SVG: bez XML hlavičky a id z Illustratoru, s titulkem
const clean = s => strip(s.replace(/<\?xml[^>]*>\s*/, ''))
  .replace('<svg ', '<svg role="img" aria-label="Málek Elektro" ').replace(/(<svg[^>]*>)/, '$1<title>Málek Elektro</title>');
const inner = s => strip(s.replace(/[\s\S]*?<\/defs>/, '').replace(/<\/svg>\s*$/, ''));

// web: dist/assets/brand/{logo,logo-inverse,symbol,symbol-inverse}.svg
const files = { 'logo.svg': 'malek-elektro-logo.svg', 'logo-inverse.svg': 'malek-elektro-logo-inverzni.svg', 'symbol.svg': 'malek-elektro-symbol.svg', 'symbol-inverse.svg': 'malek-elektro-symbol-inverzni.svg' };
for (const [to, from] of Object.entries(files)) writeFileSync(join(out, to), clean(read(from)));
for (const old of ['logo-stacked.svg', 'logo-stacked-inverse.svg']) if (existsSync(join(out, old))) rmSync(join(out, old));

// inline varianty: tmavé tvary = currentColor, limetkové = var(--logo-acc)
const inline = f => {
  const s = read(f);
  return {
    vb: s.match(/viewBox="([^"]+)"/)[1],
    body: inner(s).replace(/class="cls-1"/g, 'fill="var(--logo-acc, #96ba13)"').replace(/class="cls-2"/g, 'fill="currentColor"').replace(/\s+/g, ' ').trim(),
  };
};
writeFileSync(join(root, 'src/logo-inline.json'), JSON.stringify({ logo: inline('malek-elektro-logo.svg'), symbol: inline('malek-elektro-symbol.svg') }));

// favicon: inverzní symbol v grafitovém čtverci
const inv = read('malek-elektro-symbol-inverzni.svg');
const [, , sw, sh] = inv.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
const k = 48 / sw, tx = (64 - sw * k) / 2, ty = (64 - sh * k) / 2;
const favBody = inner(inv).replace(/class="cls-1"/g, 'fill="#c5fa35"').replace(/class="cls-2"/g, 'fill="#f4f5f0"');
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Málek Elektro"><title>Málek Elektro</title><rect width="64" height="64" fill="${INK}"/><g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)}) scale(${k.toFixed(4)})">${favBody}</g></svg>\n`;
writeFileSync(join(out, 'favicon.svg'), fav);
await sharp(Buffer.from(fav), { density: 900 }).resize(512, 512).png().toFile(join(out, 'icon-512.png'));
await sharp(Buffer.from(fav), { density: 400 }).resize(180, 180).png().toFile(join(out, 'apple-touch-icon.png'));
console.log('Logo hotové →', out);
