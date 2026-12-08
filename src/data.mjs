// Obsah webu Málek Elektro — jediný zdroj pravdy pro texty, služby, realizace, FAQ a články.
// Ověřená fakta z původního webu: jméno, IČ, adresa, telefon, e-mail, nabídka (elektroinstalace, rozvaděče,
// jističe, zásuvky, osvětlení, projekce DSPS, zajištění revizí). Vše ostatní je návrh textu k odsouhlasení.

export const company = {
  name: 'Málek Elektro',
  person: 'Jiří Málek',
  ico: '23648139',
  street: 'Mahenova 2797/8',
  city: 'Břeclav',
  zip: '690 02',
  phone: '+420 721 552 498',
  phoneHref: 'tel:+420721552498',
  email: 'jiri.malek@malek-elektro.cz',
  domain: 'https://www.malek-elektro.cz',
  geo: { lat: 48.7590, lng: 16.8820 },
  // Předpoklad návrhu (původní web oblast neuvádí) — potvrdit s klientem
  area: ['Břeclav', 'Brno', 'Poštorná', 'Charvátská Nová Ves', 'Lednice', 'Valtice', 'Mikulov', 'Podivín', 'Velké Bílovice',
    'Hustopeče', 'Lanžhot', 'Rakvice', 'Hodonín'],
  // Profily s hodnocením. Prázdný odkaz = profil se teprve zakládá (na webu „připravujeme“).
  // Google: sem vložit odkaz „Požádat o recenze“ z Google Business Profilu, až bude založený.
  profiles: {
    firmy: 'https://www.firmy.cz/detail/13897336-elektroinstalace-malek-breclav.html',
    google: '',
  },
};

// Reference od klientů — doslovně, jen s opravou překlepů. Nové přidávat nahoru.
// project = slug realizace, ke které reference patří (nepovinné), img = náhled (nepovinné)
export const testimonials = [
  {
    name: 'Martin Tuček', place: 'Lednice', what: 'Elektroinstalace celého domu',
    text: 'Jirka mi dělal elektřinu v celém domě v Lednici. Musím vyzdvihnout především preciznost jeho práce a dobrou komunikaci. Doporučuju.',
    project: 'elektroinstalace-rodinneho-domu-lednice', img: 'l-lednice-rozvadec',
  },
];

export const services = [
  {
    slug: 'elektroinstalace-rodinne-domy-byty', num: '01', img: 'r-drevostavba-podlaha',
    name: 'Elektroinstalace rodinných domů a bytů',
    short: 'Kompletní rozvody pro novostavby i byty — od rozkreslení obvodů po zapojení posledního vypínače.',
    title: 'Elektroinstalace rodinných domů a bytů | Břeclav',
    desc: 'Kompletní elektroinstalace novostaveb rodinných domů a bytů v Břeclavi a okolí. Rozvody, rozvaděč, zásuvky, osvětlení, revize i dokumentace DSPS na jednom místě.',
    lead: 'Nová elektroinstalace je jediná část domu, kterou po omítnutí už nikdy neuvidíte. Proto ji navrhujeme a montujeme tak, aby fungovala desítky let a šla snadno rozšířit.',
    includes: ['Rozkreslení obvodů podle dispozice a vašeho způsobu bydlení', 'Hrubé rozvody kabelů, krabice, chráničky a trasy v podlaze', 'Osazení a zapojení domovního rozvaděče', 'Kompletace: zásuvky, vypínače, svítidla a spotřebiče', 'Příprava na fotovoltaiku, wallbox nebo tepelné čerpadlo', 'Zajištění výchozí revize a podklady pro DSPS'],
    for: ['Novostavby rodinných domů', 'Byty v developerských projektech', 'Přístavby, podkroví a garáže'],
    steps: [['Prohlídka a zadání', 'Projdeme dispozici, rozmístění spotřebičů a vaše plány do budoucna.'], ['Návrh a nabídka', 'Připravíme rozpis obvodů a transparentní cenovou nabídku.'], ['Hrubá montáž', 'Rozvody, krabice a trasy před omítkami, s fotodokumentací tras.'], ['Kompletace a revize', 'Zapojení koncových prvků, rozvaděče a předání s revizní zprávou.']],
    faq: [0, 1, 4],
  },
  {
    slug: 'rekonstrukce-elektroinstalace', num: '02', img: 'r-rekonstrukce-drazky',
    name: 'Rekonstrukce elektroinstalací',
    short: 'Výměna starých hliníkových a nevyhovujících rozvodů v bytech i domech — bezpečně a s minimem nepořádku.',
    title: 'Rekonstrukce elektroinstalace bytu a domu | Břeclav',
    desc: 'Rekonstrukce elektroinstalace v bytech a rodinných domech: výměna hliníkových rozvodů, nový rozvaděč, proudové chrániče a revize. Břeclav, Mikulov, Hodonín a okolí.',
    lead: 'Starší rozvody nepočítaly s indukční deskou, myčkou ani klimatizací. Rekonstrukce vrátí elektroinstalaci bezpečnost a připraví ji na to, jak dnes skutečně bydlíte.',
    includes: ['Posouzení stávajícího stavu a měření', 'Demontáž starých hliníkových rozvodů', 'Nové měděné rozvody a rozdělení do více obvodů', 'Nový rozvaděč s proudovými chrániči', 'Etapová realizace v obývaném bytě po domluvě', 'Revize a dokumentace skutečného provedení'],
    for: ['Byty v panelových a cihlových domech', 'Starší rodinné domy', 'Byty před prodejem nebo pronájmem'],
    steps: [['Diagnostika', 'Změříme a zdokumentujeme současný stav rozvodů.'], ['Plán etap', 'Navrhneme postup tak, abyste v bytě mohli co nejdéle fungovat.'], ['Výměna rozvodů', 'Drážky, nové kabely, krabice a rozvaděč.'], ['Revize a předání', 'Revizní zpráva a předání podkladů pro správce nebo SVJ.']],
    faq: [2, 3, 7],
  },
  {
    slug: 'rozvadece', num: '03', img: 'r-elektromerovy-rozvadec',
    name: 'Montáž a výměna rozvaděčů',
    short: 'Domovní rozvaděče zapojené s pečlivostí, která je vidět. Jističe, chrániče, přepěťové ochrany.',
    title: 'Montáž a výměna domovního rozvaděče | Málek Elektro',
    desc: 'Montáž a výměna domovních rozvaděčů, jističů, proudových chráničů a přepěťových ochran. Přehledné zapojení, popis obvodů a revize. Břeclav a okolí.',
    lead: 'Rozvaděč je srdce celé elektroinstalace. Dobře zapojený rozvaděč poznáte na první pohled — přehledné vodiče, popsané obvody a rezerva pro budoucí rozšíření.',
    includes: ['Návrh rozvaděče podle počtu a typu obvodů', 'Výměna starých pojistek za jističe', 'Proudové chrániče a kombinované ochrany', 'Přepěťové ochrany', 'Popis obvodů a dokumentace zapojení', 'Revize rozvaděče'],
    for: ['Rodinné domy a byty', 'Rekonstrukce a rozšíření instalace', 'Připojení FVE, wallboxu či tepelného čerpadla'],
    steps: [['Kontrola stávajícího stavu', 'Zjistíme kapacitu, počet obvodů a případné závady.'], ['Návrh osazení', 'Navrhneme přístroje a rezervu pro budoucí rozšíření.'], ['Výměna', 'Montáž proběhne zpravidla během jednoho dne s krátkou odstávkou.'], ['Popis a revize', 'Každý obvod popsaný, předání s revizní zprávou.']],
    faq: [3, 5, 6],
  },
  {
    slug: 'opravy-elektroinstalace', num: '04', img: 'r-puvodni-rozvadec',
    name: 'Opravy elektroinstalací',
    short: 'Vypadávající jistič, nefunkční zásuvka nebo světlo. Najdeme příčinu, ne jen projev.',
    title: 'Opravy elektroinstalace a hledání závad | Břeclav',
    desc: 'Opravy elektroinstalace v Břeclavi a okolí: vypadávající jističe a chrániče, nefunkční zásuvky a světla, hledání závad měřením. Rychlé a poctivé řešení.',
    lead: 'Opakovaně vypadávající chránič není rozmar, ale signál. Závadu hledáme systematicky měřením, abychom opravili příčinu a ne jen její projev.',
    includes: ['Diagnostika a hledání závad měřením', 'Opravy vypadávajících jističů a chráničů', 'Výměna poškozených zásuvek, vypínačů a krabic', 'Opravy po zatečení nebo přetížení obvodu', 'Doporučení dalších kroků a odhad nákladů', 'Případná revize po opravě'],
    for: ['Domácnosti', 'Pronajímatelé a správci bytů', 'Malé provozovny'],
    steps: [['Popis problému', 'Zavolejte nebo pošlete poptávku s fotkou.'], ['Diagnostika na místě', 'Měřením najdeme příčinu závady.'], ['Oprava', 'Běžné opravy řešíme na místě během jedné návštěvy.'], ['Doporučení', 'Řekneme, jestli jde o ojedinělou závadu, nebo o stav celé instalace.']],
    faq: [5, 2, 8],
  },
  {
    slug: 'zasuvky-vypinace-osvetleni', num: '05', img: 'r-kuchyn-hotovo',
    name: 'Montáž zásuvek, vypínačů a osvětlení',
    short: 'Designové vypínače, LED profily, závěsná svítidla i chytré ovládání. Světlo, které sedí do interiéru.',
    title: 'Montáž zásuvek, vypínačů a osvětlení | Málek Elektro',
    desc: 'Montáž a výměna zásuvek, vypínačů a svítidel včetně LED pásků, profilů a chytrého ovládání osvětlení. Břeclav, Mikulov, Hustopeče a okolí.',
    lead: 'Vypínač držíte v ruce každý den a světlo dělá z místnosti domov. Montujeme koncové prvky s citem pro detail a návaznost na interiér.',
    includes: ['Výměna a doplnění zásuvek a vypínačů', 'Montáž svítidel, lustrů a závěsných světel', 'LED pásky a profily včetně napájecích zdrojů', 'Venkovní osvětlení a osvětlení zahrady', 'Chytré ovládání osvětlení', 'Rozšíření obvodů pro nové spotřebiče'],
    for: ['Nové interiéry a rekonstrukce', 'Kuchyně a koupelny', 'Terasy a zahrady'],
    steps: [['Výběr a rozmístění', 'Doporučíme řadu vypínačů a umístění zásuvek.'], ['Příprava', 'Ověříme obvody a případně doplníme přívody.'], ['Montáž', 'Čistá montáž s ohledem na hotový interiér.'], ['Nastavení', 'Seřídíme stmívání, scény a chytré ovládání.']],
    faq: [6, 4, 0],
  },
  {
    slug: 'projektova-dokumentace-dsps', num: '06', img: 'dsps',
    name: 'Projektová dokumentace DSPS',
    short: 'Dokumentace skutečného provedení elektroinstalace pro kolaudaci, banku i budoucí úpravy.',
    title: 'Projektová dokumentace DSPS elektroinstalace | Břeclav',
    desc: 'Zpracování projektové dokumentace skutečného provedení stavby (DSPS) pro elektroinstalace rodinných domů a bytů. Podklad pro kolaudaci a budoucí úpravy.',
    lead: 'Dokumentace skutečného provedení zachycuje, jak byla elektroinstalace opravdu zrealizována. Hodí se při kolaudaci i za deset let, až budete vrtat do zdi.',
    includes: ['Výkresy rozvodů podle skutečného provedení', 'Schéma zapojení rozvaděče', 'Technická zpráva', 'Podklad pro kontrolní prohlídku stavby', 'Digitální i tištěná podoba', 'Návaznost na revizní zprávu'],
    for: ['Novostavby před kolaudací', 'Rekonstrukce s úpravou rozvodů', 'Majitelé bez původní dokumentace'],
    steps: [['Podklady', 'Projdeme projekt, fotodokumentaci tras a skutečný stav.'], ['Zaměření', 'Ověříme rozmístění prvků a trasy na místě.'], ['Zpracování', 'Výkresy, schéma rozvaděče a technická zpráva.'], ['Předání', 'Dokumentace v PDF i tištěná, připravená pro úřad.']],
    faq: [9, 10, 1],
  },
  {
    slug: 'revize-elektroinstalace', num: '07', img: 'revize-rz',
    name: 'Zajištění revizí elektroinstalací',
    short: 'Výchozí i pravidelné revize ve spolupráci s revizním technikem. Revizní zprávu dostanete bez starostí.',
    title: 'Revize elektroinstalace — zajištění | Málek Elektro Břeclav',
    desc: 'Zajištění výchozích a pravidelných revizí elektroinstalace pro rodinné domy, byty a pronajímatele. Revizní zpráva pro kolaudaci, pojišťovnu i nájemníky.',
    lead: 'Revize potvrzuje, že je elektroinstalace bezpečná a odpovídá normám. Zajistíme ji jako součást naší zakázky i samostatně — včetně případného odstranění závad.',
    includes: ['Výchozí revize nové elektroinstalace', 'Pravidelné revize pro pronajímatele a správce', 'Revize před prodejem nebo převzetím nemovitosti', 'Odstranění zjištěných závad', 'Revizní zpráva pro kolaudaci a pojišťovnu', 'Připomenutí termínu další revize'],
    for: ['Novostavby a rekonstrukce', 'Pronajímatelé bytů', 'Kupující a prodávající nemovitostí'],
    steps: [['Objednání', 'Domluvíme termín a rozsah revize.'], ['Prohlídka a měření', 'Revizní technik prověří instalaci a změří ochrany.'], ['Odstranění závad', 'Případné nedostatky opravíme.'], ['Revizní zpráva', 'Dostanete zprávu a termín další revize.']],
    faq: [7, 8, 9],
  },
];

export const faq = [
  { q: 'Kolik stojí elektroinstalace rodinného domu?', a: 'Cena závisí na velikosti domu, počtu obvodů, typu rozvaděče a vybavení (např. příprava na fotovoltaiku nebo chytré ovládání). Po prohlídce nebo podle projektu připravíme položkovou nabídku, ve které uvidíte, za co platíte.', cat: 'Cena a termíny' },
  { q: 'Musím mít na elektroinstalaci projekt?', a: 'U novostavby je projekt elektroinstalace součástí projektové dokumentace stavby. Po dokončení se zpracovává dokumentace skutečného provedení (DSPS), kterou vám připravíme.', cat: 'Projekt a dokumentace' },
  { q: 'Poznám, že mám v bytě hliníkové rozvody?', a: 'Hliníkové vodiče mají stříbrošedou barvu a byly běžné v bytech zhruba od 60. do 80. let. Typickými příznaky jsou uvolněné spoje, teplé zásuvky nebo blikající světla. Jistotu dá prohlídka a měření.', cat: 'Rekonstrukce' },
  { q: 'Dá se rekonstrukce elektroinstalace udělat za provozu bytu?', a: 'Ano, po etapách. Postup naplánujeme tak, abyste měli většinu času funkční alespoň část obvodů. Nejvíce prachu vzniká při frézování drážek — chráníme podlahy i nábytek.', cat: 'Rekonstrukce' },
  { q: 'Připravíte instalaci na fotovoltaiku nebo wallbox?', a: 'Ano. Už při návrhu počítáme s rezervou v rozvaděči a s trasami pro budoucí fotovoltaiku, tepelné čerpadlo nebo nabíjení elektromobilu.', cat: 'Elektroinstalace' },
  { q: 'Proč mi neustále vypadává proudový chránič?', a: 'Nejčastěji jde o vadný spotřebič, vlhkost v krabici nebo venkovní zásuvce, případně o poškozenou izolaci. Příčinu najdeme postupným odpojováním obvodů a měřením.', cat: 'Opravy' },
  { q: 'Vyměníte jen pár zásuvek a vypínačů?', a: 'Ano, i menší zakázky děláme rádi. Pokud při výměně narazíme na nevyhovující stav, upozorníme vás na něj a doporučíme řešení.', cat: 'Elektroinstalace' },
  { q: 'Jak často je potřeba revize elektroinstalace?', a: 'Lhůty pravidelných revizí se řídí normou ČSN 33 1500 a druhem prostředí. U pronajímaných bytů se běžně provádí jednou za několik let a vždy při změně nájemníka je vhodné stav ověřit. Konkrétní interval vám doporučí revizní technik.', cat: 'Revize' },
  { q: 'Odstraníte závady, které zjistí revize?', a: 'Ano. Zjištěné závady opravíme a zajistíme opakované ověření, abyste měli čistou revizní zprávu.', cat: 'Revize' },
  { q: 'Co je DSPS a kdy ji potřebuji?', a: 'DSPS je dokumentace skutečného provedení stavby. Zachycuje, jak byla elektroinstalace skutečně provedena, a předkládá se zejména u kontrolní prohlídky novostavby. Hodí se i pro budoucí úpravy.', cat: 'Projekt a dokumentace' },
  { q: 'Zpracujete DSPS i na instalaci, kterou jste nedělali?', a: 'Ano, po zaměření skutečného stavu. Pokud chybí fotodokumentace tras, ověříme je měřením a podle dostupných podkladů.', cat: 'Projekt a dokumentace' },
  { q: 'V jaké oblasti působíte?', a: 'Sídlíme v Břeclavi a pracujeme na Břeclavsku i v Brně a okolí — v Břeclavi, Mikulově, Valticích, Lednici, Podivíně, Hustopečích, Hodoníně a okolních obcích. U větších zakázek se domluvíme i na vzdálenějších místech.', cat: 'Cena a termíny' },
  { q: 'Kolik vás je?', a: 'Jsme tři elektrikáři. Každý má vlastní živnostenský list (OSVČ), ale na zakázkách pracujeme společně. Domlouváte se s jedním konkrétním elektrikářem, který za zakázku odpovídá, a podle potřeby přiloží ruku k dílu i ostatní.', cat: 'Cena a termíny' },
  { q: 'Jak rychle můžete přijet?', a: 'Termín závisí na aktuální vytíženosti a rozsahu zakázky. Po odeslání poptávky se vám ozveme a navrhneme nejbližší možný termín prohlídky.', cat: 'Cena a termíny' },
];

// Realizace = SKUTEČNÉ fotky z galerie původního webu malek-elektro.cz (upscale 2× Magnific).
// Texty jsou odvozené z fotek — lokalitu, rok a detaily doplnit s klientem (pole place/year jsou zatím prázdná).
export const projects = [
  {
    slug: 'elektroinstalace-rodinneho-domu-lednice', img: 'l-lednice-obyvak',
    gallery: ['l-lednice-rozvodnice-stavba', 'l-lednice-rozvadec', 'l-lednice-kuchyn', 'l-lednice-kuchyn-obyvak'],
    name: 'Elektroinstalace celého rodinného domu', place: 'Lednice', type: 'Rodinný dům', year: '',
    scope: ['Elektroinstalace', 'Rozvaděč', 'Zásuvky a osvětlení'], duration: '',
    lead: 'Kompletní elektroinstalace rodinného domu v Lednici — od tras a rozvaděče po kuchyň a LED osvětlení pod trámovým stropem.',
    before: 'Dům potřeboval elektroinstalaci v celém rozsahu: rozvody do všech místností, nový domovní rozvaděč a připravené přívody pro kuchyň a osvětlení.',
    solution: 'Do zdi jsme osadili rozvodnici a svedli do ní chráničky všech obvodů. Rozvaděč jsme zapojili s přehledně uspořádanými a popsanými přístroji. V kuchyni jsou zásuvky a přívody podle linky a LED pásek pod skříňkami, v obytném prostoru nepřímé LED osvětlení podél trámů a závěsná světla.',
    result: 'Hotový dům s čistou a přehlednou elektroinstalací. Klient vyzdvihl hlavně preciznost práce a komunikaci během zakázky.',
  },
  {
    slug: 'rekonstrukce-elektroinstalace-bytu', img: 'r-rekonstrukce-drazky',
    gallery: ['r-drazky-popisky', 'r-rekonstrukce-kuchyn', 'r-rekonstrukce-koupelna', 'r-chodba-rekonstrukce', 'r-pokoj-po-omitkach', 'r-pokoj-pred-malovanim', 'r-kuchyn-hotovo', 'r-bytovy-dum'],
    name: 'Kompletní rekonstrukce elektroinstalace bytu', place: '', type: 'Rekonstrukce bytu', year: '',
    scope: ['Rekonstrukce', 'Zásuvky a osvětlení', 'Rozvaděč', 'Revize'], duration: '',
    lead: 'Byt v cihlovém bytovém domě. Nové rozvody ve všech místnostech, přizpůsobené nové kuchyni s indukcí, troubou a LED osvětlením linky.',
    before: 'Původní rozvody a rozmístění zásuvek neodpovídaly nové dispozici kuchyně ani dnešním spotřebičům. Pod obklady a tapetami byly staré vedení, které nešlo rozumně opravit po částech.',
    solution: 'Vyfrézovali jsme nové drážky a vedli rozvody podle nového rozmístění kuchyňské linky — každý spotřebič má na zdi vyznačený přívod (LED, indukce, trouba). Elektroinstalaci jsme obnovili také v koupelně, chodbě a pokojích a připravili ji na omítky.',
    result: 'Po omítkách a dokončení interiéru má byt novou bezpečnou elektroinstalaci a kuchyň s přívody přesně tam, kde jsou potřeba — bez prodlužovaček a provizorií.',
  },
  {
    slug: 'elektroinstalace-v-drevostavbe', img: 'r-drevostavba-podlaha', gallery: ['r-drevostavba-trasy', 'r-drevostavba-podlaha'],
    name: 'Hrubá elektroinstalace v dřevostavbě', place: '', type: 'Novostavba', year: '',
    scope: ['Elektroinstalace', 'DSPS'], duration: '',
    lead: 'Rozvody v konstrukci dřevostavby vedené v chráničkách po podlaze a podél nosných prvků, ještě před uzavřením stěn.',
    before: 'U dřevostavby je potřeba trasy promyslet dřív, než se stěny uzavřou deskami — dodatečné úpravy jsou pak výrazně složitější.',
    solution: 'Kabely jsme vedli v ohebných chráničkách po podkladu podlahy a podél konstrukce, krabice osadili do připravených otvorů a trasy zdokumentovali před zakrytím.',
    result: 'Přehledné a zdokumentované trasy, připravené pro uzavření konstrukce a zpracování dokumentace skutečného provedení.',
  },
  {
    slug: 'elektroinstalace-novostavby-a-pripojka', img: 'r-rozvadec-novostavba', gallery: ['r-novostavba-chodba', 'r-pripojka-vykop', 'r-rozvadec-novostavba'],
    name: 'Elektroinstalace novostavby a přípojka', place: '', type: 'Novostavba', year: '',
    scope: ['Elektroinstalace', 'Rozvaděč'], duration: '',
    lead: 'Zděná novostavba: krabice rozvaděče osazená ve zdi, svazky přívodních kabelů a výkop pro přívodní vedení.',
    before: 'Hrubá stavba bez rozvodů — bylo potřeba připravit trasy, osadit rozvodnici a zajistit přívod do objektu.',
    solution: 'Osadili jsme rozvodnici do zdi, svedli do ní kabely jednotlivých obvodů a připravili trasy v podlaze. Přívodní kabel vede ve výkopu v chráničce.',
    result: 'Hrubá elektroinstalace připravená k omítkám a následné kompletaci rozvaděče.',
  },
  {
    slug: 'modernizace-elektromeroveho-rozvadece', img: 'r-elektromerovy-rozvadec', gallery: ['r-puvodni-rozvadec', 'r-elektromerovy-rozvadec'],
    name: 'Modernizace elektroměrového rozvaděče', place: '', type: 'Rozvaděč', year: '',
    scope: ['Rozvaděč', 'Opravy', 'Revize'], duration: '',
    lead: 'Původní rozvaděč s pojistkami a staršími přístroji nahradil nový oceloplechový elektroměrový rozvaděč s hlavním jističem a vypínačem instalace.',
    before: 'Původní rozvaděč na dřevěném podkladu s pojistkovými prvky a postupně doplňovanými přístroji — nepřehledný a bez odpovídajících ochran.',
    solution: 'Instalovali jsme nový elektroměrový rozvaděč s místem pro elektroměry, hlavním jističem, vypínačem instalace a popsanými přístroji.',
    result: 'Přehledný, bezpečný a popsaný rozvaděč odpovídající dnešním požadavkům.',
  },
];

export const posts = [
  {
    slug: 'kdy-je-cas-na-rekonstrukci-elektroinstalace', img: 'r-rekonstrukce-kuchyn', date: '2026-11-18', read: '5 min',
    title: 'Kdy je čas na rekonstrukci elektroinstalace',
    desc: 'Pět signálů, že vaše elektroinstalace dosloužila — a jak rekonstrukci naplánovat, abyste ji dělali jen jednou.',
    body: [
      ['p', 'Elektroinstalace stárne nenápadně. Zásuvky fungují, světla svítí, a přesto může být instalace na hraně bezpečnosti. Tady je pět signálů, které byste neměli přehlížet.'],
      ['h2', '1. Máte hliníkové rozvody'],
      ['p', 'Hliníkové vodiče se v bytové výstavbě používaly zhruba od 60. do 80. let. Hliník časem „teče“ pod šroubovými spoji, spoje se uvolňují a zahřívají. Pokud plánujete rekonstrukci kuchyně nebo koupelny, je to ideální chvíle vyměnit rozvody kompletně.'],
      ['h2', '2. Jističe vypadávají při běžném provozu'],
      ['p', 'Starší instalace nepočítaly s indukční deskou, myčkou, sušičkou a klimatizací zároveň. Opakované vypadávání je známka přetížení obvodů — řešením je rozdělit spotřebiče do více obvodů.'],
      ['h2', '3. Chybí proudový chránič'],
      ['p', 'Proudový chránič chrání před úrazem elektrickým proudem. Ve starších bytech často chybí úplně nebo nechrání všechny zásuvkové obvody.'],
      ['h2', '4. Zásuvky jsou teplé nebo jiskří'],
      ['p', 'Teplo, zápach spáleniny nebo jiskření jsou varovné signály uvolněného spoje. V takovém případě obvod vypněte a nechte ho prověřit.'],
      ['h2', '5. Plánujete velké změny'],
      ['p', 'Fotovoltaika, tepelné čerpadlo nebo nabíjení elektromobilu kladou na instalaci nové nároky. Rekonstrukce před jejich pořízením vyjde levněji než dodatečné úpravy.'],
      ['h2', 'Jak rekonstrukci naplánovat'],
      ['p', 'Začněte prohlídkou a měřením stávajícího stavu. Následuje návrh obvodů, výběr rozvaděče a harmonogram. V obývaném bytě lze pracovat po etapách. Na konci dostanete revizní zprávu a dokumentaci skutečného provedení.'],
    ],
  },
  {
    slug: 'co-je-dsps-a-kdy-ji-potrebujete', img: 'dsps', date: '2026-10-30', read: '4 min',
    title: 'Co je DSPS a kdy ji potřebujete',
    desc: 'Dokumentace skutečného provedení stavby v kostce: co obsahuje, kdo ji zpracovává a proč se vyplatí i po kolaudaci.',
    body: [
      ['p', 'Zkratka DSPS znamená dokumentace skutečného provedení stavby. Zachycuje stav, v jakém byla stavba nebo její část — například elektroinstalace — skutečně postavena.'],
      ['h2', 'Proč se liší od projektu'],
      ['p', 'Během stavby se plány mění: zásuvka se posune, přibude obvod, změní se trasa kabelu. Projekt pro provádění stavby tak často neodpovídá realitě. DSPS tyto změny zaznamenává.'],
      ['h2', 'Kdy ji budete potřebovat'],
      ['p', 'Nejčastěji při kontrolní prohlídce novostavby, pokud došlo ke změnám oproti ověřené dokumentaci. Hodí se ale také pro pojišťovnu, banku, při prodeji nemovitosti a hlavně pro jakékoli budoucí úpravy.'],
      ['h2', 'Co obsahuje DSPS elektroinstalace'],
      ['p', 'Výkresy rozvodů s umístěním zásuvek, vypínačů a svítidel, schéma zapojení rozvaděče a technickou zprávu. Navazuje na ni revizní zpráva.'],
      ['h2', 'Tip na závěr'],
      ['p', 'Během hrubé montáže si trasy kabelů vyfoťte nebo je nechte vyfotit elektrikáře. Usnadníte tím zpracování DSPS i každé další vrtání do zdi.'],
    ],
  },
  {
    slug: 'revize-elektroinstalace-co-cekat', img: 'revize-rz', date: '2026-10-07', read: '4 min',
    title: 'Revize elektroinstalace: co čekat a jak se připravit',
    desc: 'Výchozí a pravidelná revize, co revizní technik kontroluje a jak mít revizní zprávu bez závad napoprvé.',
    body: [
      ['p', 'Revize elektroinstalace ověřuje, že je instalace bezpečná a odpovídá platným normám. Rozlišujeme revizi výchozí, která se dělá u nové nebo upravené instalace, a revize pravidelné.'],
      ['h2', 'Co revizní technik kontroluje'],
      ['p', 'Prohlídkou ověří provedení instalace, značení a stav přístrojů. Měřením pak kontroluje například izolační odpor, impedanci smyčky, spojitost ochranných vodičů a funkci proudových chráničů.'],
      ['h2', 'Kdy je revize potřeba'],
      ['p', 'Vždy po dokončení nové elektroinstalace nebo její úpravy. Lhůty pravidelných revizí stanovuje norma ČSN 33 1500 podle druhu prostředí. Revizi vyžadují také pojišťovny a je vhodná při prodeji, koupi nebo pronájmu nemovitosti.'],
      ['h2', 'Jak se připravit'],
      ['p', 'Zajistěte přístup k rozvaděči a ke všem místnostem, připravte předchozí revizní zprávu a dokumentaci, pokud ji máte. Pokud revize odhalí závady, je dobré mít po ruce elektrikáře, který je rovnou odstraní.'],
    ],
  },
];

export const nav = [
  { href: 'sluzby/', label: 'Služby', mega: true },
  { href: 'reference/', label: 'Realizace' },
  { href: 'o-nas/', label: 'O nás' },
  { href: 'poradna/', label: 'Poradna' },
  { href: 'caste-dotazy/', label: 'Časté dotazy' },
  { href: 'kontakt/', label: 'Kontakt' },
];
