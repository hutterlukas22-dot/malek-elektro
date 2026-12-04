# Nový web Málek Elektro: co stojí provoz a jak ho spustit

Web je hotový jako sada obyčejných souborů (HTML, CSS, obrázky). Poptávkový formulář
odesílá data malým PHP skriptem (`api/poptavka.php`), který je pošle e-mailem i s přílohami.
Potřebujete proto **hosting s PHP a e-mailovými schránkami** a **doménu**.

## Kolik to stojí na rok

| Položka | Cena za rok (orientačně) | Poznámka |
|---|---|---|
| Doména `malek-elektro.cz` (prodloužení) | cca **200–450 Kč** | liší se podle registrátora, viz níž |
| Hosting s PHP + e-maily (např. WEDOS NoLimit) | cca **500–1 100 Kč** | podle akce a toho, jestli je cena s DPH |
| **Celkem** | **cca 700–1 500 Kč / rok** | |

Ceny jsou z veřejných srovnání z roku 2026 a jen orientační — před objednáním je ověřte přímo
u poskytovatele. Pozor na akční cenu za první rok: rozhoduje **cena prodloužení** v dalších letech.

- Doména .cz (prodloužení na rok, dle srovnání Testado.cz z 7/2026): VEDOS 194 Kč, FORPSI 241 Kč,
  ACTIVE24 a Webglobe 434 Kč.
- WEDOS NoLimit se uvádí od cca 40 Kč měsíčně (akce), běžně kolem 90 Kč bez DPH měsíčně.
  Stejně dobře poslouží i FORPSI, Websupport, Active24 apod. — podmínkou je **PHP 8**,
  **funkce `mail()` nebo SMTP** a **e-mailové schránky na doméně**.

Navíc se neplatí nic: SSL certifikát (https) je u těchto hostingů zdarma.

## Jak je to teď

- Doménu i e-mail `jiri.malek@malek-elektro.cz` má dnes v rukou **Webnode** (DNS servery
  `ns1/ns2.register.it`, pošta jde na `imap.mail.webnode.com`).
- Až se web přestěhuje a Webnode se zruší, **přestane fungovat i e-mailová schránka**. Proto se
  musí přestěhovat zároveň s webem — postup níž s tím počítá.

## Postup krok za krokem

### 1. Objednat hosting
Objednat webhosting s PHP a e-maily (např. WEDOS NoLimit) pro doménu `malek-elektro.cz`.

### 2. Převést doménu
- Ve Webnode požádat o **převod domény** k jinému registrátorovi — nejjednodušší je ke stejné
  firmě jako hosting. Webnode vydá **AUTH-ID** (heslo pro převod), to se zadá u nového registrátora.
- Převod .cz domény obvykle zahrnuje i prodloužení o rok.
- Alternativa: doménu nechat, kde je, a jen ve Webnode změnit DNS servery na nový hosting.

### 3. Připravit e-maily (dřív, než se přepne doména!)
- Na novém hostingu založit schránky:
  - `jiri.malek@malek-elektro.cz` — sem budou chodit poptávky,
  - `web@malek-elektro.cz` — odesílací adresa webu (stačí schránka nebo alias).
- Starou poštu z Webnode zálohovat / přenést (např. v Thunderbirdu nebo Outlooku: připojit obě
  schránky přes IMAP a složky přetáhnout ze staré do nové).
- Na nové doméně musí být nastavené záznamy **SPF, DKIM a DMARC** — velcí hostingoví poskytovatelé
  je zakládají sami, stačí zkontrolovat. Bez nich končí poptávky ve spamu.

### 4. Nahrát web
- Obsah složky `dist/` nahrát přes FTP do kořenové složky webu (u WEDOS `www/`).
  Na hosting **nenahrávat** verzi z GitHub Pages — pro vlastní doménu se web sestaví příkazem
  `npm run build` (bez proměnné `BASE`).
- V administraci hostingu zapnout **HTTPS (Let's Encrypt)** a přesměrování na https.

### 5. Nastavit formulář
V souboru `api/poptavka.php` jsou nahoře dva řádky:

```php
const TO   = 'jiri.malek@malek-elektro.cz';   // kam chodí poptávky
const FROM = 'web@malek-elektro.cz';          // odesílatel, musí být na stejné doméně
```

- Pokud mají poptávky chodit jinam (nebo na víc adres), stačí změnit `TO`.
- Formulář povoluje až 5 příloh po 10 MB. V nastavení PHP na hostingu zkontrolovat, že
  `upload_max_filesize` je aspoň 10M a `post_max_size` aspoň 50M (jinak limity snížit).
- Zákazník po odeslání dostane potvrzovací e-mail, Jiří dostane poptávku se všemi údaji a přílohami.
  Na odpověď stačí v e-mailu kliknout „Odpovědět“ — jde rovnou zákazníkovi.

### 6. Otestovat
1. Na webu vyplnit poptávku i s fotkou a odeslat.
2. Zkontrolovat, že přišla do `jiri.malek@…` (a ne do spamu) a že přišlo potvrzení na zadaný e-mail.
3. Zkusit to z mobilu.

### 7. Po spuštění
- Přidat web do **Google Search Console** a odeslat `sitemap.xml` (je součástí webu).
- Aktualizovat odkaz na web v **Google Business profilu (Mapy)** a na Firmy.cz.
- Doménu nechat prodlužovat automaticky, ať nepropadne.

---

**Co je ještě potřeba od Jiřího:** potvrdit oblast působnosti, doplnit u realizací lokalitu a rok,
ideálně dodat vlastní fotky (portrét, hotový rozvaděč, měření při revizi). Podrobně v `README.md`.
