# Málek Elektro — nový web a vizuální identita

Návrh kompletně nové prezentace pro malek-elektro.cz (Jiří Málek, Břeclav, IČ 23648139).
Statický vícestránkový web generovaný z jednoho datového souboru, bez frameworku.

## Spuštění

```
npm install
npm run build     # logo → dist/assets/brand, stránky → dist/
npm run dev       # náhled http://localhost:5410 (simuluje odeslání poptávky)
```

Fotky: `npm run images` převede `raw/*.png` (AI) do WebP. Reálné fotky ze současného webu
jsou v `raw-real/` (originály 1920 px) a `raw-up/` (upscale 2× Magnific ultra-sublime, 3840 px),
na web jdou jako `dist/assets/img/r-*.webp`.

## Struktura

| Soubor | Obsah |
|---|---|
| `src/data.mjs` | veškerý obsah: firma, 7 služeb, FAQ, realizace, články, navigace |
| `src/layout.mjs` | hlavička, megamenu, patička, SEO hlava, JSON-LD (Electrician), ikony |
| `src/build.mjs` | šablony stránek → `dist/**/index.html`, sitemap.xml, robots.txt |
| `src/assets/css/site.css` | design systém (tokeny, typografie, komponenty, responzivita) |
| `src/assets/js/site.js` | odhalování, megamenu, plovoucí náhled služeb, paralaxa, filtry |
| `src/assets/js/form.js` | 4krokový poptávkový formulář, přílohy, záloha e-mailem |
| `src/api/poptavka.php` | příjem poptávky na hostingu (mail + přílohy + potvrzení zákazníkovi) |
| `tools/logo.mjs` | převod loga z `brand/` do webu (inline SVG, favicon, PNG ikony) |

Stránky (23): úvod, služby + 7 detailů, realizace + 4 detaily, o nás, časté dotazy, poradna + 3 články,
kontakt s poptávkou, ochrana osobních údajů, 404.

## Identita

- **Logo** — dodal grafik (2026-12-05), zdroj v `brand/`: `malek-elektro-logo.svg`, `malek-elektro-logo-inverzni.svg`, `malek-elektro-symbol.svg`, `malek-elektro-symbol-inverzni.svg`. `npm run logo` z nich udělá web verze, favicon a PNG ikony.
- **Barvy** — Graphite `#111820`, Electric Lime `#C5FA35`, Off White `#F4F5F0`, Steel Grey `#89949E`. Limetka nikdy jako text na světlém pozadí — jen podklad, štítek, zvýrazňovač, tlačítko; na tmavém i jako text a záře.
- **Písmo** — Archivo (rozšířený řez přes osu `wdth` pro nadpisy), JetBrains Mono pro technické popisky.
- **Soubory na webu** — `dist/assets/brand/`: logo, logo-inverse, symbol, symbol-inverse, favicon.svg, PNG ikony.

## Otevřené body (k potvrzení s klientem)

1. **Realizace** — fotky jsou skutečné ze současného webu, texty jsou ale odvozené z fotek.
   Doplnit lokalitu, rok a délku (pole `place`, `year`, `duration` v `src/data.mjs` se pak samy zobrazí)
   a potvrdit, že „původní“ a „nový“ elektroměrový rozvaděč jsou ze stejné zakázky.
2. **Oblast působnosti** — původní web ji neuvádí; seznam obcí je předpoklad.
3. **„Odpověď do 1 pracovního dne“, „prohlídka zdarma“** — potvrdit, jinak upravit texty.
4. **DSPS, revize, hero, O nás** nemají reálnou fotku — použity generované ilustrační (Magnific).
   Ideálně nafotit: portrét Jiřího Málka, hotový rozvaděč, měření při revizi.
5. **Formulář** — na hostingu s PHP funguje `api/poptavka.php` (nastavit `FROM` na schránku domény).
   Na GitHub Pages PHP neběží → formulář nabídne odeslání e-mailem s předvyplněným textem.
6. Text zásad ochrany osobních údajů je návrh — nechat zkontrolovat.
