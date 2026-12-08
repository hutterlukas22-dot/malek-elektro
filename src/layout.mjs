// Sdílené části stránek: hlavička, patička, SEO hlava, obrázky, ikony
import { readFileSync } from 'node:fs';
import { company, services, nav } from './data.mjs';

const logo = JSON.parse(readFileSync(new URL('./logo-inline.json', import.meta.url), 'utf8'));
export const VERSION = '9';

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Relativní odkazy → web funguje v kořeni domény i v podsložce (GitHub Pages)
export function ctx(path) {
  const depth = path.split('/').filter(Boolean).length;
  const pre = depth ? '../'.repeat(depth) : '';
  return { path, u: p => pre + p };
}

export function logoSvg(cls = 'logo') {
  return `<svg class="${cls}" viewBox="${logo.logo.vb}" aria-hidden="true">${logo.logo.body}</svg>`;
}
export const symbolSvg = (cls = 'sym') => `<svg class="${cls}" viewBox="${logo.symbol.vb}" aria-hidden="true">${logo.symbol.body}</svg>`;

export function pic(c, name, alt, { cls = '', sizes = '100vw', eager = false } = {}) {
  const b = c.u(`assets/img/${name}`);
  return `<img class="${cls}" src="${b}-2000.webp" srcset="${b}-900.webp 900w, ${b}-2000.webp 2000w" sizes="${sizes}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

// Ikony = značky z elektrotechnických schémat, kresleno na mřížce 32 px
const I = {
  'elektroinstalace-rodinne-domy-byty': '<path d="M4 15 16 5l12 10M7 13v14h18V13"/><path d="M12 27v-7h8v7"/><circle cx="16" cy="15" r="1.6" fill="currentColor" stroke="none"/>',
  'rekonstrukce-elektroinstalace': '<path d="M3 11h10l4-5M17 6h12M3 21h12M19 21h10"/><path d="m15 18 6 6M21 18l-6 6"/><circle cx="3" cy="11" r="1.6"/><circle cx="29" cy="21" r="1.6"/>',
  rozvadece: '<rect x="5" y="4" width="22" height="24"/><path d="M5 12h22M5 20h22M10 7v3M14 7v3M18 7v3M10 15v3M14 15v3M22 15v3M10 23v3"/>',
  'opravy-elektroinstalace': '<path d="M2 16h6l3-8 5 16 4-12 2 4h8"/><circle cx="30" cy="16" r="1.6"/>',
  'zasuvky-vypinace-osvetleni': '<circle cx="16" cy="14" r="8"/><path d="m10.3 8.3 11.4 11.4M21.7 8.3 10.3 19.7M16 22v7M12 29h8"/>',
  'projektova-dokumentace-dsps': '<path d="M7 3h13l6 6v20H7z"/><path d="M20 3v6h6M11 15h11M11 19h11M11 23h7"/>',
  'revize-elektroinstalace': '<circle cx="16" cy="16" r="12"/><path d="m10 16.5 4 4 8-9"/>',
};
export const icon = slug => `<svg class="ico" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true">${I[slug] || ''}</svg>`;
export const arrow = (cls = 'arr') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>`;

export function head(c, { title, desc, ogImg = 'r-elektromerovy-rozvadec', type = 'website', schema = [], noindex = false }) {
  const canonical = company.domain + '/' + c.path;
  const full = title.includes('Málek') ? title : `${title} | Málek Elektro`;
  return `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${type}">
<meta property="og:locale" content="cs_CZ">
<meta property="og:site_name" content="Málek Elektro">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${company.domain}/assets/img/${ogImg}-2000.webp">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#111820">
<link rel="icon" href="${c.u('assets/brand/favicon.svg')}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${c.u('assets/brand/apple-touch-icon.png')}">
<link rel="manifest" href="${c.u('site.webmanifest')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${c.u('assets/css/site.css')}?v=${VERSION}">
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>`;
}

export function header(c, active = '') {
  const megaItems = services.map(s => `<li><a href="${c.u(`sluzby/${s.slug}/`)}" data-preview="${c.u(`assets/img/${s.img}-900.webp`)}">${icon(s.slug)}<span>${s.name}</span>${arrow()}</a></li>`).join('');
  const links = nav.map(n => {
    const cur = active && n.href.startsWith(active) ? ' aria-current="page"' : '';
    if (!n.mega) return `<li><a href="${c.u(n.href)}"${cur}>${n.label}</a></li>`;
    return `<li class="has-mega"><a href="${c.u(n.href)}"${cur} aria-haspopup="true">${n.label}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></a>
      <div class="mega" role="region" aria-label="Služby">
        <div class="mega__inner">
          <div class="mega__intro"><p class="label">Služby / 07</p><p class="mega__claim">Celý obvod pod jednou střechou. Od projektu přes montáž po revizní zprávu.</p><a class="link" href="${c.u('sluzby/')}">Přehled služeb ${arrow()}</a></div>
          <ul class="mega__list">${megaItems}</ul>
          <figure class="mega__preview"><img src="${c.u(`assets/img/${services[0].img}-900.webp`)}" alt="" loading="lazy"></figure>
        </div>
      </div></li>`;
  }).join('');
  return `<a class="skip" href="#obsah">Přeskočit na obsah</a>
<header class="hdr" data-hdr>
  <div class="hdr__bar">
    <a class="hdr__logo" href="${c.u('')}" aria-label="Málek Elektro — úvod">${logoSvg()}</a>
    <nav class="hdr__nav" aria-label="Hlavní navigace"><ul>${links}</ul></nav>
    <div class="hdr__cta">
      <a class="hdr__tel mono" href="${company.phoneHref}">${company.phone}</a>
      <a class="btn btn--volt btn--sm" href="${c.u('kontakt/')}#poptavka">Poptávka</a>
      <button class="burger" type="button" aria-expanded="false" aria-controls="mnav" data-burger><span></span><span></span><span class="sr">Menu</span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" hidden data-mnav>
  <nav aria-label="Mobilní navigace"><ol>
    ${nav.map(n => `<li><a href="${c.u(n.href)}">${n.label}</a></li>`).join('')}
  </ol></nav>
  <div class="mnav__foot"><a class="mono" href="${company.phoneHref}">${company.phone}</a><a class="mono" href="mailto:${company.email}">${company.email}</a><a class="btn btn--volt" href="${c.u('kontakt/')}#poptavka">Nezávazná poptávka ${arrow()}</a></div>
</div>`;
}

export function cta(c, { title = 'Máte projekt nebo závadu? Pošlete poptávku.', service = '' } = {}) {
  const q = service ? `?sluzba=${service}` : '';
  return `<section class="cta" data-reveal>
  <div class="cta__trace cta__trace--top" aria-hidden="true"><svg viewBox="0 0 1600 100" preserveAspectRatio="none"><path class="flow" d="M0 18H1290l60 64H1600"/><path class="cta__comet cta__comet--halo" pathLength="1" style="--dur:2.4s;--del:0s" d="M0 18H1290l60 64H1600"/><path class="cta__comet" pathLength="1" style="--dur:2.4s;--del:0s" d="M0 18H1290l60 64H1600"/></svg></div>
  <div class="cta__trace cta__trace--bottom" aria-hidden="true"><svg viewBox="0 0 1600 100" preserveAspectRatio="none"><path class="flow" d="M0 18H200l60 64H1600"/><path class="cta__comet cta__comet--halo" pathLength="1" style="--dur:2.9s;--del:-1.3s" d="M0 18H200l60 64H1600"/><path class="cta__comet" pathLength="1" style="--dur:2.9s;--del:-1.3s" d="M0 18H200l60 64H1600"/></svg></div>
  <div class="wrap cta__grid">
    <p class="label">Nezávazná poptávka</p>
    <h2 class="cta__title">${title}</h2>
    <div class="cta__actions">
      <a class="btn btn--volt btn--lg" href="${c.u('kontakt/')}${q}#poptavka">Vyplnit poptávku ${arrow()}</a>
      <a class="cta__tel" href="${company.phoneHref}"><span class="label">nebo volejte</span><span class="cta__num">${company.phone}</span></a>
    </div>
    <p class="cta__note mono">Odpověď obvykle do 1 pracovního dne / prohlídka a nabídka zdarma</p>
  </div>
</section>`;
}

export function footer(c) {
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <a class="ftr__logo" href="${c.u('')}" aria-label="Málek Elektro">${logoSvg()}</a>
      <p class="ftr__claim">Elektroinstalace, rozvaděče, projekce DSPS a revize. Břeclav, Brno a jižní Morava.</p>
    </div>
    <div class="ftr__grid">
      <div><p class="label">Kontakt</p><ul class="ftr__list">
        <li><a href="${company.phoneHref}">${company.phone}</a></li>
        <li><a href="mailto:${company.email}">${company.email}</a></li>
        <li>${company.street}<br>${company.zip} ${company.city}</li></ul></div>
      <div><p class="label">Služby</p><ul class="ftr__list">${services.map(s => `<li><a href="${c.u(`sluzby/${s.slug}/`)}">${s.name}</a></li>`).join('')}</ul></div>
      <div><p class="label">Web</p><ul class="ftr__list">${nav.filter(n => !n.mega).map(n => `<li><a href="${c.u(n.href)}">${n.label}</a></li>`).join('')}<li><a href="${c.u('ochrana-osobnich-udaju/')}">Ochrana osobních údajů</a></li></ul></div>
      <div><p class="label">Údaje</p><ul class="ftr__list"><li>${company.person}</li><li>IČ: ${company.ico}</li><li>Působnost: Břeclavsko, Brno a okolí</li><li><a href="${c.u('o-nas/')}#opravneni">Oprávnění TIČR 12468/25/EZ-M,O-E2A</a></li></ul></div>
    </div>
    <div class="ftr__bottom mono"><span>© ${new Date().getFullYear()} Málek Elektro</span><span class="ftr__coords">48.7590° N / 16.8820° E</span><a href="#obsah" data-top>Nahoru ↑</a></div>
  </div>
  <div class="ftr__mark" aria-hidden="true">${symbolSvg('ftr__sym')}</div>
</footer>
<script src="${c.u('assets/js/site.js')}?v=${VERSION}" defer></script>
</body>
</html>`;
}

export function crumbs(c, items) {
  const list = [{ name: 'Úvod', href: '' }, ...items];
  return {
    html: `<nav class="crumbs mono" aria-label="Drobečková navigace"><ol>${list.map((it, i) => i < list.length - 1 ? `<li><a href="${c.u(it.href)}">${it.name}</a></li>` : `<li aria-current="page">${it.name}</li>`).join('')}</ol></nav>`,
    schema: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${company.domain}/${it.href}` })) },
  };
}

export const business = {
  '@context': 'https://schema.org', '@type': 'Electrician', '@id': company.domain + '/#firma',
  name: company.name, url: company.domain + '/', telephone: company.phone, email: company.email,
  image: company.domain + '/assets/img/r-elektromerovy-rozvadec-2000.webp', logo: company.domain + '/assets/brand/logo.svg',
  founder: { '@type': 'Person', name: company.person }, taxID: company.ico,
  address: { '@type': 'PostalAddress', streetAddress: company.street, addressLocality: company.city, postalCode: company.zip, addressCountry: 'CZ' },
  geo: { '@type': 'GeoCoordinates', latitude: company.geo.lat, longitude: company.geo.lng },
  areaServed: company.area.map(a => ({ '@type': 'City', name: a })),
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Elektroinstalační služby', itemListElement: services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${company.domain}/sluzby/${s.slug}/` } })) },
};

// Ikony kroků postupu (obvod) — vybírají se podle názvu kroku
const STEP_I = {
  look: '<circle cx="14" cy="14" r="8"/><path d="m20 20 7 7"/><path d="M14 10v8M10 14h8" stroke-width="1.4"/>',
  plan: '<path d="M5 6h22v20H5z"/><path d="M5 12h6v8h8v6M19 6v6h8" stroke-width="1.4"/><circle cx="19" cy="20" r="1.6" fill="currentColor" stroke="none"/>',
  tool: '<path d="m17 15 8.5-8.5 2 2L19 17z" fill="currentColor" stroke-width="1"/><path d="M17 15 6 26"/><path d="m15 13 4 4"/><path d="M4 28l2-2" stroke-width="2.6"/>',
  measure: '<path d="M7 4h18v24H7z"/><path d="M11 8h10v7H11z"/><path d="m13 13 2-3 2 2 2-3" stroke-width="1.3"/><circle cx="16" cy="22" r="3"/>',
  check: '<path d="M8 4h12l5 5v19H8z"/><path d="M20 4v5h5"/><path d="m12 18 3 3 6-7"/>',
  talk: '<path d="M4 6h24v15H14l-6 5v-5H4z"/><path d="M9 12h14M9 16h9" stroke-width="1.4"/>',
  set: '<path d="M6 9h20M6 16h20M6 23h20"/><path d="M11 6v6M20 13v6M14 20v6" stroke-width="2.4"/>',
  docs: '<path d="M4 9h9l2 3h13v15H4z"/><path d="M4 9V5h9l2 3" stroke-width="1.4"/>',
};
const STEP_RULES = [[/revi|předá|zpráv/i, 'check'], [/měř|diagnost/i, 'measure'], [/prohlíd|kontrol|zaměř/i, 'look'], [/návrh|plán|výběr/i, 'plan'], [/montáž|výměn|oprav|zpracov|příprav/i, 'tool'], [/objedn|popis probl|doporuč/i, 'talk'], [/nastav/i, 'set'], [/podklad/i, 'docs']];
export const stepIcon = (title, i = 0) => {
  const k = (STEP_RULES.find(([re]) => re.test(title)) || [, ['look', 'plan', 'tool', 'check'][i % 4]])[1];
  return `<span class="circuit__node"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="square" aria-hidden="true">${STEP_I[k]}</svg></span>`;
};

// Oprávnění TIČR — blok na dobře viditelném místě (úvod, O nás)
export const certBlock = (c, { id = 'opravneni' } = {}) => `<section class="cert" id="${id}">
  <div class="cert__in wrap">
    <div class="cert__text" data-reveal>
      <p class="label">Oprávnění / TIČR</p>
      <h2 class="sec-title">Oprávnění k montáži a opravám vyhrazených elektrických zařízení</h2>
      <p class="cert__lead">Odbornou způsobilost ověřila Technická inspekce ČR. Oprávnění třídy E2A pokrývá zařízení do 1 kV střídavého a 1,5 kV stejnosměrného napětí včetně hromosvodů — tedy běžné elektroinstalace domů, bytů i firem.</p>
      <dl class="cert__dl mono">
        <div><dt>Vydala</dt><dd>Technická inspekce České republiky</dd></div>
        <div><dt>Ev. č.</dt><dd>12468/25/EZ-M,O-E2A</dd></div>
        <div><dt>Držitel</dt><dd>Jiří Málek, IČ 23648139</dd></div>
        <div><dt>Rozsah</dt><dd>Montáž a opravy vyhrazených elektrických zařízení, třída E2A</dd></div>
        <div><dt>Platnost</dt><dd>10 let, rozhodnutí z 10. 11. 2025</dd></div>
      </dl>
      <a class="link" href="${c.u('assets/img/ticr-opravneni-1200.webp')}" target="_blank" rel="noopener">Zobrazit rozhodnutí o oprávnění ${arrow()}</a>
    </div>
    <a class="cert__doc" href="${c.u('assets/img/ticr-opravneni-1200.webp')}" target="_blank" rel="noopener" data-reveal aria-label="Rozhodnutí TIČR o vydání oprávnění, zvětšit">
      <img src="${c.u('assets/img/ticr-opravneni-600.webp')}" srcset="${c.u('assets/img/ticr-opravneni-600.webp')} 600w, ${c.u('assets/img/ticr-opravneni-1200.webp')} 1200w" sizes="(min-width: 960px) 30vw, 80vw" alt="Rozhodnutí Technické inspekce ČR o vydání oprávnění pro Jiřího Málka, ev. č. 12468/25/EZ-M,O-E2A" loading="lazy" decoding="async">
      <span class="cert__seal mono">TIČR / E2A</span>
    </a>
  </div>
</section>`;
