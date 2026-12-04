// Generátor značky Málek Elektro — symbol „M-obvod“ + wordmark převedený do křivek.
// Spuštění: node tools/logo.mjs  → dist/assets/brand/*.svg
import opentype from 'opentype.js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist/assets/brand');
mkdirSync(out, { recursive: true });

const C = { ink: '#111820', paper: '#F4F5F0', volt: '#C5FA35' }; // Graphite / Off White / Electric Lime

const display = opentype.loadSync(join(root, 'tools/fonts/archivo-exp-800.ttf'));
const mono = opentype.loadSync(join(root, 'tools/fonts/jbmono-500.ttf'));

// Text → jedna cesta, s ručním prostrkáním (tracking v em)
function textPath(font, text, x, y, size, tracking = 0) {
  let cx = x; const parts = [];
  const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((g, i) => {
    parts.push(g.getPath(cx, y, size).toPathData(2));
    let adv = g.advanceWidth * size / font.unitsPerEm;
    if (i < glyphs.length - 1) adv += font.getKerningValue(g, glyphs[i + 1]) * size / font.unitsPerEm;
    cx += adv + tracking * size;
  });
  const full = font.getPath(text, x, y, size); // jen pro přibližnou šířku
  return { d: parts.join(''), width: cx - x - tracking * size, bbox: full.getBoundingBox() };
}

// Symbol: písmeno M jako jedna vodivá cesta (PCB routing 90°/45°),
// dvě svorky (pájecí body) na patách a odbočka ve středu s měděným uzlem.
function symbol(ink, accent, bg = 'none') {
  return `
    <path d="M10 46V14l22 22 22-22v32" fill="none" stroke="${ink}" stroke-width="6" stroke-linejoin="miter" stroke-miterlimit="10"/>
    <circle cx="10" cy="51" r="4" fill="${bg}" stroke="${ink}" stroke-width="3"/>
    <circle cx="54" cy="51" r="4" fill="${bg}" stroke="${ink}" stroke-width="3"/>
    <path d="M32 36v8" stroke="${ink}" stroke-width="6"/>
    <circle cx="32" cy="50" r="5.5" fill="${accent}" stroke="${ink}" stroke-width="2.5"/>`;
}

const svg = (vb, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}"><title>${title}</title>${body}\n</svg>\n`;

// --- samostatný symbol
writeFileSync(join(out, 'symbol.svg'), svg('0 0 64 64', symbol(C.ink, C.volt), 'Málek Elektro'));
writeFileSync(join(out, 'symbol-inverse.svg'), svg('0 0 64 64', symbol(C.paper, C.volt), 'Málek Elektro'));

// --- favicon (symbol v tmavém čtverci, zaoblení odpovídá rohům UI = 0, ostrý technický čtverec)
const fav = `<rect width="64" height="64" fill="${C.ink}"/><g transform="translate(4 2) scale(.875)">${symbol(C.paper, C.volt, C.ink)}</g>`;
writeFileSync(join(out, 'favicon.svg'), svg('0 0 64 64', fav, 'Málek Elektro'));

// --- horizontální logo
function horizontal(ink, accent, subc = ink) {
  const word = textPath(display, 'MÁLEK', 80, 46, 44, 0.02);
  const sub = textPath(mono, 'ELEKTRO', 82, 62.5, 12.5, 0.42);
  const w = Math.ceil(80 + Math.max(word.width, sub.width) + 4);
  const body = `<g>${symbol(ink, accent)}</g>
    <path d="${word.d}" fill="${ink}"/>
    <path d="${sub.d}" fill="${subc}"/>`;
  return { w, body };
}
for (const [name, ink, subc] of [['logo', C.ink, C.ink], ['logo-inverse', C.paper, C.volt]]) {
  const h = horizontal(ink, C.volt, subc);
  writeFileSync(join(out, `${name}.svg`), svg(`0 0 ${h.w} 64`, h.body, 'Málek Elektro'));
}

// --- vertikální (stacked) logo
function stacked(ink, accent, subc = ink) {
  const word = textPath(display, 'MÁLEK', 0, 0, 40, 0.02);
  const sub = textPath(mono, 'ELEKTRO', 0, 0, 12, 0.6);
  const W = Math.ceil(Math.max(word.width, 140)) + 8;
  const wx = (W - word.width) / 2, sx = (W - sub.width) / 2;
  const w2 = textPath(display, 'MÁLEK', wx, 124, 40, 0.02);
  const s2 = textPath(mono, 'ELEKTRO', sx, 146, 12, 0.6);
  const body = `<g transform="translate(${(W - 64) / 2} 0)">${symbol(ink, accent)}</g>
    <path d="${w2.d}" fill="${ink}"/><path d="${s2.d}" fill="${subc}"/>`;
  return { W, body };
}
for (const [name, ink, subc] of [['logo-stacked', C.ink, C.ink], ['logo-stacked-inverse', C.paper, C.volt]]) {
  const s = stacked(ink, C.volt, subc);
  writeFileSync(join(out, `${name}.svg`), svg(`0 0 ${s.W} 152`, s.body, 'Málek Elektro'));
}

// inline varianty pro web (currentColor → přebarvitelné přes CSS)
const h = horizontal('currentColor', 'var(--volt)', 'var(--logo-sub, currentColor)');
writeFileSync(join(root, 'src/logo-inline.json'), JSON.stringify({ w: h.w, body: h.body.replace(/\s+/g, ' ') }));
console.log('Logo hotové →', out);

// PNG ikony z faviconu
const sharp = (await import('sharp')).default;
const favBuf = Buffer.from(svg('0 0 64 64', fav, 'Málek Elektro'));
await sharp(favBuf, { density: 900 }).resize(512, 512).png().toFile(join(out, 'icon-512.png'));
await sharp(favBuf, { density: 400 }).resize(180, 180).png().toFile(join(out, 'apple-touch-icon.png'));
