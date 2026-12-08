// Málek Elektro — interakce webu (bez závislostí)
(() => {
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Rozdělení nadpisů na slova pro animaci odhalení
  d.querySelectorAll('[data-split]').forEach(el => {
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const w = d.createElement('span'); w.className = 'w';
          const s = d.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
          w.append(s); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el);
  });

  // Odhalení při scrollu
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  d.querySelectorAll('[data-reveal], [data-split], [data-circuit], .cta, .area__map').forEach(el => io.observe(el));
  d.querySelectorAll('.area__map .map__pt').forEach((p, i) => p.style.setProperty('--i', i));
  // nadpisy nad ohybem odhalit hned
  requestAnimationFrame(() => d.querySelectorAll('.hero [data-split], .phero [data-split], .shero [data-split], .article__head [data-split], .about-hero [data-split], .contact [data-split]').forEach(el => el.classList.add('is-in')));

  // Hlavička: stín po odscrollování, schování při scrollu dolů
  const hdr = d.querySelector('[data-hdr]');
  let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hdr.classList.toggle('is-scrolled', y > 20);
    hdr.classList.toggle('is-hidden', y > 400 && y > lastY && !d.body.classList.contains('menu-open'));
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobilní menu
  const burger = d.querySelector('[data-burger]'), mnav = d.querySelector('[data-mnav]');
  burger?.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', open);
    mnav.hidden = !open; d.body.classList.toggle('menu-open', open);
    requestAnimationFrame(() => mnav.classList.toggle('is-open', open));
  });
  d.addEventListener('keydown', e => { if (e.key === 'Escape' && burger?.getAttribute('aria-expanded') === 'true') burger.click(); });

  // Megamenu: náhled fotky dle položky
  const prev = d.querySelector('.mega__preview img');
  d.querySelectorAll('.mega__list a').forEach(a => a.addEventListener('mouseenter', () => { if (prev && prev.src !== a.dataset.preview) { prev.style.opacity = 0; setTimeout(() => { prev.src = a.dataset.preview; prev.style.opacity = 1; }, 150); } }));

  // Seznam služeb: plovoucí náhled za kurzorem
  const sv = d.querySelector('[data-hover-preview]');
  if (sv && matchMedia('(hover: hover) and (min-width: 961px)').matches && !reduce) {
    const fl = sv.querySelector('.svc__float'), img = fl.querySelector('img');
    let x = 0, y = 0, cx = 0, cy = 0, raf;
    const loop = () => { cx += (x - cx) * .14; cy += (y - cy) * .14; fl.style.transform = `translate3d(${cx + 28}px, ${cy - 110}px, 0) rotate(${(x - cx) * .03}deg)`; raf = requestAnimationFrame(loop); };
    sv.querySelectorAll('.svc__row').forEach(r => {
      r.addEventListener('mouseenter', () => { img.src = r.dataset.img; fl.classList.add('is-on'); if (!raf) loop(); });
      r.addEventListener('mouseleave', () => fl.classList.remove('is-on'));
    });
    sv.addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
  }

  // Jemná paralaxa velkých fotek
  const par = [...d.querySelectorAll('[data-parallax] img, .hero__media img')];
  if (par.length && !reduce) {
    const tick = () => {
      par.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.translate = `0 ${(p * -8).toFixed(2)}%`;
      });
    };
    addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick();
  }

  // Filtr realizací
  const fl = d.querySelector('[data-filters]');
  fl?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    fl.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    d.querySelectorAll('[data-scope]').forEach(c => { c.hidden = b.dataset.f !== '*' && !c.dataset.scope.split('|').includes(b.dataset.f); });
  });

  // FAQ: zvýraznění aktivní kategorie
  const fn = d.querySelectorAll('.faq-page__nav a');
  if (fn.length) {
    const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) fn.forEach(a => a.classList.toggle('is-on', a.hash === '#' + e.target.id)); }), { rootMargin: '-40% 0px -55% 0px' });
    d.querySelectorAll('.faq-page__cat').forEach(s => so.observe(s));
  }
})();

// Pás fotek z terénu: tažení myší
document.querySelectorAll('[data-drag]').forEach(t => {
  let down = false, sx = 0, sl = 0;
  t.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = t.scrollLeft; t.classList.add('is-drag'); });
  addEventListener('pointerup', () => { down = false; t.classList.remove('is-drag'); });
  t.addEventListener('pointermove', e => { if (down) t.scrollLeft = sl - (e.clientX - sx); });
});

// Leaflet z cdnjs (načte se jednou, až je mapa potřeba)
let leaflet;
const load = () => leaflet || (leaflet = new Promise((res, rej) => {
  if (window.L) return res();
  const css = document.createElement('link'); css.rel = 'stylesheet';
  css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.append(css);
  const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
  s.onload = res; s.onerror = rej; document.head.append(s);
}));

// Mapa sídla (Kontakt): vlastní černý pin se symbolem z loga
document.querySelectorAll('[data-pin]').forEach(el => {
  const init = async () => {
    await load();
    const L = window.L, { lat, lng } = JSON.parse(el.dataset.pin);
    const map = L.map(el, { scrollWheelZoom: false }).setView([lat, lng], 15);
    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    const sym = document.querySelector('[data-pin-icon]').innerHTML;
    L.marker([lat, lng], { title: el.getAttribute('aria-label') || '', icon: L.divIcon({ className: 'pin', html: `<span class="pin__body">${sym}</span><span class="pin__pulse"></span>`, iconSize: [64, 80], iconAnchor: [32, 80] }) }).addTo(map);
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); init().catch(() => {}); } }, { rootMargin: '400px' }).observe(el);
});

// Mapa působnosti: dlaždice OpenStreetMap, načte se až při přiblížení k sekci
document.querySelectorAll('[data-map]').forEach(el => {
  const init = async () => {
    await load();
    const L = window.L, pts = JSON.parse(el.dataset.points);
    // nepravidelná oblast: obrys vyhlazený Chaikinem (zůstává uvnitř zadaných bodů, tedy na české straně hranice)
    let poly = JSON.parse(el.dataset.area);
    for (let k = 0; k < 1; k++) poly = poly.flatMap((p, i) => { const q = poly[(i + 1) % poly.length]; return [[p[0] * .75 + q[0] * .25, p[1] * .75 + q[1] * .25], [p[0] * .25 + q[0] * .75, p[1] * .25 + q[1] * .75]]; });
    const map = L.map(el, { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(poly[0], 9);
    map.attributionControl.setPrefix(false);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    L.polygon(poly, { color: '#111820', weight: 7, opacity: .9, fill: false, interactive: false }).addTo(map);
    const area = L.polygon(poly, { color: '#C5FA35', weight: 4, fillColor: '#C5FA35', fillOpacity: .18, interactive: false }).addTo(map);
    const bounds = area.getBounds();
    pts.forEach(([n, lat, lng, main]) => {
      L.circleMarker([lat, lng], main ? { radius: 10, color: '#111820', weight: 3, fillColor: '#C5FA35', fillOpacity: 1 } : { radius: 5, color: '#111820', weight: 2, fillColor: '#F4F5F0', fillOpacity: 1 })
        .addTo(map).bindTooltip(n, { permanent: true, direction: 'right', offset: [main ? 8 : 4, 0], className: 'map-lbl' + (main ? ' map-lbl--main' : '') });
    });
    map.fitBounds(bounds, { padding: [12, 12] });
    addEventListener('resize', () => map.fitBounds(bounds, { padding: [12, 12] }));
  };
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); init().catch(() => {}); } }, { rootMargin: '400px' }).observe(el);
});

// Carousel referencí: posun šipkami, swipe/scroll-snap, počítadlo a ukazatel postupu
document.querySelectorAll('[data-carousel]').forEach(car => {
  const track = car.querySelector('.voices__track');
  const slides = [...track.children];
  const prev = car.querySelector('[data-prev]'), next = car.querySelector('[data-next]');
  const cur = car.querySelector('[data-cur]'), bar = car.querySelector('[data-bar]');
  const idx = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: Math.max(0, Math.min(slides.length - 1, i)) * track.clientWidth });
  const update = () => {
    const i = idx();
    cur.textContent = String(i + 1).padStart(2, '0');
    bar.style.setProperty('--p', (i + 1) / slides.length);
    prev.disabled = i <= 0; next.disabled = i >= slides.length - 1;
  };
  prev.addEventListener('click', () => go(idx() - 1));
  next.addEventListener('click', () => go(idx() + 1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx() - 1); } });
  let t; track.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(update, 60); }, { passive: true });
  addEventListener('resize', update);
  update();
});
