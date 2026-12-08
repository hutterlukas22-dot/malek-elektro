// Statický generátor: node src/build.mjs → dist/**/index.html, sitemap.xml, robots.txt
import { mkdirSync, writeFileSync, copyFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { company, services, faq, projects, posts, testimonials } from './data.mjs';
import { ctx, head, header, footer, cta, pic, icon, arrow, esc, crumbs, business, symbolSvg, stepIcon, certBlock } from './layout.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const pages = [];

function write(path, html, { priority = '0.7', index = true } = {}) {
  const file = join(dist, path, path.endsWith('.html') ? '' : 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, finish(html));
  if (index) pages.push({ path, priority });
}
// dokončení HTML: pathLength pro animaci vodičů + měkké dělení dlouhých slov v nadpisech (mobil)
const soft = m => m.replace(/(lektro)(instala)/gi, '$1&shy;$2').replace(/(Rekon)(strukce)/g, '$1&shy;$2').replace(/(doku)(mentace)/g, '$1&shy;$2');
const finish = html => html.replace(/\n\s*\n/g, '\n')
  .replace(/<path class="flow/g, '<path pathLength="1" class="flow')
  .replace(/<(h1|h2|h3)\b[^>]*>[\s\S]*?<\/\1>/g, soft)
  .replace(/<span class="(svc__name|nextpage__title)">[^<]*<\/span>/g, soft);
const page = (c, meta, active, body) => head(c, meta) + `\n<body class="${meta.bodyClass || ''}">\n` + header(c, active) + `\n<main id="obsah">${body}</main>\n` + footer(c);
const czDate = d => new Date(d).toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });
const faqList = (items, open = -1) => `<div class="acc">${items.map((f, i) => `<details class="acc__item"${i === open ? ' open' : ''}><summary><span class="mono acc__n">${String(i + 1).padStart(2, '0')}</span><span class="acc__q">${f.q}</span><span class="acc__ic" aria-hidden="true"></span></summary><div class="acc__a"><p>${f.a}</p></div></details>`).join('')}</div>`;
const faqSchema = items => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
const projectCard = (c, p, i, big = false) => `<a class="pcard${big ? ' pcard--big' : ''}" href="${c.u(`reference/${p.slug}/`)}" data-reveal>
  <figure class="pcard__img">${pic(c, p.img, p.name, { sizes: big ? '(min-width: 900px) 60vw, 100vw' : '(min-width: 900px) 40vw, 100vw' })}</figure>
  <div class="pcard__meta mono"><span>${String(i + 1).padStart(2, '0')}</span>${[p.type, p.place, p.year].filter(Boolean).map(x => `<span>${x}</span>`).join('')}</div>
  <h3 class="pcard__title">${p.name}</h3>
</a>`;
const postCard = (c, p) => `<a class="post" href="${c.u(`poradna/${p.slug}/`)}" data-reveal>
  <figure class="post__img">${pic(c, p.img, p.title, { sizes: '(min-width: 900px) 33vw, 100vw' })}</figure>
  <p class="post__meta mono"><time datetime="${p.date}">${czDate(p.date)}</time><span>${p.read} čtení</span></p>
  <h3 class="post__title">${p.title}</h3>
  <p class="post__desc">${p.desc}</p>
</a>`;

// Reference od klientů + odkazy na hodnocení (Firmy.cz, Google)
const voice = (c, t) => `<figure class="voice" data-reveal>
  ${t.img ? `<a class="voice__img" href="${c.u(`reference/${t.project}/`)}" tabindex="-1" aria-hidden="true">${pic(c, t.img, '', { sizes: '(min-width: 900px) 22vw, 40vw' })}</a>` : ''}
  <div class="voice__body">
    <blockquote class="voice__q"><p>${t.text}</p></blockquote>
    <figcaption class="voice__who"><strong>${t.name}</strong><span class="mono">${[t.place, t.what].filter(Boolean).join(' / ')}</span></figcaption>
    ${t.project ? `<a class="link" href="${c.u(`reference/${t.project}/`)}">Fotky z realizace ${arrow()}</a>` : ''}
  </div>
</figure>`;
// loga služeb s recenzemi: Firmy.cz = jejich oficiální ikona, Google = standardní „G“
const GOOGLE_G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>';
const stars = () => `<span class="stars" aria-hidden="true">${Array.from({ length: 5 }, (_, i) => `<i style="--i:${i}">${STAR}</i>`).join('')}</span>`;
const rateCard = (c, { name, note, url, logo }) => {
  const mark = `<span class="rate__logo">${logo === 'google' ? GOOGLE_G : `<img src="${c.u('assets/img/ext/firmy-cz.png')}" alt="" width="56" height="56">`}</span>`;
  return url
    ? `<a class="rate" href="${url}" target="_blank" rel="noopener">${mark}<span class="rate__name">${name}</span><span class="rate__note">${note}</span>${arrow()}<span class="rate__foot">${stars()}<span class="rate__cta mono">Napsat hodnocení</span></span></a>`
    : `<div class="rate rate--soon">${mark}<span class="rate__name">${name}</span><span class="rate__note">${note}</span><span class="rate__foot">${stars()}<span class="rate__cta mono">Profil právě zakládáme</span></span></div>`;
};
const voices = c => `<section class="voices wrap" id="hodnoceni">
  <header class="sec-head"><p class="label">Reference / Co říkají klienti</p><h2 class="sec-title">Slovo<br>od klientů</h2></header>
  <div class="voices__grid">
    <div class="voices__carousel" data-carousel>
      <div class="voices__track" tabindex="0" aria-label="Reference klientů">
        ${testimonials.map(t => voice(c, t)).join('')}
        <div class="voice voice--invite">
          <div class="voice__body">
            <p class="voice__q voice__q--invite"><span>Tady může být<br>vaše reference.</span></p>
            <p class="voice__invite-text">Dělali jsme pro vás? Napište nám pár vět, jak jste byli spokojení — rádi je tu zveřejníme.</p>
            <a class="link" href="mailto:${company.email}?subject=${encodeURIComponent('Reference pro web')}">Poslat referenci ${arrow()}</a>
          </div>
        </div>
      </div>
      <div class="voices__nav">
        <button type="button" class="voices__btn" data-prev aria-label="Předchozí reference">${arrow('arr arr--back')}</button>
        <span class="mono voices__count"><b data-cur>01</b> / ${String(testimonials.length + 1).padStart(2, '0')}</span>
        <span class="voices__bar" aria-hidden="true"><i data-bar></i></span>
        <button type="button" class="voices__btn" data-next aria-label="Další reference">${arrow()}</button>
      </div>
    </div>
    <aside class="voices__rate" data-reveal>
      <p class="label">Hodnocení</p>
      <h3>Další recenze najdete na Firmy.cz a Googlu</h3>
      <p>Byli jste s námi spokojeni? Pár slov tam pomůže dalším lidem z okolí najít elektrikáře, kterému můžou věřit.</p>
      <div class="voices__links">
        ${rateCard(c, { name: 'Firmy.cz', note: 'Recenze na Firmy.cz a Mapy.cz', url: company.profiles.firmy, logo: 'firmy' })}
        ${rateCard(c, { name: 'Google', note: 'Recenze na Mapách Google', url: company.profiles.google, logo: 'google' })}
      </div>
    </aside>
  </div>
</section>`;

// ───────────────────────── ÚVOD
{
  const c = ctx('');
  const body = `
<section class="hero">
  <div class="hero__text">
    <p class="label hero__label" data-reveal>Elektrikáři / Břeclav, Brno a jižní Morava</p>
    <svg class="hero__trace" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path class="hero__wire" d="M0 8H640l70 80H1000"/><path class="hero__dot hero__dot--halo" pathLength="1" d="M0 8H640l70 80H1000"/><path class="hero__dot" pathLength="1" d="M0 8H640l70 80H1000"/></svg>
    <h1 class="hero__title" data-split>Elektroinstalace, kterou nebudete řešit dvakrát.</h1>
  </div>
  <div class="hero__side">
    <p class="hero__lead" data-reveal>Projekt, montáž, rozvaděč i revize od party tří elektrikářů. Pro rodinné domy, byty a rekonstrukce na Břeclavsku a v Brně.</p>
    <a class="hero__cert mono" href="#opravneni" data-reveal><span>TIČR</span>Oprávnění k montáži a opravám VTZ, ev. č. 12468/25/EZ-M,O-E2A</a>
    <div class="hero__actions" data-reveal>
      <a class="btn btn--volt btn--lg" href="${c.u('kontakt/')}#poptavka">Nezávazná poptávka ${arrow()}</a>
      <a class="btn btn--ghost btn--lg" href="${c.u('sluzby/')}">Co děláme</a>
    </div>
    <ul class="hero__spec mono" data-reveal>
      <li><span>01</span>Projekt DSPS</li><li><span>02</span>Elektroinstalace</li><li><span>03</span>Rozvaděče</li><li><span>04</span>Revize</li>
    </ul>
  </div>
  <figure class="hero__media">
    ${pic(c, 'r-elektromerovy-rozvadec', 'Nový elektroměrový rozvaděč s hlavním jističem a vypínačem instalace', { eager: true, sizes: '(min-width: 900px) 58vw, 100vw' })}
  </figure>
</section>

<div class="ticker" aria-hidden="true"><div class="ticker__track">${Array(2).fill(services.map(s => `<span>${s.name}</span>${symbolSvg('ticker__sym')}`).join('')).join('')}</div></div>

<section class="statement wrap">
  <p class="label" data-reveal>Přístup</p>
  <p class="statement__text" data-split>Tři elektrikáři, jeden celý obvod — od prvního výkresu po revizní zprávu. Bez přehazování odpovědnosti mezi řemeslníky.</p>
  <figure class="statement__img" data-reveal data-parallax>${pic(c, 'elektrikar', 'Elektrikář na žebříku při montáži elektroinstalace v novém domě', { sizes: '(min-width: 960px) 34vw, 100vw' })}</figure>
  <div class="statement__aside" data-reveal>
    <p>Za Málek Elektro jsou tři elektrikáři z Břeclavi kolem <strong>${company.person}a</strong>. Každý z nás má vlastní živnost, ale na zakázkách pracujeme společně — na Břeclavsku i v Brně. Navrhujeme, montujeme a dokumentujeme elektroinstalace tak, aby byly bezpečné, přehledné a připravené na budoucnost — fotovoltaiku, tepelné čerpadlo i nabíjení auta.</p>
    <a class="link" href="${c.u('o-nas/')}">Více o nás ${arrow()}</a>
  </div>
</section>
${certBlock(c)}

<section class="svc wrap" data-hover-preview>
  <header class="sec-head">
    <p class="label">Služby / 07</p>
    <h2 class="sec-title">Co pro vás<br>zapojíme</h2>
  </header>
  <ol class="svc__list">
    ${services.map(s => `<li data-reveal><a class="svc__row" href="${c.u(`sluzby/${s.slug}/`)}" data-img="${c.u(`assets/img/${s.img}-900.webp`)}">
      <span class="svc__num mono">${s.num}</span>${icon(s.slug)}
      <span class="svc__name">${s.name}</span>
      <span class="svc__short">${s.short}</span>
      ${arrow('arr svc__arr')}
    </a></li>`).join('')}
  </ol>
  <figure class="svc__float" aria-hidden="true"><img alt=""></figure>
</section>

<section class="circuit">
  <div class="wrap">
    <header class="sec-head sec-head--inv">
      <p class="label">Postup / Celý obvod</p>
      <h2 class="sec-title">Od výkresu<br>po revizní zprávu</h2>
    </header>
    <div class="circuit__diagram" data-circuit>
      <svg class="circuit__line" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H1200"/><path class="flow" d="M0 20H1200"/></svg>
      <ol class="circuit__steps">
        ${[['Prohlídka', 'Přijedeme, projdeme objekt a vaše představy. Prohlídka a nabídka jsou zdarma.'], ['Návrh a nabídka', 'Rozkreslíme obvody a připravíme položkovou cenovou nabídku bez skrytých položek.'], ['Montáž', 'Rozvody, rozvaděč a kompletace. Čistě, s fotodokumentací tras a dle domluveného harmonogramu.'], ['Revize a DSPS', 'Předáme revizní zprávu a dokumentaci skutečného provedení. Hotovo pro kolaudaci.']].map(([t, d], i) => `<li data-reveal style="--d:${i}">${stepIcon(t, i)}<span class="mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
      </ol>
    </div>
  </div>
</section>

<section class="refs wrap">
  <header class="sec-head sec-head--row">
    <div><p class="label">Realizace</p><h2 class="sec-title">Vybrané<br>zakázky</h2></div>
    <a class="link" href="${c.u('reference/')}">Všechny realizace ${arrow()}</a>
  </header>
  <div class="refs__grid">
    ${projects.slice(0, 3).map((p, i) => projectCard(c, p, i, i === 0)).join('')}
  </div>
</section>

${voices(c)}

<section class="field" aria-labelledby="field-t">
  <header class="wrap sec-head sec-head--row"><div><p class="label">Z terénu / skutečné zakázky</p><h2 class="sec-title" id="field-t">Práce, která<br>se pak zakryje</h2></div><p class="field__note">Fotografie přímo z našich zakázek. Trasy dokumentujeme před omítnutím — kvůli DSPS i vašemu klidu.</p></header>
  <div class="field__track" data-drag>
    ${[['r-drazky-popisky', 'Vyznačené přívody kuchyně / LED, indukce, trouba'], ['r-rozvadec-novostavba', 'Rozvodnice v novostavbě'], ['r-drevostavba-trasy', 'Trasy v dřevostavbě'], ['r-elektromerovy-rozvadec', 'Nový elektroměrový rozvaděč'], ['r-rekonstrukce-kuchyn', 'Rekonstrukce kuchyně'], ['r-pripojka-vykop', 'Přívodní kabel ve výkopu'], ['r-puvodni-rozvadec', 'Původní stav před výměnou'], ['r-kuchyn-hotovo', 'Hotovo / kuchyň po rekonstrukci']].map(([img, t], k) => `<figure class="field__item">${pic(c, img, t, { sizes: '(min-width: 900px) 30vw, 80vw' })}<figcaption class="mono"><span>${String(k + 1).padStart(2, '0')}</span>${t}</figcaption></figure>`).join('')}
  </div>
</section>

<section class="principles">
  <div class="wrap principles__grid">
    <figure class="principles__img" data-reveal>${pic(c, 'r-rozvadec-novostavba', 'Rozvodnice osazená ve zdi novostavby se svedenými kabely obvodů', { sizes: '(min-width: 900px) 40vw, 100vw' })}</figure>
    <div class="principles__body">
      <p class="label">Standard práce</p>
      <h2 class="sec-title">Poznáte to<br>na rozvaděči</h2>
      <dl class="principles__list">
        ${[['Čisté trasy', 'Vodiče vedené rovně a v souladu s normou. Každá trasa zdokumentovaná fotografií před omítnutím.'], ['Popsané obvody', 'Každý jistič popsaný tak, abyste i po letech věděli, co vypínáte.'], ['Rezerva do budoucna', 'Místo v rozvaděči a připravené trasy pro fotovoltaiku, wallbox nebo tepelné čerpadlo.'], ['Dokumentace v ceně zakázky', 'Revizní zpráva a podklady k DSPS nejsou nadstandard, ale součást předání.']].map(([t, d], i) => `<div data-reveal><dt><span class="mono">0${i + 1}</span>${t}</dt><dd>${d}</dd></div>`).join('')}
      </dl>
    </div>
  </div>
</section>

<section class="area wrap">
  <div class="area__text">
    <p class="label">Působnost</p>
    <h2 class="sec-title">Břeclav, Brno<br>a okolí</h2>
    <p class="area__lead">Sídlíme v Břeclavi a pracujeme na Břeclavsku, Mikulovsku a Hodonínsku i v Brně a okolí. Jsme blízko, takže na prohlídku i opravu přijedeme rychle.</p>
    <ul class="area__list mono">${company.area.map(a => `<li>${a}</li>`).join('')}</ul>
  </div>
  <figure class="area__map" data-reveal>
    <div class="area__leaflet" data-map role="img" aria-label="Mapa oblasti působnosti Málek Elektro kolem Břeclavi a Brna"
      data-points='${JSON.stringify([["Břeclav",48.759,16.882,1],["Brno",49.1951,16.6068],["Mikulov",48.8056,16.6378],["Valtice",48.7406,16.755],["Hustopeče",48.9408,16.7376],["Hodonín",48.8489,17.1324],["Lanžhot",48.7244,16.967]])}'
      data-area='[[49.3,16.47],[49.34,16.6],[49.31,16.72],[49.25,16.8],[49.22,16.93],[49.12,16.98],[49.05,17.1],[48.96,17.13],[48.9,17.2],[48.855,17.165],[48.8,17.1],[48.76,17.02],[48.71,16.985],[48.635,16.945],[48.67,16.9],[48.71,16.86],[48.725,16.8],[48.73,16.74],[48.75,16.68],[48.78,16.62],[48.795,16.55],[48.82,16.48],[48.88,16.44],[48.94,16.49],[49,16.42],[49.08,16.36],[49.17,16.4],[49.24,16.4]]'></div>
    <figcaption class="mono">Oblast působnosti / od Břeclavi po Brno</figcaption>
  </figure>
</section>

<section class="faq-teaser wrap">
  <header class="sec-head"><p class="label">Časté dotazy</p><h2 class="sec-title">Než<br>zavoláte</h2><a class="link" href="${c.u('caste-dotazy/')}">Všechny dotazy ${arrow()}</a></header>
  ${faqList([faq[0], faq[2], faq[9], faq[11]], 0)}
</section>

<section class="blog-teaser wrap">
  <header class="sec-head sec-head--row"><div><p class="label">Poradna</p><h2 class="sec-title">Elektřina<br>srozumitelně</h2></div><a class="link" href="${c.u('poradna/')}">Všechny články ${arrow()}</a></header>
  <div class="posts">${posts.map(p => postCard(c, p)).join('')}</div>
</section>
${cta(c)}`;
  write('', page(c, {
    title: 'Málek Elektro — elektrikář Břeclav | Elektroinstalace, rozvaděče, DSPS, revize',
    desc: 'Elektroinstalace rodinných domů a bytů, rekonstrukce, rozvaděče, opravy, projektová dokumentace DSPS a zajištění revizí. Jiří Málek a tým elektrikářů z Břeclavi, působíme i v Brně.',
    schema: [business, faqSchema([faq[0], faq[2], faq[9], faq[11]])], bodyClass: 'is-home',
  }, '', body), { priority: '1.0' });
}

// ───────────────────────── SLUŽBY — přehled
{
  const c = ctx('sluzby/');
  const cr = crumbs(c, [{ name: 'Služby', href: 'sluzby/' }]);
  const body = `
<section class="phero wrap">
  ${cr.html}
  <h1 class="phero__title" data-split>Služby</h1>
  <p class="phero__lead" data-reveal>Sedm služeb, jeden standard. Elektroinstalaci navrhneme, zapojíme, zdokumentujeme a zajistíme revizi — nemusíte koordinovat několik řemeslníků.</p>
</section>
<section class="svc-grid wrap">
  ${services.map((s, i) => `<a class="scard${i === 0 ? ' scard--wide' : ''}" href="${c.u(`sluzby/${s.slug}/`)}" data-reveal>
    <figure class="scard__img">${pic(c, s.img, s.name, { sizes: i === 0 ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 900px) 33vw, 100vw' })}</figure>
    <div class="scard__body"><span class="mono scard__num">${s.num}</span>${icon(s.slug)}<h2 class="scard__title">${s.name}</h2><p>${s.short}</p><span class="link">Detail služby ${arrow()}</span></div>
  </a>`).join('')}
</section>
${cta(c)}`;
  write('sluzby/', page(c, { title: 'Služby elektrikáře v Břeclavi', desc: 'Přehled služeb Málek Elektro: elektroinstalace domů a bytů, rekonstrukce, rozvaděče, opravy, zásuvky a osvětlení, projektová dokumentace DSPS a revize.', schema: [cr.schema] }, 'sluzby/', body), { priority: '0.9' });
}

// ───────────────────────── SLUŽBY — detail
services.forEach((s, idx) => {
  const c = ctx(`sluzby/${s.slug}/`);
  const cr = crumbs(c, [{ name: 'Služby', href: 'sluzby/' }, { name: s.name, href: `sluzby/${s.slug}/` }]);
  const sFaq = s.faq.map(i => faq[i]);
  const others = services.filter(o => o.slug !== s.slug).slice(0, 3);
  const next = services[(idx + 1) % services.length];
  const body = `
<section class="shero">
  <div class="shero__text wrap">
    ${cr.html}
    <p class="label shero__num">${s.num} / 07 ${icon(s.slug)}</p>
    <h1 class="shero__title" data-split>${s.name}</h1>
    <p class="shero__lead" data-reveal>${s.lead}</p>
    <div class="hero__actions" data-reveal><a class="btn btn--volt btn--lg" href="${c.u('kontakt/')}?sluzba=${s.slug}#poptavka">Poptat tuto službu ${arrow()}</a><a class="btn btn--ghost btn--lg" href="${company.phoneHref}">${company.phone}</a></div>
  </div>
  <figure class="shero__media" data-parallax>${pic(c, s.img, s.name, { eager: true })}</figure>
</section>
<section class="incl wrap">
  <header class="sec-head"><p class="label">Rozsah</p><h2 class="sec-title">Co služba<br>zahrnuje</h2></header>
  <ul class="incl__list">${s.includes.map((t, i) => `<li data-reveal><span class="mono">${String(i + 1).padStart(2, '0')}</span>${t}</li>`).join('')}</ul>
  <aside class="incl__for" data-reveal><p class="label">Pro koho</p><ul>${s.for.map(t => `<li>${t}</li>`).join('')}</ul></aside>
</section>
<section class="circuit circuit--compact">
  <div class="wrap">
    <header class="sec-head sec-head--inv"><p class="label">Postup</p><h2 class="sec-title">Jak to<br>probíhá</h2></header>
    <div class="circuit__diagram" data-circuit>
      <svg class="circuit__line" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 20H1200"/><path class="flow" d="M0 20H1200"/></svg>
      <ol class="circuit__steps">${s.steps.map(([t, d], i) => `<li data-reveal style="--d:${i}">${stepIcon(t, i)}<span class="mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
    </div>
  </div>
</section>
<section class="faq-teaser wrap">
  <header class="sec-head"><p class="label">Dotazy ke službě</p><h2 class="sec-title">Na co se<br>ptáte</h2><a class="link" href="${c.u('caste-dotazy/')}">Všechny dotazy ${arrow()}</a></header>
  ${faqList(sFaq, 0)}
</section>
<section class="related wrap">
  <header class="sec-head sec-head--row"><div><p class="label">Navazující služby</p><h2 class="sec-title">Mohlo by se hodit</h2></div></header>
  <div class="related__grid">${others.map(o => `<a class="rcard" href="${c.u(`sluzby/${o.slug}/`)}" data-reveal><span class="mono">${o.num}</span>${icon(o.slug)}<h3>${o.name}</h3><p>${o.short}</p>${arrow()}</a>`).join('')}</div>
</section>
<a class="nextpage" href="${c.u(`sluzby/${next.slug}/`)}"><span class="label">Další služba / ${next.num}</span><span class="nextpage__title">${next.name}</span>${arrow('arr nextpage__arr')}</a>
${cta(c, { title: `Poptejte ${s.name.charAt(0).toLowerCase() + s.name.slice(1)}.`, service: s.slug })}`;
  const svcSchema = { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.desc, serviceType: s.name, provider: { '@id': company.domain + '/#firma' }, areaServed: company.area.map(a => ({ '@type': 'City', name: a })), url: `${company.domain}/sluzby/${s.slug}/` };
  write(`sluzby/${s.slug}/`, page(c, { title: s.title, desc: s.desc, ogImg: s.img, schema: [business, svcSchema, cr.schema, faqSchema(sFaq)] }, 'sluzby/', body), { priority: '0.9' });
});

// ───────────────────────── REALIZACE
{
  const c = ctx('reference/');
  const cr = crumbs(c, [{ name: 'Realizace', href: 'reference/' }]);
  const filters = ['Vše', ...new Set(projects.flatMap(p => p.scope))];
  const body = `
<section class="phero wrap">
  ${cr.html}
  <h1 class="phero__title" data-split>Realizace</h1>
  <p class="phero__lead" data-reveal>Novostavby, rekonstrukce i jednodenní výměny rozvaděčů. U každé zakázky ukazujeme výchozí stav, řešení a výsledek.</p>
  <div class="filters mono" role="group" aria-label="Filtrovat realizace" data-filters>${filters.map((f, i) => `<button type="button" aria-pressed="${i === 0}" data-f="${i === 0 ? '*' : esc(f)}">${f}</button>`).join('')}</div>
</section>
<section class="refs refs--all wrap">
  <div class="refs__grid">${projects.map((p, i) => projectCard(c, p, i, i === 0).replace('<a class="pcard', `<a data-scope="${esc(p.scope.join('|'))}" class="pcard`)).join('')}</div>
</section>
${voices(c)}
${cta(c, { title: 'Chcete podobný výsledek? Ozvěte se.' })}`;
  write('reference/', page(c, { title: 'Realizace a reference elektroinstalací', desc: 'Ukázky realizací Málek Elektro: elektroinstalace novostaveb, rekonstrukce bytů, výměny rozvaděčů a osvětlení na Břeclavsku.', schema: [cr.schema] }, 'reference/', body), { priority: '0.8' });

  projects.forEach((p, i) => {
    const c = ctx(`reference/${p.slug}/`);
    const cr = crumbs(c, [{ name: 'Realizace', href: 'reference/' }, { name: p.name, href: `reference/${p.slug}/` }]);
    const next = projects[(i + 1) % projects.length];
    const body = `
<section class="phero phero--project wrap">
  ${cr.html}
  <p class="label">Realizace ${String(i + 1).padStart(2, '0')} / ${p.type}</p>
  <h1 class="phero__title phero__title--md" data-split>${p.name}</h1>
  <p class="phero__lead" data-reveal>${p.lead}</p>
</section>
<figure class="pd-hero" data-parallax>${pic(c, p.img, p.name, { eager: true })}</figure>
<section class="pd wrap">
  <dl class="pd__spec mono" data-reveal>
${[['Typ', p.type], ['Lokalita', p.place], ['Rok', p.year], ['Délka', p.duration], ['Rozsah', p.scope.join(' / ')], ['Fotografie', `${p.gallery.length + 1} z realizace`]].filter(r => r[1]).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
  </dl>
  <div class="pd__story">
    ${[['Výchozí stav', p.before], ['Řešení', p.solution], ['Výsledek', p.result]].map(([t, d], k) => `<div class="pd__block" data-reveal><p class="mono pd__k">0${k + 1}</p><h2>${t}</h2><p>${d}</p></div>`).join('')}
  </div>
</section>
${testimonials.filter(t => t.project === p.slug).map(t => `<section class="pd-quote wrap" data-reveal><p class="label">Reference klienta</p><blockquote><p>${t.text}</p></blockquote><p class="pd-quote__who"><strong>${t.name}</strong><span class="mono">${t.place}</span></p></section>`).join('')}
<section class="gallery wrap">
  ${p.gallery.map((g, k) => `<figure class="gallery__item gallery__item--${k % 3}" data-reveal>${pic(c, g, `${p.name} — fotografie ${k + 1}`, { sizes: '(min-width: 900px) 50vw, 100vw' })}</figure>`).join('')}
</section>
<a class="nextpage" href="${c.u(`reference/${next.slug}/`)}"><span class="label">Další realizace</span><span class="nextpage__title">${next.name}</span>${arrow('arr nextpage__arr')}</a>
${cta(c, { title: 'Plánujete podobnou zakázku?' })}`;
    write(`reference/${p.slug}/`, page(c, { title: p.place ? `${p.name} — ${p.place}` : p.name, desc: `${p.lead} Realizace Málek Elektro${p.place ? ', ' + p.place : ''}.`, ogImg: p.img, type: 'article', schema: [cr.schema] }, 'reference/', body), { priority: '0.6' });
  });
}

// ───────────────────────── O NÁS
{
  const c = ctx('o-nas/');
  const cr = crumbs(c, [{ name: 'O nás', href: 'o-nas/' }]);
  const body = `
<section class="about-hero wrap">
  <div class="about-hero__text">
    ${cr.html}
    <h1 class="phero__title" data-split>Elektrikář, který za prací stojí jménem.</h1>
  </div>
  <figure class="about-hero__img" data-reveal>${pic(c, 'elektrikar', 'Elektrikář při montáži svítidla v novém interiéru', { eager: true, sizes: '(min-width: 900px) 40vw, 100vw' })}</figure>
</section>
<section class="statement wrap">
  <p class="label" data-reveal>Kdo jsme</p>
  <p class="statement__text statement__text--sm" data-split>Za Málek Elektro jsou tři elektrikáři z Břeclavi kolem ${company.person}a. Stojíme na jednoduchém principu: elektroinstalace má být bezpečná, přehledná a zdokumentovaná tak, aby se v ní vyznal každý, kdo po nás přijde.</p>
  <div class="statement__aside" data-reveal>
    <p>Zajišťujeme kompletní elektroinstalační služby — od montáže domovních rozvaděčů přes opravy a výměny jističů, zásuvek a osvětlení až po projektovou dokumentaci DSPS a zajištění revizí. Na zakázce máte jednoho elektrikáře, se kterým se domlouváte, a podle potřeby přiloží ruku k dílu i ostatní.</p>
    <p>Jsme tři elektrikáři. Každý má vlastní živnostenský list (OSVČ), ale nepracujeme každý sám — na zakázkách spolupracujeme. Působíme na Břeclavsku i v Brně a okolí.</p>
  </div>
</section>
<section class="values">
  <div class="wrap">
    <header class="sec-head sec-head--inv"><p class="label">Hodnoty</p><h2 class="sec-title">Na čem<br>stavíme</h2></header>
    <ol class="values__list">
      ${[['Odpovědnost za celek', 'Projekt, montáž i revize na jednom místě. Když něco nefunguje, víte, komu zavolat.'], ['Přesnost', 'Měříme, dokumentujeme a popisujeme. Elektroinstalace není místo pro odhady.'], ['Srozumitelnost', 'Vysvětlíme, co a proč děláme, a nabídku rozepíšeme tak, abyste jí rozuměli.'], ['Čistota', 'Chráníme podlahy i nábytek a po práci uklidíme. Jako by tam elektrikář nikdy nebyl — kromě funkční elektřiny.']].map(([t, d], i) => `<li data-reveal><span class="mono">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('')}
    </ol>
  </div>
</section>
<section class="facts wrap">
  <dl class="facts__card mono" data-reveal>
    <div><dt>Značka</dt><dd>${company.name}</dd></div>
    <div><dt>Odpovědná osoba</dt><dd>${company.person}</dd></div>
    <div><dt>IČ</dt><dd>${company.ico}</dd></div>
    <div><dt>Sídlo</dt><dd>${company.street}, ${company.zip} ${company.city}</dd></div>
    <div><dt>Působnost</dt><dd>Břeclavsko, Mikulovsko, Hodonínsko, Brno a okolí</dd></div>
    <div><dt>Tým</dt><dd>3 elektrikáři (OSVČ), na zakázkách společně</dd></div>
    <div><dt>Oprávnění</dt><dd>TIČR 12468/25/EZ-M,O-E2A</dd></div>
  </dl>
  <figure class="facts__img" data-reveal>${pic(c, 'r-drazky-popisky', 'Vyznačené přívody pro LED osvětlení, indukci a troubu při rekonstrukci kuchyně', { sizes: '(min-width: 900px) 50vw, 100vw' })}</figure>
</section>
${certBlock(c)}
${cta(c)}`;
  write('o-nas/', page(c, { title: 'O nás — Jiří Málek, elektrikář Břeclav', desc: `Málek Elektro vede ${company.person} z Břeclavi. Elektroinstalace, rozvaděče, DSPS a revize s odpovědností za celek.`, schema: [business, cr.schema] }, 'o-nas/', body), { priority: '0.7' });
}

// ───────────────────────── ČASTÉ DOTAZY
{
  const c = ctx('caste-dotazy/');
  const cr = crumbs(c, [{ name: 'Časté dotazy', href: 'caste-dotazy/' }]);
  const cats = [...new Set(faq.map(f => f.cat))];
  const body = `
<section class="phero wrap">
  ${cr.html}
  <h1 class="phero__title" data-split>Časté dotazy</h1>
  <p class="phero__lead" data-reveal>Odpovědi na otázky, které slýcháme nejčastěji. Nenašli jste tu svou? Zavolejte na <a href="${company.phoneHref}">${company.phone}</a>.</p>
</section>
<section class="faq-page wrap">
  <nav class="faq-page__nav mono" aria-label="Kategorie dotazů">${cats.map((k, i) => `<a href="#k${i}">${k}</a>`).join('')}</nav>
  <div class="faq-page__body">${cats.map((k, i) => `<section id="k${i}" class="faq-page__cat"><h2 class="label">${k}</h2>${faqList(faq.filter(f => f.cat === k))}</section>`).join('')}</div>
</section>
${cta(c)}`;
  write('caste-dotazy/', page(c, { title: 'Časté dotazy k elektroinstalaci', desc: 'Odpovědi na časté otázky: cena elektroinstalace, hliníkové rozvody, rekonstrukce za provozu, revize, DSPS a oblast působnosti.', schema: [faqSchema(faq), cr.schema] }, 'caste-dotazy/', body), { priority: '0.7' });
}

// ───────────────────────── PORADNA
{
  const c = ctx('poradna/');
  const cr = crumbs(c, [{ name: 'Poradna', href: 'poradna/' }]);
  const [first, ...rest] = posts;
  const body = `
<section class="phero wrap">
  ${cr.html}
  <h1 class="phero__title" data-split>Poradna</h1>
  <p class="phero__lead" data-reveal>Praktické články o elektroinstalaci, revizích a dokumentaci. Bez zbytečné hantýrky.</p>
</section>
<section class="wrap">
  <a class="feature" href="${c.u(`poradna/${first.slug}/`)}" data-reveal>
    <figure class="feature__img">${pic(c, first.img, first.title, { sizes: '(min-width: 900px) 60vw, 100vw' })}</figure>
    <div class="feature__body"><p class="post__meta mono"><time datetime="${first.date}">${czDate(first.date)}</time><span>${first.read} čtení</span></p><h2 class="feature__title">${first.title}</h2><p>${first.desc}</p><span class="link">Číst článek ${arrow()}</span></div>
  </a>
  <div class="posts posts--two">${rest.map(p => postCard(c, p)).join('')}</div>
</section>
${cta(c)}`;
  write('poradna/', page(c, { title: 'Poradna — elektroinstalace srozumitelně', desc: 'Články o rekonstrukci elektroinstalace, dokumentaci DSPS a revizích. Praktické rady od elektrikáře z Břeclavi.', schema: [cr.schema] }, 'poradna/', body), { priority: '0.7' });

  posts.forEach(p => {
    const c = ctx(`poradna/${p.slug}/`);
    const cr = crumbs(c, [{ name: 'Poradna', href: 'poradna/' }, { name: p.title, href: `poradna/${p.slug}/` }]);
    const others = posts.filter(o => o.slug !== p.slug);
    const art = { '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, datePublished: p.date, image: `${company.domain}/assets/img/${p.img}-2000.webp`, author: { '@type': 'Person', name: company.person }, publisher: { '@id': company.domain + '/#firma' } };
    const body = `
<article class="article">
  <header class="article__head wrap">
    ${cr.html}
    <p class="post__meta mono"><time datetime="${p.date}">${czDate(p.date)}</time><span>${p.read} čtení</span><span>${company.person}</span></p>
    <h1 class="article__title" data-split>${p.title}</h1>
    <p class="article__lead" data-reveal>${p.desc}</p>
  </header>
  <figure class="article__img" data-parallax>${pic(c, p.img, p.title, { eager: true })}</figure>
  <div class="article__body wrap">
    <aside class="article__aside mono"><p class="label">Potřebujete pomoct?</p><p>Prohlídku a nabídku máte zdarma.</p><a class="btn btn--volt" href="${c.u('kontakt/')}#poptavka">Poptávka ${arrow()}</a></aside>
    <div class="prose">${p.body.map(([t, x]) => `<${t}>${x}</${t}>`).join('')}</div>
  </div>
</article>
<section class="blog-teaser wrap"><header class="sec-head sec-head--row"><div><p class="label">Další články</p><h2 class="sec-title">Čtěte dál</h2></div></header><div class="posts posts--two">${others.map(o => postCard(c, o)).join('')}</div></section>
${cta(c)}`;
    write(`poradna/${p.slug}/`, page(c, { title: p.title, desc: p.desc, ogImg: p.img, type: 'article', schema: [art, cr.schema] }, 'poradna/', body), { priority: '0.6' });
  });
}

// ───────────────────────── KONTAKT + POPTÁVKA
{
  const c = ctx('kontakt/');
  const cr = crumbs(c, [{ name: 'Kontakt', href: 'kontakt/' }]);
  const objects = ['Rodinný dům', 'Byt', 'Novostavba', 'Firma / provozovna', 'Jiné'];
  const terms = ['Co nejdříve', 'Do měsíce', 'Za 1–3 měsíce', 'Zatím plánuji'];
  const body = `
<section class="contact wrap">
  <div class="contact__info">
    ${cr.html}
    <h1 class="phero__title" data-split>Kontakt</h1>
    <p class="phero__lead" data-reveal>Popište, co potřebujete — ozveme se obvykle do jednoho pracovního dne. Prohlídka a cenová nabídka jsou zdarma.</p>
    <dl class="contact__list" data-reveal>
      <div><dt class="label">Telefon</dt><dd><a class="contact__big" href="${company.phoneHref}">${company.phone}</a></dd></div>
      <div><dt class="label">E-mail</dt><dd><a href="mailto:${company.email}">${company.email}</a></dd></div>
      <div><dt class="label">Sídlo</dt><dd>${company.name}<br>${company.street}<br>${company.zip} ${company.city}</dd></div>
      <div><dt class="label">Firma</dt><dd>${company.person}<br>IČ: ${company.ico}</dd></div>
    </dl>
  </div>

  <form class="qf" id="poptavka" action="${c.u('api/poptavka.php')}" method="post" enctype="multipart/form-data" novalidate data-qf data-mail="${company.email}">
    <div class="qf__head"><p class="label">Nezávazná poptávka</p><ol class="qf__steps mono" aria-hidden="true"><li class="is-on">01 Služba</li><li>02 Objekt</li><li>03 Detaily</li><li>04 Kontakt</li></ol><div class="qf__bar"><span></span></div></div>

    <fieldset class="qf__step is-on" data-step="1">
      <legend class="qf__q">Co potřebujete?<span class="qf__hint">Vyberte jednu nebo více služeb.</span></legend>
      <div class="qf__choices">${services.map(s => `<label class="choice"><input type="checkbox" name="sluzby[]" value="${s.name}" data-slug="${s.slug}"><span class="choice__box">${icon(s.slug)}<span>${s.name}</span></span></label>`).join('')}
        <label class="choice"><input type="checkbox" name="sluzby[]" value="Jiné / nevím"><span class="choice__box"><svg class="ico" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="16" cy="16" r="12"/><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.2-1.5 2.3v1M16 22.5v.5"/></svg><span>Jiné / nevím</span></span></label>
      </div>
      <p class="qf__err" data-err="1">Vyberte prosím alespoň jednu možnost.</p>
    </fieldset>

    <fieldset class="qf__step" data-step="2">
      <legend class="qf__q">O jaký objekt jde?</legend>
      <div class="qf__chips">${objects.map((o, i) => `<label class="chip"><input type="radio" name="objekt" value="${o}"${i === 0 ? ' required' : ''}><span>${o}</span></label>`).join('')}</div>
      <div class="qf__row">
        <label class="field"><span class="field__l">Obec / lokalita *</span><input name="lokalita" required autocomplete="address-level2" placeholder="např. Břeclav"></label>
        <label class="field"><span class="field__l">Přibližná plocha</span><input name="plocha" inputmode="numeric" placeholder="m²"></label>
      </div>
      <p class="qf__sub">Kdy chcete začít?</p>
      <div class="qf__chips">${terms.map(t => `<label class="chip"><input type="radio" name="termin" value="${t}"><span>${t}</span></label>`).join('')}</div>
      <p class="qf__err" data-err="2">Vyberte typ objektu a vyplňte lokalitu.</p>
    </fieldset>

    <fieldset class="qf__step" data-step="3">
      <legend class="qf__q">Popište zakázku<span class="qf__hint">Čím víc víme, tím přesnější bude nabídka.</span></legend>
      <label class="field"><span class="field__l">Popis</span><textarea name="popis" rows="6" placeholder="Např. rekonstrukce elektroinstalace bytu 3+1, hliníkové rozvody, nová kuchyň s indukcí…"></textarea></label>
      <label class="drop" data-drop><input type="file" name="prilohy[]" accept="image/*,.pdf" multiple><span class="drop__t">Přetáhněte fotky nebo projekt</span><span class="drop__s mono">JPG, PNG, PDF / max. 5 souborů po 10 MB</span><ul class="drop__list" data-files></ul></label>
      <p class="qf__err" data-err="3">Soubory jsou příliš velké nebo jich je víc než 5.</p>
    </fieldset>

    <fieldset class="qf__step" data-step="4">
      <legend class="qf__q">Kam vám odpovíme?</legend>
      <div class="qf__row">
        <label class="field"><span class="field__l">Jméno a příjmení *</span><input name="jmeno" required autocomplete="name"></label>
        <label class="field"><span class="field__l">Telefon *</span><input name="telefon" type="tel" required autocomplete="tel" placeholder="+420"></label>
      </div>
      <label class="field"><span class="field__l">E-mail *</span><input name="email" type="email" required autocomplete="email"></label>
      <label class="hp" aria-hidden="true">Nevyplňujte<input name="web" tabindex="-1" autocomplete="off"></label>
      <label class="check"><input type="checkbox" name="souhlas" value="ano" required><span>Souhlasím se <a href="${c.u('ochrana-osobnich-udaju/')}" target="_blank">zpracováním osobních údajů</a> za účelem vyřízení poptávky. *</span></label>
      <div class="qf__summary mono" data-summary></div>
      <p class="qf__err" data-err="4">Vyplňte prosím jméno, platný telefon, e-mail a potvrďte souhlas.</p>
    </fieldset>

    <div class="qf__done" data-done hidden>
      ${symbolSvg('qf__sym')}
      <h2 class="qf__q">Děkujeme, poptávka je odeslaná.</h2>
      <p>Ozveme se vám obvykle do jednoho pracovního dne. Číslo poptávky: <strong class="mono" data-ref></strong></p>
    </div>
    <div class="qf__fail" data-fail hidden>
      <p><strong>Poptávku se nepodařilo odeslat.</strong> Zkuste to prosím znovu, nebo ji pošlete e-mailem — text jsme připravili za vás.</p>
      <a class="btn btn--ghost" data-mailto href="mailto:${company.email}">Odeslat e-mailem</a>
    </div>

    <div class="qf__nav">
      <button type="button" class="btn btn--ghost" data-prev hidden>Zpět</button>
      <button type="button" class="btn btn--volt btn--lg" data-next>Pokračovat ${arrow()}</button>
      <button type="submit" class="btn btn--volt btn--lg" data-submit hidden>Odeslat poptávku ${arrow()}</button>
    </div>
  </form>
</section>
<section class="map-band">
  <iframe title="Mapa — ${company.street}, ${company.city}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=16.862%2C48.749%2C16.902%2C48.769&amp;layer=mapnik&amp;marker=${company.geo.lat}%2C${company.geo.lng}"></iframe>
  <div class="map-band__card mono"><span class="label">Sídlo</span><p>${company.street}<br>${company.zip} ${company.city}</p><a class="link" href="https://mapy.cz/zakladni?q=${encodeURIComponent(company.street + ', ' + company.city)}" target="_blank" rel="noopener">Navigovat ${arrow()}</a></div>
</section>
<script src="${c.u('assets/js/form.js')}?v=1" defer></script>`;
  write('kontakt/', page(c, { title: 'Kontakt a nezávazná poptávka — elektrikář Břeclav', desc: `Kontaktujte Málek Elektro: ${company.phone}, ${company.email}, ${company.street}, ${company.city}. Nezávazná poptávka elektroinstalace online.`, schema: [business, cr.schema], bodyClass: 'is-contact' }, 'kontakt/', body), { priority: '0.9' });
}

// ───────────────────────── GDPR, 404
{
  const c = ctx('ochrana-osobnich-udaju/');
  const body = `<section class="phero wrap"><h1 class="phero__title phero__title--md">Ochrana osobních údajů</h1></section>
<section class="wrap"><div class="prose prose--narrow">
<p>Správcem osobních údajů je ${company.person}, IČ ${company.ico}, se sídlem ${company.street}, ${company.zip} ${company.city} (dále jen „správce“). Kontakt: <a href="mailto:${company.email}">${company.email}</a>.</p>
<h2>Jaké údaje zpracováváme</h2><p>Jméno, telefon, e-mail, lokalitu zakázky, popis a přiložené soubory, které nám dobrovolně pošlete prostřednictvím poptávkového formuláře nebo e-mailu.</p>
<h2>Účel a právní základ</h2><p>Údaje zpracováváme za účelem vyřízení poptávky a přípravy cenové nabídky (jednání o smlouvě), případně plnění smlouvy a zákonných povinností.</p>
<h2>Doba uložení</h2><p>Údaje z poptávek, které nevedou k uzavření smlouvy, uchováváme nejdéle 12 měsíců. Údaje související se zakázkou po dobu stanovenou právními předpisy.</p>
<h2>Vaše práva</h2><p>Máte právo na přístup k údajům, jejich opravu, výmaz, omezení zpracování, přenositelnost a právo vznést námitku. Stížnost můžete podat u Úřadu pro ochranu osobních údajů.</p>
<h2>Cookies</h2><p>Web používá pouze technicky nezbytné cookies. Analytické nástroje nepoužíváme bez vašeho souhlasu.</p>
<p class="note mono">Návrh textu — před spuštěním nechat zkontrolovat.</p>
</div></section>`;
  write('ochrana-osobnich-udaju/', page(c, { title: 'Ochrana osobních údajů', desc: 'Informace o zpracování osobních údajů na webu Málek Elektro.' }, '', body), { priority: '0.2' });

  // 404 se servíruje z libovolné hloubky → absolutní cesty; BASE=/malek-elektro/ pro GitHub Pages
  const BASE = process.env.BASE || '/';
  const c4 = { path: '', u: p => BASE + p };
  const b4 = `<section class="e404 wrap"><p class="label">Chyba 404 / Obvod přerušen</p><h1 class="phero__title">Tady proud<br>neteče.</h1><p class="phero__lead">Stránka, kterou hledáte, neexistuje nebo byla přesunuta.</p><a class="btn btn--volt btn--lg" href="${BASE}">Zpět na úvod ${arrow()}</a>
  <svg class="e404__svg" viewBox="0 0 600 120" aria-hidden="true"><path d="M0 60h250M350 60h250"/><circle cx="250" cy="60" r="6"/><circle cx="350" cy="60" r="6"/><path d="M256 58 340 26" class="e404__sw"/></svg></section>`;
  writeFileSync(join(dist, '404.html'), finish(page(c4, { title: 'Stránka nenalezena', desc: 'Stránka nenalezena.', noindex: true }, '', b4)));
}

// ───────────────────────── SEO soubory, manifest
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${company.domain}/${p.path}</loc><lastmod>2026-12-04</lastmod><priority>${p.priority}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${company.domain}/sitemap.xml\n`);
writeFileSync(join(dist, 'site.webmanifest'), JSON.stringify({ name: 'Málek Elektro', short_name: 'Málek Elektro', icons: [{ src: 'assets/brand/favicon.svg', sizes: 'any', type: 'image/svg+xml' }, { src: 'assets/brand/icon-512.png', sizes: '512x512', type: 'image/png' }], theme_color: '#111820', background_color: '#F4F5F0', display: 'standalone' }));
writeFileSync(join(dist, '.nojekyll'), '');

// statické zdroje src/assets → dist/assets
for (const dir of ['css', 'js']) {
  mkdirSync(join(dist, 'assets', dir), { recursive: true });
  for (const f of readdirSync(join(root, 'src/assets', dir))) copyFileSync(join(root, 'src/assets', dir, f), join(dist, 'assets', dir, f));
}
mkdirSync(join(dist, 'api'), { recursive: true });
copyFileSync(join(root, 'src/api/poptavka.php'), join(dist, 'api/poptavka.php'));
console.log(`Hotovo: ${pages.length + 1} stránek`);
