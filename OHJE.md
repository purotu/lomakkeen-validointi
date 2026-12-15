# JavaScript: Lomakkeen validointi

Teet tässä projektissa rekisteröitymislomakkeelle tarkistukset JavaScriptillä. Kun käyttäjä
painaa **Rekisteröidy**, jokainen kenttä tarkistetaan. Virheellisen kentän alle tulee
virheilmoitus, ja kun kaikki on kunnossa, sivu kertoo rekisteröitymisen onnistuneen. Lomaketta
ei lähetetä mihinkään: pelkkä tarkistus riittää.

Tarkoitus on harjoitella JavaScriptiä ja sivun elementtien (DOM) käsittelyä. Älä siksi käytä
HTML:n omia tarkistuksia, kuten `required`-attribuuttia tai `type="email"`-kenttää, äläkä
`alert()`-ikkunaa.

Lomakkeen HTML on valmiina tiedostossa `index.html`. Sinä kirjoitat JavaScriptin tiedostoon
`script.js` ja tyylit tiedostoon `tyyli.css`. Tehtävä etenee neljässä vaiheessa, ja automaattiset
testit kertovat, milloin kukin vaihe toimii.

## Aloitus

1. Paina GitHubissa **Use this template → Create a new repository**. Tee repositoriosta julkinen,
   jotta voit julkaista sen GitHub Pagesissa.
2. Kloonaa repositorio koneellesi ja avaa se VS Codessa.
3. Täytä ennen koodaamista `README.md`:n työaikataulukkoon arvio siitä, kuinka kauan kukin vaihe
   vie.
4. Avaa `index.html` selaimessa (VS Codessa esimerkiksi Live Server -laajennuksella).

## Raportti

Raportti kirjoitetaan repositorion `README.md`-tiedostoon, jossa on valmiina otsikot. Se näkyy
repositoriosi etusivulla GitHubissa.

- **Ennen aloitusta:** arvioi työaikataulukkoon, kuinka kauan kukin vaihe vie.
- **Työn aikana:** kirjaa toteutunut aika vaihe kerrallaan.
- **Lopuksi:** lisää linkki julkaistuun sivuun ja vastaa kysymyksiin tavoitteista, ongelmista ja
  oppimastasi. Muutama virke kuhunkin riittää, kunhan kerrot omin sanoin.

## Lomake ja aloituskoodi

Jokaisen kentän alla on virhe-elementti, jonka id on kentän id ja `-virhe`. Esimerkiksi kentän
`#postinumero` virheilmoitus näytetään elementissä `#postinumero-virhe`.

| Kenttä | id | Sääntö |
|---|---|---|
| Käyttäjä-ID | `kayttaja` | Pakollinen, vähintään 6 merkkiä (vaihe 2) |
| Salasana | `salasana` | Pakollinen, vaatimukset vaiheessa 3 |
| Nimi | `nimi` | Pakollinen |
| Osoite | `osoite` | Pakollinen |
| Postinumero | `postinumero` | Pakollinen, 5 numeroa (vaihe 2) |
| Maa | `maa` | Pakollinen: jokin muu kuin "Valitse maa" |
| Sähköposti | `sahkoposti` | Pakollinen, sähköpostiosoitteen muotoinen (vaihe 4) |
| Lisätietoja | `lisatietoja` | Vapaaehtoinen |

`script.js`:ssä on valmiina:

- funktio `naytaVirhe(kentanId, viesti)`, joka näyttää viestin kentän virhe-elementissä.
  `naytaVirhe("nimi", "Nimi on pakollinen.")` näyttää virheen, ja `naytaVirhe("nimi", "")`
  poistaa sen.
- lomakkeen `submit`-tapahtuman käsittelijä, joka estää sivun uudelleenlatauksen
  (`tapahtuma.preventDefault()`). Kirjoita tarkistukset sen sisään.

Vinkki: kentän arvon saa `document.getElementById("nimi").value`. Poista välilyönnit alusta ja
lopusta `trim()`-metodilla ennen tarkistusta.

## Vaiheet

Tee vaiheet järjestyksessä. Pushaa jokaisen vaiheen jälkeen ja katso, menevätkö sen testit läpi.

### Vaihe 1: pakolliset kentät

- Kun pakollinen kenttä on tyhjä (tai siinä on pelkkiä välilyöntejä), näytä virheilmoitus sen
  virhe-elementissä.
- Kun kenttä on kunnossa, poista sen virheilmoitus.
- Tarkista aina kaikki kentät ja näytä kaikki virheet kerralla, älä vain ensimmäistä.
- Kun kaikki kentät ovat kunnossa, näytä viesti elementissä `#onnistui`, esimerkiksi
  "Rekisteröityminen onnistui!". Jos lomakkeessa on virheitä, `#onnistui` on tyhjä.

Vinkki: pidä muuttujassa kirjaa siitä, löytyikö virheitä, esimerkiksi `let kunnossa = true;`,
ja aseta se `false`:ksi aina, kun löydät virheen.

### Vaihe 2: käyttäjä-ID ja postinumero

- Käyttäjä-ID:ssä pitää olla vähintään 6 merkkiä (välilyöntejä alussa ja lopussa ei lasketa).
- Postinumerossa pitää olla täsmälleen 5 numeroa, ei mitään muuta. `00100` kelpaa, mutta `1234`,
  `123456`, `12a45` ja `-1234` eivät.

Vinkki: merkkijonon pituus on `teksti.length`. Postinumeron voi tarkistaa säännöllisellä
lausekkeella: `/^[0-9]{5}$/.test(teksti)`. Merkit `^` ja `$` tarkoittavat, että koko tekstin pitää
vastata lauseketta. Muunnos `Number()`-funktiolla ei riitä, koska se hyväksyy esimerkiksi `1234.`.

### Vaihe 3: salasana

Salasanassa pitää olla

- vähintään 6 merkkiä,
- vähintään yksi numero,
- vähintään yksi iso kirjain ja
- vähintään yksi erikoismerkeistä `! @ £ $ € & % #`. Muut merkit, kuten `?` ja `-`, eivät
  käy erikoismerkiksi.

Vinkki: `/[0-9]/.test(salasana)` kertoo, onko salasanassa numero. Tee samanlainen tarkistus
isoille kirjaimille ja erikoismerkeille. Kerro virheilmoituksessa, mikä salasanasta puuttuu.

### Vaihe 4: sähköposti

Sähköpostiosoitteessa pitää olla

- `@`-merkki täsmälleen kerran, ja sen edessä ainakin yksi merkki,
- `@`-merkin jälkeen piste, jonka molemmin puolin on ainakin yksi merkki, ja
- ei välilyöntejä.

Esimerkiksi `matti@esedu.fi` kelpaa, mutta `matti`, `matti@esedu`, `matti@esedu.` ja
`@esedu.fi` eivät.

Vinkki: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` tarkoittaa: merkkejä, jotka eivät ole välilyönti tai @,
sitten @, sitten taas merkkejä, piste ja merkkejä. Kokeile lausekkeita esimerkiksi sivulla
[regex101.com](https://regex101.com/) (valitse kieleksi ECMAScript).

### Lisätehtävät

Lisätehtävät eivät ole pakollisia. Jos kaikki vaiheet toimivat, kokeile näitä:

- **Tarkistus kentästä poistuttaessa:** kenttä tarkistetaan heti, kun käyttäjä siirtyy siitä
  pois, ei vasta lähetettäessä. Vinkki: `blur`-tapahtuma. Varaa virhe-elementeille tila CSS:ssä
  (esimerkiksi `min-height`), jotta lomake ei hypi virheiden ilmestyessä ja kadotessa.
  Muuten painike voi siirtyä pois kursorin alta juuri, kun sitä painetaan.
- **Fokus ensimmäiseen virheeseen:** kun lomakkeessa on virheitä, ensimmäinen virheellinen kenttä
  saa fokuksen. Vinkki: `focus()`.
- **aria-invalid:** virheellisen kentän attribuutti `aria-invalid` on `"true"`, ja kunnossa olevan
  kentän ei. Ruudunlukija kertoo siitä käyttäjälle, ja sitä voi käyttää myös CSS:ssä:
  `[aria-invalid="true"] { border-color: red; }`.
- **Salasana uudelleen:** lisää salasanan jälkeen kenttä `<input id="salasana2"
  type="password">` ja virhe-elementti `id="salasana2-virhe"`. Jos salasanat eivät täsmää,
  näytä virhe.

## Testien tulokset GitHubissa

Avaa repositoriosi **Actions**-välilehti. Vihreä merkki tarkoittaa, että vaiheiden 1–4 testit
menivät läpi, ja punainen, että jokin testi epäonnistui. Avaa ajo ja kohta **Aja testit**: siellä
näkyy, mikä testi epäonnistui ja miksi. Testien nimet alkavat vaiheen numerolla. Epäonnistuneen
ajon lopussa on myös ladattava **testiraportti**.

Lisätehtävien tulokset näkyvät kohdassa **Lisätehtävät (vapaaehtoiset)**. Niiden epäonnistuminen
ei tee ajosta punaista.

Aluksi suurin osa testeistä epäonnistuu, koska tarkistuksia ei ole vielä tehty. Se on tarkoitus.

## Kun jokin ei toimi

- Avaa selaimen kehittäjätyökalut **F12**-näppäimellä ja katso **Console**-välilehti. Siellä
  näkyvät JavaScriptin virheilmoitukset ja rivi, jolla virhe on.
- Tulosta muuttujien arvoja: `console.log(salasana)` näyttää arvon konsolissa.
- Lue epäonnistuneen testin viesti. Se kertoo, millä kentän arvolla virheilmoituksen olisi pitänyt
  näkyä tai olla näkymättä.

## Testien ajaminen omalla koneella

Tarvitset [Node.js:n](https://nodejs.org/). Aja repositorion kansiossa:

```bash
npm install
npx playwright install chromium
npm test
```

Ensimmäiset kaksi komentoa tarvitaan vain kerran. `npm run lisatehtavat` ajaa lisätehtävien
testit, ja `npm run raportti` avaa selaimeen raportin, jossa näkyvät jokaisen testin vaiheet.

Kun sivu on julkaistu, voit testata myös julkaistun version:

```bash
BASE_URL=https://kayttajatunnus.github.io/repositorion-nimi/ npm test
```

## Julkaisu GitHub Pagesissa

Avaa repositorion **Settings → Pages**, valitse kohtaan *Branch* `main` ja kansioksi `/ (root)`
ja tallenna. Sivu julkaistaan osoitteeseen `https://kayttajatunnus.github.io/repositorion-nimi/`
muutaman minuutin kuluttua.

## Älä muuta näitä

- `index.html`:n id-tunnukset (`lomake`, kenttien id:t, virhe-elementtien id:t, `laheta` ja
  `onnistui`) ja valinnan "Valitse maa" tyhjä arvo. Testit etsivät niitä. Muuten voit muokata
  HTML:ää vapaasti.
- Kansio `testit`, tiedosto `playwright.config.js` ja kansio `.github`. Opettaja ajaa
  tarkistuksessa testien alkuperäiset versiot, joten niiden muuttaminen ei auta.
