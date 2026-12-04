// Jednorázové přebarvení: měď → elektrická limetka, teplé tóny → chladné. node tools/recolor.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const f = 'src/assets/css/site.css';
let c = readFileSync(f, 'utf8');
const R = (a, b) => { if (!c.includes(a)) throw new Error('CSS chybí: ' + a); c = c.split(a).join(b); };

// tokeny
R(`  --ink: #0E1013;
  --ink-2: #171A1F;
  --ink-3: #23272E;
  --paper: #F4F2ED;
  --paper-2: #EAE7DF;
  --paper-3: #DDD9CF;
  --copper: #E4572E;
  --copper-2: #C8441E;
  --copper-soft: #F6D9CC;
  --steel: #6B7078;
  --line: rgba(14, 16, 19, .14);
  --line-inv: rgba(244, 242, 237, .16);`, `  --ink: #111820;           /* Graphite */
  --ink-2: #19222C;
  --ink-3: #26303B;
  --paper: #F4F5F0;         /* Off White */
  --paper-2: #E8EBE4;
  --paper-3: #D6DAD2;
  --volt: #C5FA35;          /* Electric Lime */
  --volt-2: #B2EA1A;
  --steel-grey: #89949E;    /* Steel Grey — linky, dekor */
  --steel: #5F6B76;         /* ocelová pro malý text (kontrast) */
  --text-2: #35404B;
  --line: rgba(17, 24, 32, .14);
  --line-inv: rgba(244, 245, 240, .16);`);
c = c.replace(/#3a3e45/gi, 'var(--text-2)').replace(/#2b2f35/gi, '#222B35');
c = c.replace(/rgba\(244, 242, 237,/g, 'rgba(244, 245, 240,').replace(/rgba\(14,16,19,/g, 'rgba(17,24,32,');

// globální
R(`:focus-visible { outline: 2px solid var(--copper); outline-offset: 3px; }
::selection { background: var(--copper); color: var(--paper); }`, `:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; box-shadow: 0 0 0 6px var(--volt); }
::selection { background: var(--volt); color: var(--ink); }
/* limetkový štítek pro čísla a značky na světlém pozadí */
.tag, .hero__spec span, .pcard__meta span:first-child, .principles__list dt .mono, .scard__num, .incl__list .mono, .rcard .mono, .pd__k, .field__item figcaption span, .acc__item[open] .acc__n {
  background: var(--volt); color: var(--ink) !important; padding: .12em .4em; align-self: start; justify-self: start; width: max-content; height: max-content; line-height: 1.3;
}
/* zvýrazňovač při hoveru (nadpisy na světlém pozadí) */
.hl-hover { background: linear-gradient(var(--volt), var(--volt)) 0 88% / 0 .34em no-repeat; transition: background-size .5s var(--ease); }`);
R('.btn--copper { --bg: var(--copper); --fg: #fff; }', '.btn--volt { --bg: var(--volt); --fg: var(--ink); }\n.btn--volt:hover { color: var(--paper); }');
R('height: 1.5px; background: var(--copper);', 'height: 3px; background: var(--volt);');
R('.hdr__tel:hover { color: var(--copper); }', '.hdr__tel:hover { background: var(--volt); }');
R('.mega__list a:hover { color: var(--copper);', '.mega__list a:hover { color: var(--volt);');
R('.mnav li a .mono { color: var(--copper);', '.mnav li a .mono { color: var(--volt);');
R('.hero__trace path { fill: none; stroke: var(--copper);', '.hero__trace path { fill: none; stroke: var(--ink);');
R('.hero__spec span { color: var(--copper); }', '');
R('.flow { fill: none; stroke: var(--copper);', '.flow { fill: none; stroke: var(--volt); filter: drop-shadow(0 0 6px rgba(197, 250, 53, .55));');
R('.ico { width: 2rem; height: 2rem; color: var(--copper); }', '.ico { width: 2rem; height: 2rem; color: var(--ink); }\n.svc__row:hover .ico, .rcard:hover .ico { color: var(--volt); }');
R('.circuit__diagram.is-in .circuit__node { background: var(--copper); border-color: var(--copper); }', '.circuit__diagram.is-in .circuit__node { background: var(--volt); border-color: var(--volt); box-shadow: 0 0 0 6px rgba(197, 250, 53, .18), 0 0 24px rgba(197, 250, 53, .6); }');
R('.circuit__steps .mono { color: var(--copper); }', '.circuit__steps .mono { color: var(--volt); }');
R('.pcard__meta span:first-child { color: var(--copper); }', '');
R('.principles__list dt .mono { color: var(--copper); padding-top: .35em; }', '.principles__list dt .mono { margin-top: .3em; }');
R('.acc__item[open] .acc__n { color: var(--copper); }', '');
R('.acc__item summary:hover .acc__q { color: var(--copper); }', '.acc__item summary:hover .acc__q { background: linear-gradient(var(--volt), var(--volt)) 0 90% / 100% .32em no-repeat; }');
R('.post:hover .post__title { color: var(--copper); }', '.post__title { background: linear-gradient(var(--volt), var(--volt)) 0 90% / 0 .32em no-repeat; display: inline; transition: background-size .5s var(--ease); }\n.post:hover .post__title { background-size: 100% .32em; }\n.post__title + .post__desc { margin-top: .9rem; }');
R('.cta__tel:hover .cta__num { color: var(--copper); }', '.cta__tel:hover .cta__num { color: var(--volt); }');
R('.ftr__list a:hover { color: var(--copper); }', '.ftr__list a:hover { color: var(--volt); }');
R('.ftr__bottom a:hover { color: var(--copper); }', '.ftr__bottom a:hover { color: var(--volt); }');
R('.phero__lead a { color: var(--copper); }', '.phero__lead a { background: linear-gradient(var(--volt), var(--volt)) 0 90% / 100% .35em no-repeat; font-weight: 600; }');
R('.crumbs a:hover { color: var(--copper); }', '.crumbs a:hover { background: var(--volt); color: var(--ink); }');
R('.scard__num { color: var(--copper); }', '');
R('.shero__num { color: var(--copper); }', '.shero__num { color: var(--ink); }');
R('.incl__list .mono { color: var(--copper); padding-top: .25em; }', '.incl__list .mono { margin-top: .15em; }');
R('background: var(--copper); border-radius: 50', 'background: var(--volt); border-radius: 50');
R('.rcard .mono { color: var(--copper); }', '');
R('.nextpage:hover .nextpage__title { color: var(--copper); }', '.nextpage__title { background: linear-gradient(var(--volt), var(--volt)) 0 88% / 0 .3em no-repeat; transition: background-size .6s var(--ease); justify-self: start; }\n.nextpage:hover .nextpage__title { background-size: 100% .3em; }');
R('.pd__k { color: var(--copper); margin: 0 0 1rem; }', '.pd__k { margin: 0 0 1rem; }');
R('.values__list .mono { color: var(--copper); }', '.values__list .mono { color: var(--volt); }');
R('.faq-page__nav a:hover, .faq-page__nav a.is-on { color: var(--copper); padding-left: .5rem; }', '.faq-page__nav a:hover, .faq-page__nav a.is-on { padding-left: .5rem; box-shadow: inset 4px 0 0 var(--volt); }');
R('.prose a { color: var(--copper); border-bottom: 1px solid; }', '.prose a { background: linear-gradient(var(--volt), var(--volt)) 0 90% / 100% .35em no-repeat; font-weight: 600; }');
R('.contact__list a:hover { color: var(--copper); }', '.contact__list a:hover { background: var(--volt); }');
R('.qf__steps li.is-done { color: var(--copper); }', '.qf__steps li.is-done { color: var(--ink); text-decoration: line-through; text-decoration-color: var(--volt-2); text-decoration-thickness: 3px; }');
R('width: 25%; background: var(--copper);', 'width: 25%; background: var(--volt);');
R('.choice input:checked + .choice__box { border-color: var(--copper); background: #fff; box-shadow: inset 4px 0 0 var(--copper); }', '.choice input:checked + .choice__box { border-color: var(--ink); background: #fff; box-shadow: inset 6px 0 0 var(--volt); }');
R('.chip input:focus-visible + span { outline: 2px solid var(--copper);', '.chip input:focus-visible + span { outline: 2px solid var(--ink);');
R('.field input:focus, .field textarea:focus { outline: none; border-color: var(--copper);', '.field input:focus, .field textarea:focus { outline: none; border-color: var(--ink); box-shadow: inset 0 -3px 0 var(--volt);');
R('.drop.is-over, .drop:hover { border-color: var(--copper);', '.drop.is-over, .drop:hover { border-color: var(--ink);');
R('accent-color: var(--copper);', 'accent-color: var(--ink);');
R('border-left: 4px solid var(--copper);', 'border-left: 6px solid var(--volt);');
R('.e404__sw { stroke: var(--copper) !important;', '.e404__sw { stroke: var(--ink) !important; stroke-width: 4 !important;');
R('.field__item figcaption span { color: var(--copper); }', '');
R('.qf__bar { height: 2px;', '.qf__bar { height: 4px;');
R('filter: grayscale(.15); transition: filter .5s;', 'transition: transform 1s var(--ease);');
R('.field__item:hover img { filter: none; }', '.field__item:hover img { transform: scale(1.03); }');
R('.chip input:checked + span { background: var(--ink); color: var(--paper); border-color: var(--ink); }', '.chip input:checked + span { background: var(--volt); color: var(--ink); border-color: var(--ink); }');
R('.filters button[aria-pressed="true"], .filters button:hover { background: var(--ink); color: var(--paper); border-color: var(--ink); }', '.filters button[aria-pressed="true"] { background: var(--volt); color: var(--ink); border-color: var(--ink); }\n.filters button:hover { border-color: var(--ink); }');
// staré schéma mapy pryč (rozbíjelo SVG Leafletu)
c = c.replace(/\.area__map svg \{[^}]*\}\n/, '').replace(/\.map__[^\n]*\n/g, '').replace(/\.area__map\.is-in \.map__pt[^\n]*\n/g, '').replace(/@keyframes ptIn[^\n]*\n/, '');
// mapa
R('.area__leaflet .leaflet-tile-pane { filter: grayscale(1) contrast(.92) brightness(1.04); }', '.area__leaflet .leaflet-tile-pane { filter: grayscale(1) contrast(1.08) brightness(1.02); }');
R('.map-lbl { background: none;', '.leaflet-tooltip.map-lbl { background: none;');
R('.map-lbl::before { display: none; }', '.leaflet-tooltip.map-lbl::before { display: none; }');
R('.map-lbl--main { font:', '.leaflet-tooltip.map-lbl--main { font:');
// tmavé sekce: jemná limetková záře
c += `
/* ───────── ELEKTRICKÉ AKCENTY (paleta Graphite / Electric Lime) ───────── */
.circuit::after, .cta::after { content: ''; position: absolute; width: 60vw; height: 60vw; right: -20vw; top: -30vw; background: radial-gradient(circle, rgba(197, 250, 53, .10), transparent 60%); pointer-events: none; }
.cta { isolation: isolate; }
.cta__grid { position: relative; z-index: 1; }
.svc__row::before { background: var(--ink); }
.svc__row:hover .svc__name { color: var(--volt); }
.ftr { --logo-sub: var(--volt); }
.hdr { --logo-sub: currentColor; }
.scard:hover { background: var(--ink); color: var(--paper); }
.scard:hover p { color: rgba(244, 245, 240, .7); }
.scard:hover .ico { color: var(--volt); }
.scard:hover .link { color: var(--volt); }
.rcard:hover h3 { color: var(--volt); }
.incl__for { background: var(--ink); box-shadow: inset 0 6px 0 var(--volt); }
.map-band__card { box-shadow: inset 6px 0 0 var(--volt); }
.article__aside { box-shadow: inset 0 6px 0 var(--volt); }
.hero__media::before { content: ''; position: absolute; left: 0; top: 0; width: 6px; height: 38%; background: var(--volt); z-index: 2; }
`;
writeFileSync(f, c);

// HTML šablony + JS
for (const file of ['src/layout.mjs', 'src/build.mjs']) {
  let t = readFileSync(file, 'utf8');
  t = t.split('btn--copper').join('btn--volt').split('var(--copper)').join('var(--volt)');
  writeFileSync(file, t);
}
let j = readFileSync('src/assets/js/site.js', 'utf8');
j = j.replace(`const ring = L.circle([clat, clng], { radius: r, color: '#E4572E', weight: 3, fillColor: '#E4572E', fillOpacity: .07 }).addTo(map);`,
  `L.circle([clat, clng], { radius: r, color: '#111820', weight: 7, opacity: .9, fill: false, interactive: false }).addTo(map);
    const ring = L.circle([clat, clng], { radius: r, color: '#C5FA35', weight: 4, fillColor: '#C5FA35', fillOpacity: .16, interactive: false }).addTo(map);`)
  .replace(`{ radius: 9, color: '#E4572E', weight: 2, fillColor: '#E4572E', fillOpacity: 1 }`, `{ radius: 10, color: '#111820', weight: 3, fillColor: '#C5FA35', fillOpacity: 1 }`)
  .replace(`{ radius: 4.5, color: '#0E1013', weight: 2, fillColor: '#F4F2ED', fillOpacity: 1 }`, `{ radius: 5, color: '#111820', weight: 2, fillColor: '#F4F5F0', fillOpacity: 1 }`);
writeFileSync('src/assets/js/site.js', j);
console.log('přebarveno');
