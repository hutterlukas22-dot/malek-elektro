// Brno + tým tří OSVČ + oprávnění TIČR. node tools/brno-ticr.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const edit = (f, pairs) => { let t = readFileSync(f, 'utf8'); for (const [a, b] of pairs) { if (!t.includes(a)) throw new Error(f + ' chybí: ' + a.slice(0, 80)); t = t.split(a).join(b); } writeFileSync(f, t); };

edit('src/data.mjs', [
  [`  area: ['Břeclav', 'Poštorná',`, `  area: ['Břeclav', 'Brno', 'Poštorná',`],
  [`{ q: 'V jaké oblasti působíte?', a: 'Sídlíme v Břeclavi a pracujeme především na Břeclavsku — v Břeclavi, Mikulově, Valticích, Lednici, Podivíně, Hustopečích, Hodoníně a okolních obcích. U větších zakázek se domluvíme i na vzdálenějších místech.', cat: 'Cena a termíny' },`,
   `{ q: 'V jaké oblasti působíte?', a: 'Sídlíme v Břeclavi a pracujeme na Břeclavsku i v Brně a okolí — v Břeclavi, Mikulově, Valticích, Lednici, Podivíně, Hustopečích, Hodoníně a okolních obcích. U větších zakázek se domluvíme i na vzdálenějších místech.', cat: 'Cena a termíny' },
  { q: 'Kolik vás je?', a: 'Jsme tři elektrikáři. Každý pracuje samostatně na vlastní živnostenský list (OSVČ) a na větších zakázkách spolupracujeme. Na každé zakázce se domlouváte s jedním konkrétním elektrikářem, který za ni odpovídá.', cat: 'Cena a termíny' },`],
]);

const certDl = `<dl class="cert__dl mono">
        <div><dt>Vydala</dt><dd>Technická inspekce České republiky</dd></div>
        <div><dt>Ev. č.</dt><dd>12468/25/EZ-M,O-E2A</dd></div>
        <div><dt>Držitel</dt><dd>Jiří Málek, IČ 23648139</dd></div>
        <div><dt>Rozsah</dt><dd>Montáž a opravy vyhrazených elektrických zařízení, třída E2A</dd></div>
        <div><dt>Platnost</dt><dd>10 let, rozhodnutí z 10. 11. 2025</dd></div>
      </dl>`;
edit('src/layout.mjs', [
  [`<p class="ftr__claim">Elektroinstalace, rozvaděče, projekce DSPS a revize. Břeclav a jižní Morava.</p>`, `<p class="ftr__claim">Elektroinstalace, rozvaděče, projekce DSPS a revize. Břeclav, Brno a jižní Morava.</p>`],
  [`<li>Působnost: Břeclavsko, Mikulovsko, Hodonínsko</li></ul></div>`, `<li>Působnost: Břeclavsko, Brno a okolí</li><li><a href="\${c.u('o-nas/')}#opravneni">Oprávnění TIČR 12468/25/EZ-M,O-E2A</a></li></ul></div>`],
]);
let L = readFileSync('src/layout.mjs', 'utf8');
L += `
// Oprávnění TIČR — blok na dobře viditelném místě (úvod, O nás)
export const certBlock = (c, { id = 'opravneni' } = {}) => \`<section class="cert" id="\${id}">
  <div class="cert__in wrap">
    <div class="cert__text" data-reveal>
      <p class="label">Oprávnění / TIČR</p>
      <h2 class="sec-title">Oprávnění k montáži a opravám vyhrazených elektrických zařízení</h2>
      <p class="cert__lead">Odbornou způsobilost ověřila Technická inspekce ČR. Oprávnění třídy E2A pokrývá zařízení do 1 kV střídavého a 1,5 kV stejnosměrného napětí včetně hromosvodů — tedy běžné elektroinstalace domů, bytů i firem.</p>
      ${certDl}
      <a class="link" href="\${c.u('assets/img/ticr-opravneni-1200.webp')}" target="_blank" rel="noopener">Zobrazit rozhodnutí o oprávnění \${arrow()}</a>
    </div>
    <a class="cert__doc" href="\${c.u('assets/img/ticr-opravneni-1200.webp')}" target="_blank" rel="noopener" data-reveal aria-label="Rozhodnutí TIČR o vydání oprávnění, zvětšit">
      <img src="\${c.u('assets/img/ticr-opravneni-600.webp')}" srcset="\${c.u('assets/img/ticr-opravneni-600.webp')} 600w, \${c.u('assets/img/ticr-opravneni-1200.webp')} 1200w" sizes="(min-width: 960px) 30vw, 80vw" alt="Rozhodnutí Technické inspekce ČR o vydání oprávnění pro Jiřího Málka, ev. č. 12468/25/EZ-M,O-E2A" loading="lazy" decoding="async">
      <span class="cert__seal mono">TIČR / E2A</span>
    </a>
  </div>
</section>\`;
`;
writeFileSync('src/layout.mjs', L);

edit('src/build.mjs', [
  [`business, symbolSvg, stepIcon } from './layout.mjs'`, `business, symbolSvg, stepIcon, certBlock } from './layout.mjs'`],
  [`<p class="label hero__label" data-reveal>Elektrikář / Břeclav a jižní Morava</p>`, `<p class="label hero__label" data-reveal>Elektrikáři / Břeclav, Brno a jižní Morava</p>`],
  [`Pro rodinné domy, byty a rekonstrukce na Břeclavsku.</p>`, `Pro rodinné domy, byty a rekonstrukce na Břeclavsku a v Brně.</p>
    <a class="hero__cert mono" href="#opravneni" data-reveal><span>TIČR</span>Oprávnění k montáži a opravám VTZ, ev. č. 12468/25/EZ-M,O-E2A</a>`],
  [`<p>Málek Elektro je elektroinstalační firma <strong>\${company.person}a</strong> z Břeclavi. Navrhujeme,`, `<p>Málek Elektro je elektroinstalační firma <strong>\${company.person}a</strong> z Břeclavi. Jsme tři elektrikáři, každý samostatně jako OSVČ, a pracujeme na Břeclavsku i v Brně. Navrhujeme,`],
  [`<h2 class="sec-title">Břeclav<br>a okolí</h2>`, `<h2 class="sec-title">Břeclav, Brno<br>a okolí</h2>`],
  [`<p class="area__lead">Sídlíme v Břeclavi a pracujeme především na Břeclavsku, Mikulovsku a Hodonínsku. Jsme blízko, takže na prohlídku i opravu přijedeme rychle.</p>`, `<p class="area__lead">Sídlíme v Břeclavi a pracujeme na Břeclavsku, Mikulovsku a Hodonínsku i v Brně a okolí. Jsme blízko, takže na prohlídku i opravu přijedeme rychle.</p>`],
  [`aria-label="Mapa oblasti působnosti Málek Elektro kolem Břeclavi"`, `aria-label="Mapa oblasti působnosti Málek Elektro kolem Břeclavi a Brna"`],
  [`['Hodonín', 48.8489, 17.1324]])}'
      data-circle="48.832,16.885,23500"></div>
    <figcaption class="mono">Okruh působnosti / cca 25 km kolem Břeclavi</figcaption>`, `['Hodonín', 48.8489, 17.1324], ['Brno', 49.1951, 16.6068, 1]])}'
      data-circles='[[48.832,16.885,23500],[49.195,16.607,14000]]'></div>
    <figcaption class="mono">Okruhy působnosti / Břeclavsko a Brno s okolím</figcaption>`],
  [`Jiří Málek, elektrikář z Břeclavi.`, `Jiří Málek a tým elektrikářů z Břeclavi, působíme i v Brně.`],
  [`<p class="statement__text statement__text--sm" data-split>Málek Elektro vede \${company.person} z Břeclavi. Firma`, `<p class="statement__text statement__text--sm" data-split>Málek Elektro vede \${company.person} z Břeclavi. Firma`],
  [`Zákazník má jednoho člověka, který odpovídá za celek.</p>`, `Zákazník má jednoho člověka, který odpovídá za celek.</p>
    <p>Jsme tři elektrikáři. Každý pracuje samostatně na vlastní živnostenský list (OSVČ), na větších zakázkách spolupracujeme. Působíme na Břeclavsku i v Brně a okolí.</p>`],
  [`<div><dt>Působnost</dt><dd>Břeclavsko, Mikulovsko, Hodonínsko</dd></div>`, `<div><dt>Působnost</dt><dd>Břeclavsko, Mikulovsko, Hodonínsko, Brno a okolí</dd></div>
    <div><dt>Tým</dt><dd>3 elektrikáři, každý samostatně jako OSVČ</dd></div>
    <div><dt>Oprávnění</dt><dd>TIČR 12468/25/EZ-M,O-E2A</dd></div>`],
]);
// vložit blok oprávnění: úvod za sekci Přístup, O nás za fakta
let B = readFileSync('src/build.mjs', 'utf8');
const homeAnchor = `    <a class="link" href="\${c.u('o-nas/')}">Více o nás \${arrow()}</a>
  </div>
</section>`;
if (!B.includes(homeAnchor)) throw new Error('home anchor');
B = B.replace(homeAnchor, homeAnchor + '\n${certBlock(c)}');
const aboutAnchor = `  <figure class="facts__img" data-reveal>`;
const i = B.indexOf(aboutAnchor); const j = B.indexOf('</section>', i) + '</section>'.length;
B = B.slice(0, j) + '\n${certBlock(c)}' + B.slice(j);
writeFileSync('src/build.mjs', B);

edit('src/assets/js/site.js', [
  [`const L = window.L, pts = JSON.parse(el.dataset.points), [clat, clng, r] = el.dataset.circle.split(',').map(Number);
    const map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([clat, clng], 10);`,
   `const L = window.L, pts = JSON.parse(el.dataset.points), circles = JSON.parse(el.dataset.circles);
    const map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView([circles[0][0], circles[0][1]], 9);`],
  [`L.circle([clat, clng], { radius: r, color: '#111820', weight: 7, opacity: .9, fill: false, interactive: false }).addTo(map);
    const ring = L.circle([clat, clng], { radius: r, color: '#C5FA35', weight: 4, fillColor: '#C5FA35', fillOpacity: .16, interactive: false }).addTo(map);`,
   `let bounds;
    circles.forEach(([clat, clng, r]) => {
      L.circle([clat, clng], { radius: r, color: '#111820', weight: 7, opacity: .9, fill: false, interactive: false }).addTo(map);
      const ring = L.circle([clat, clng], { radius: r, color: '#C5FA35', weight: 4, fillColor: '#C5FA35', fillOpacity: .16, interactive: false }).addTo(map);
      bounds = bounds ? bounds.extend(ring.getBounds()) : L.latLngBounds(ring.getBounds().getSouthWest(), ring.getBounds().getNorthEast());
    });`],
  [`map.fitBounds(ring.getBounds(), { padding: [12, 12] });
    addEventListener('resize', () => map.fitBounds(ring.getBounds(), { padding: [12, 12] }));`,
   `map.fitBounds(bounds, { padding: [12, 12] });
    addEventListener('resize', () => map.fitBounds(bounds, { padding: [12, 12] }));`],
]);

let css = readFileSync('src/assets/css/site.css', 'utf8');
css += `
/* Oprávnění TIČR */
.hero__cert { display: inline-flex; align-items: center; gap: .7rem; margin-top: 1.4rem; color: var(--text-2); font-size: .74rem; line-height: 1.4; max-width: 46ch; }
.hero__cert span { background: var(--ink); color: var(--volt); padding: .3em .55em; font-weight: 600; letter-spacing: .06em; flex: none; }
.hero__cert:hover { color: var(--ink); }
.cert { background: var(--paper-2); padding-block: var(--sec); border-top: 1px solid var(--line); }
.cert__in { display: grid; grid-template-columns: repeat(12, 1fr); gap: var(--gut); align-items: center; }
.cert__text { grid-column: 1 / 7; }
.cert__text .sec-title { max-width: 22ch; }
.cert__lead { color: var(--text-2); max-width: 52ch; margin: 1.2rem 0 1.6rem; }
.cert__dl { margin: 0 0 1.8rem; font-size: .8rem; border-top: 1px solid var(--line); }
.cert__dl div { display: grid; grid-template-columns: 7rem 1fr; gap: 1rem; padding: .7rem 0; border-bottom: 1px solid var(--line); }
.cert__dl dt { color: var(--steel); text-transform: uppercase; letter-spacing: .08em; font-size: .7rem; padding-top: .1em; }
.cert__dl dd { margin: 0; color: var(--ink); }
.cert__doc { grid-column: 8 / 12; position: relative; display: block; background: #fff; box-shadow: 0 1px 0 var(--line), 0 24px 60px -24px rgba(17, 24, 32, .35); transform: rotate(-1.5deg); transition: transform .6s var(--ease), box-shadow .6s var(--ease); }
.cert__doc img { width: 100%; height: auto; display: block; }
.cert__doc:hover { transform: rotate(0) translateY(-4px); box-shadow: 0 1px 0 var(--line), 0 34px 70px -24px rgba(17, 24, 32, .45); }
.cert__seal { position: absolute; right: -14px; top: 24px; background: var(--volt); color: var(--ink); padding: .45em .75em; font-weight: 600; letter-spacing: .08em; box-shadow: 0 0 0 2px var(--ink); }
@media (max-width: 960px) {
  .cert__in { grid-template-columns: 1fr; }
  .cert__text, .cert__doc { grid-column: 1; }
  .cert__doc { max-width: 420px; margin-top: 1rem; }
  .cert__seal { right: 8px; }
}
`;
writeFileSync('src/assets/css/site.css', css);
console.log('hotovo');
