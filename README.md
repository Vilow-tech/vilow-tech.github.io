# Portfolio — editorial

Statinis HTML, CSS ir JavaScript. Jokio build žingsnio; vienintelė biblioteka yra „Lottie“ grotuvas aplanke `vendor`.

## Paleisti lokaliai

```bash
python3 -m http.server 8000
```

Tada atidaryk http://localhost:8000

## Kur ką keisti

| Ką | Failas |
|---|---|
| Visi tekstai, el. paštas, LinkedIn, CV, hero žodis ir paveikslai | `data.js` → `SITE` |
| Projektai (pavadinimas, metai, rolės, aprašymas, nuoroda, viršelis, galerija) | `data.js` → `PROJECTS` |
| Kurie projektai rodomi pradžios puslapyje | `data.js` → `SELECTED` |
| Case study projekto puslapyje (dabar Oftet App, Oftet Web ir Palanga): telefonų ekranų juosta, įžanga, detalės ir sunumeruoti skyriai su tekstu, sąrašais, citatomis, paveikslėliais ir skaičiais | `data.js` → `CASES[<projekto id>]`; jei projektas turi įrašą čia, dešinėje rodomas case study, o ne `images` galerija. Perkelta iš portfolio-motion (`cases.js` + `cases-lt.js`). App Store ir Google Play nuorodos – `PROJECTS` → `stores` |
| Įrankiai (Tech stack) pradžios puslapyje, virš atrinktų darbų | `data.js` → `STACK`: grupės, aprašymai ir įrankiai su SVG logotipais (arba `sym` – trumpas tekstas vietoj logotipo) |
| Archyvo sąrašas | `data.js` → `ARCHIVE` |
| Meniu, mygtukų, antraščių ir etikečių žodžiai (EN ir LT) | `data.js` → `UI` |
| Spalvos, šriftų dydžiai, tarpai, animacijų kreivės | `style.css` → `:root` |
| Animacijos ir puslapių logika | `app.js` |

Puslapiai: `./` (pradžia), `?work`, `?archive`, `?about`, `?project=<id>`. Veikia bet kuriame statiniame hostinge be serverio nustatymų.

## Kalbos

Svetainė yra angliškai ir lietuviškai. Kalba keičiama EN / LT jungikliu viršuje dešinėje (telefone – meniu apačioje). Pasirinkimas išsaugomas naršyklėje, o pirmą kartą atėjus rodoma anglų kalba.

- Kiekvienas verčiamas tekstas `data.js` faile parašytas taip: `{ en: '…', lt: '…' }`. Paprastas tekstas (pvz. `'Oftet Web'`) abiem kalbomis vienodas.
- Nuoroda su `?lang=lt` (pvz. `https://…/?about&lang=lt`) iškart atidaro lietuvišką versiją. Patogu siunčiant lietuviškiems klientams.
- Didelės antraštės pačios sumažėja, jei ilgesnis žodis netelpa į ekraną.

## Šviesi ir tamsi tema

Pirmą kartą atėjus svetainė yra tamsi. Mygtukas viršuje dešinėje, prieš EN / LT (telefone – meniu apačioje), perjungia į šviesią temą ir atgal, o pasirinkimas išsaugomas naršyklėje.

- Spalvos: `style.css` → `:root` (šviesi) ir `[data-theme="dark"]` (tamsi).
- Mygtukas – plonų linijų piktograma (`.tg-ic` faile `index.html`): tamsioje temoje mėnuliukas, šviesioje saulutė. Užvedus pele atsiranda pilkas apvalus kvadratas. Paspaudus viena piktograma pasisukdama dingsta, kita atsiranda, o nauja tema plinta apskritimu nuo mygtuko.
- Kad pagal numatymą būtų šviesi, `index.html` eilutėje su `localStorage.getItem('theme')` sukeisk `'light'` ir `'dark'` vietomis.

## Interakcijos

- Krovimo ekranas su procentų skaitikliu, kuris seka tikrą paveikslų įkėlimą, tada užuolaida pakyla aukštyn.
- Hero: raidės kyla po vieną, vardo pusės išsiskiria, tarp jų 3D pasisukimu atsiranda paveikslo kortelė, kuri kas 1,8 s apsiverčia kaip korta ir parodo kitą paveikslą (taip pat „Archyvas“ antraštėje).
- „Darbai“ antraštėje vietoj kortelės juda žmogelis su garsiakalbiu. Tai vektorinė „Lottie“ animacija (`img/title/loudspeaker.json`), todėl ryški bet kokiu dydžiu; ją rodo grotuvas `vendor/lottie_light.min.js` (lottie-web 5.12.2, MIT), įkeliamas tik atidarius „Darbus“. Kol jis įsikelia arba jei animacijos išjungtos, matomas pirmas kadras `img/title/loudspeaker-still.svg`. Keičiama `data.js` → `workArt`. Animacijos autorius – Kelly Loh, [Loudspeaker, LottieFiles](https://lottiefiles.com/animations/loudspeaker-HxOsOdywTt), „Lottie Simple License“.
- Tekstas atsiranda eilutėmis iš kaukės (eilutės skaičiuojamos automatiškai ir persiskaičiuoja keičiant lango plotį).
- Skirtukų linijos išsitiesia iš kairės, projektų kortelės išryškėja, paveikslas švelniai priartėja.
- Nuorodų pabraukimas „nubraukiamas“ iš kairės ir išeina į dešinę.
- Viršutinė juosta: nuslinkus žemyn (daugiau nei 30 px) kiekviena grupė (vardas, meniu, dešinė grupė; telefone – vardas ir „Meniu“) gauna savo permatomą, suliejantį foną pagal temą. Viršuje ir per puslapių perėjimą fono nėra.
- Puslapių perėjimai: senas puslapis pakyla ir patamsėja, balta užuolaida su puslapio pavadinimu pakyla ir nuvažiuoja aukštyn.
- Archyvas: užvedus ant eilutės kitos pritemsta, o tarpe tarp pavadinimo ir tipo stulpelio sklandžiai seka projekto peržiūra.
- Kalbos keitimas: ta pati užuolaida su užrašu „Lietuviškai“ arba „English“, o puslapis lieka tas pats.
- About: kairėje portretas lieka vietoje (sticky) ir slenkant iki puslapio galo mažėja nuo 1,3× iki 1×; dešinėje įžanga, sunumeruotos paslaugos, Based in / Credit / Social ir „Get in touch“. Telefone portretas yra virš teksto. Miestas po „Based in“ keičiamas `data.js` → `about.city`.
- Mobiliai: meniu panelė iš dešinės su nuosekliai atsirandančiomis nuorodomis.
- `prefers-reduced-motion` išjungia visas animacijas.

## Oftet programėlės viršelis

`img/oftet-app/cover-photo.webp` yra vertikali nuotrauka (1333 × 2000), o projektų kortelės horizontalios, todėl matoma tik jos dalis. Kurią dalį rodyti, nustato `data.js` → `cover.pos` (pvz. `'50% 27%'`: mažesnis antras skaičius rodo aukštesnę nuotraukos dalį, didesnis – žemesnę). Pradinio puslapio besivartančiai kortelei iš tos pačios nuotraukos iškirptas `img/hero/oftet-app.jpg` (700 × 512).

## Versija

`index.html` prie `style.css`, `data.js` ir `app.js` turi žymę `?v=…`. Pakeitęs kurį nors iš jų, pakeisk žymę visose trijose vietose (pvz. į šiandienos datą). Kitaip lankytojų naršyklė iki 10 min. gali rodyti naują puslapį su senu stiliumi.

## Patikrink prieš publikuojant

- `Pilietiškumo pagrindai` metai projekte ir archyve (įrašyta 2023, nežinojau tikslių).
- Portretas (`img/portrait-vilius.webp`) yra 1000×1241 px iškarpa permatomu fonu (WebP su alfa kanalu). About puslapyje rodoma visa figūra; slenkant ji mažėja ir yra nukerpama tik apačioje. Keičiant nuotrauką, reikia vėl PNG/WebP su permatomu fonu; jei kitų proporcijų, pakeisti `.ab-photo` `aspect-ratio` faile `style.css`.
- Lietuviški tekstai: perskaityk savo balsu, ypač Pilietiškumo pagrindų aprašymą, kurio senajame portfolio nebuvo.
