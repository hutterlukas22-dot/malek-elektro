// Vícekrokový poptávkový formulář: validace po krocích, přílohy, souhrn, odeslání přes fetch, záloha e-mailem
(() => {
  const f = document.querySelector('[data-qf]');
  if (!f) return;
  const steps = [...f.querySelectorAll('.qf__step')];
  const labels = [...f.querySelectorAll('.qf__steps li')];
  const bar = f.querySelector('.qf__bar span');
  const btnPrev = f.querySelector('[data-prev]'), btnNext = f.querySelector('[data-next]'), btnSend = f.querySelector('[data-submit]');
  const MAX_FILES = 5, MAX_SIZE = 10 * 1024 * 1024;
  let cur = 0;

  // Předvyplnění služby z URL (?sluzba=slug)
  const pre = new URLSearchParams(location.search).get('sluzba');
  if (pre) f.querySelectorAll('[data-slug]').forEach(i => { if (i.dataset.slug === pre) i.checked = true; });

  const val = n => (f.elements[n]?.value || '').trim();
  const checked = n => [...f.querySelectorAll(`[name="${n}"]:checked`)].map(i => i.value);
  const err = (k, on) => f.querySelector(`[data-err="${k}"]`).classList.toggle('is-on', on);
  const mark = (n, bad) => f.elements[n]?.setAttribute('aria-invalid', bad);

  const validators = {
    1: () => checked('sluzby[]').length > 0,
    2: () => { const ok1 = checked('objekt').length > 0, ok2 = !!val('lokalita'); mark('lokalita', !ok2); return ok1 && ok2; },
    3: () => { const fl = [...f.elements['prilohy[]'].files]; return fl.length <= MAX_FILES && fl.every(x => x.size <= MAX_SIZE); },
    4: () => {
      const okN = val('jmeno').length > 2, okT = /^[+\d][\d\s]{8,}$/.test(val('telefon')), okE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')), okS = f.elements.souhlas.checked;
      mark('jmeno', !okN); mark('telefon', !okT); mark('email', !okE);
      return okN && okT && okE && okS;
    },
  };

  function go(i) {
    steps[cur].classList.remove('is-on');
    cur = i;
    steps[cur].classList.add('is-on');
    labels.forEach((l, k) => { l.classList.toggle('is-on', k === cur); l.classList.toggle('is-done', k < cur); });
    bar.style.width = `${(cur + 1) * 25}%`;
    btnPrev.hidden = cur === 0;
    btnNext.hidden = cur === steps.length - 1;
    btnSend.hidden = cur !== steps.length - 1;
    if (cur === steps.length - 1) summary();
    const top = f.getBoundingClientRect().top + scrollY - 90;
    if (scrollY > top) scrollTo({ top, behavior: 'smooth' });
    steps[cur].querySelector('input, textarea')?.focus({ preventScroll: true });
  }

  function summary() {
    const rows = [['Služby', checked('sluzby[]').join(', ')], ['Objekt', checked('objekt')[0]], ['Lokalita', val('lokalita')], ['Plocha', val('plocha') && val('plocha') + ' m²'], ['Termín', checked('termin')[0]], ['Přílohy', f.elements['prilohy[]'].files.length || '']];
    f.querySelector('[data-summary]').innerHTML = rows.filter(r => r[1]).map(([k, v]) => `<span><b>${k}:</b> ${String(v).replace(/</g, '&lt;')}</span>`).join('');
  }

  btnNext.addEventListener('click', () => {
    const k = cur + 1, ok = validators[k]();
    err(k, !ok);
    if (ok) go(cur + 1);
  });
  btnPrev.addEventListener('click', () => go(cur - 1));
  f.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && cur < steps.length - 1) { e.preventDefault(); btnNext.click(); } });
  f.addEventListener('change', e => { const k = cur + 1; if (f.querySelector(`[data-err="${k}"]`).classList.contains('is-on')) err(k, !validators[k]()); });

  // Přílohy
  const drop = f.querySelector('[data-drop]'), input = drop.querySelector('input'), list = f.querySelector('[data-files]');
  const fmt = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' kB';
  input.addEventListener('change', () => {
    list.innerHTML = [...input.files].map(x => `<li>${x.name.replace(/</g, '&lt;')} / ${fmt(x.size)}${x.size > MAX_SIZE ? ' — příliš velký' : ''}</li>`).join('');
    err(3, !validators[3]());
  });
  ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, () => drop.classList.add('is-over')));
  ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, () => drop.classList.remove('is-over')));

  // Text pro zálohu e-mailem
  const mailBody = () => [`Služby: ${checked('sluzby[]').join(', ')}`, `Objekt: ${checked('objekt')[0] || ''}`, `Lokalita: ${val('lokalita')}`, `Plocha: ${val('plocha')}`, `Termín: ${checked('termin')[0] || ''}`, '', val('popis'), '', `${val('jmeno')}`, `${val('telefon')}`, `${val('email')}`].join('\n');

  f.addEventListener('submit', async e => {
    e.preventDefault();
    const ok = validators[4](); err(4, !ok); if (!ok) return;
    if (val('web')) return; // honeypot
    f.classList.add('is-sending');
    btnSend.firstChild.textContent = 'Odesílám… ';
    const failBox = f.querySelector('[data-fail]');
    failBox.hidden = true;
    try {
      const res = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || res.status);
      steps.forEach(s => s.classList.remove('is-on'));
      f.querySelector('.qf__head').hidden = true;
      f.querySelector('.qf__nav').hidden = true;
      f.querySelector('[data-ref]').textContent = data.id || '';
      f.querySelector('[data-done]').hidden = false;
      window.dataLayer?.push({ event: 'poptavka_odeslana' });
    } catch {
      const a = failBox.querySelector('[data-mailto]');
      a.href = `mailto:${f.dataset.mail}?subject=${encodeURIComponent('Poptávka z webu — ' + val('jmeno'))}&body=${encodeURIComponent(mailBody())}`;
      failBox.hidden = false;
    } finally {
      f.classList.remove('is-sending');
      btnSend.firstChild.textContent = 'Odeslat poptávku ';
    }
  });
})();
