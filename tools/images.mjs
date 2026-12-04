// raw/*.png → dist/assets/img/<name>-{1600,900}.webp + kontaktní arch
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
const out = 'dist/assets/img'; mkdirSync(out, { recursive: true });
const files = readdirSync('raw').filter(f => f.endsWith('.png'));
const tiles = [];
for (const f of files) {
  const n = f.replace('.png', '');
  const img = sharp('raw/' + f);
  await img.clone().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${out}/${n}-2000.webp`);
  await img.clone().resize({ width: 900 }).webp({ quality: 74 }).toFile(`${out}/${n}-900.webp`);
  tiles.push({ n, buf: await img.clone().resize(400, 260, { fit: 'cover' }).png().toBuffer() });
}
const cols = 4, rows = Math.ceil(tiles.length / cols);
await sharp({ create: { width: cols * 410, height: rows * 270, channels: 3, background: '#222' } })
  .composite(tiles.map((t, i) => ({ input: t.buf, left: (i % cols) * 410, top: Math.floor(i / cols) * 270 })))
  .jpeg().toFile('raw/_contact.jpg');
console.log(tiles.map(t => t.n).join(', '));
