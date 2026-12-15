// Tehtävän vaiheet 1–4. Tee vaiheet järjestyksessä: jokainen vaihe käyttää edellisiä.
import { test, expect } from "@playwright/test";
import { avaa, laheta, tarkista, kokeile, pakolliset } from "./apu.js";

test.describe("Vaihe 1: pakolliset kentät", () => {
  test("kun kaikki kentät ovat kunnossa, näyttää onnistumisen eikä lataa sivua uudelleen", async ({ page }) => {
    await avaa(page);
    const osoite = page.url();
    await laheta(page);
    await tarkista(page, []);
    expect(page.url(), "Sivu ei saa latautua uudelleen. Älä poista riviä tapahtuma.preventDefault()").toBe(osoite);
    await expect(page.locator("#nimi"), "Kenttien arvojen pitää säilyä").toHaveValue("Matti Meikäläinen");
  });

  test("ilmoittaa jokaisesta tyhjästä pakollisesta kentästä sen omassa virhe-elementissä", async ({ page }) => {
    await avaa(page);
    const tyhjat = Object.fromEntries(pakolliset.map((id) => [id, ""]));
    await laheta(page, tyhjat);
    await tarkista(page, pakolliset, tyhjat);
  });

  test("ilmoittaa vain siitä kentästä, joka on tyhjä", async ({ page }) => {
    await avaa(page);
    for (const id of ["nimi", "osoite", "maa"]) {
      await kokeile(page, id, "", true);
    }
  });

  test("pelkät välilyönnit ovat tyhjä kenttä", async ({ page }) => {
    await avaa(page);
    await kokeile(page, "nimi", "   ", true);
    await kokeile(page, "osoite", "   ", true);
  });

  test("Lisätietoja ei ole pakollinen", async ({ page }) => {
    await avaa(page);
    await laheta(page, { lisatietoja: "" });
    await tarkista(page, [], { lisatietoja: "" });
  });

  test("virheilmoitus poistuu, kun kenttä korjataan ja lomake lähetetään uudelleen", async ({ page }) => {
    await avaa(page);
    await kokeile(page, "nimi", "", true);
    await laheta(page);
    await tarkista(page, []);
    await kokeile(page, "osoite", "", true);
  });

  test("ei käytä alert-ikkunaa", async ({ page }) => {
    const ikkunat = await avaa(page);
    await laheta(page, { nimi: "" });
    expect(ikkunat, "Näytä virheet ja onnistuminen sivulla, älä alert()-ikkunassa").toEqual([]);
    await tarkista(page, ["nimi"], { nimi: "" });
    await laheta(page);
    expect(ikkunat, "Näytä virheet ja onnistuminen sivulla, älä alert()-ikkunassa").toEqual([]);
    await tarkista(page, []);
  });
});

test.describe("Vaihe 2: käyttäjä-ID ja postinumero", () => {
  test("käyttäjä-ID:ssä pitää olla vähintään 6 merkkiä", async ({ page }) => {
    await avaa(page);
    for (const arvo of ["a", "abcde", "  abcde  "]) await kokeile(page, "kayttaja", arvo, true);
    for (const arvo of ["abcdef", "matti_meikalainen"]) await kokeile(page, "kayttaja", arvo, false);
  });

  test("postinumerossa pitää olla täsmälleen 5 numeroa", async ({ page }) => {
    await avaa(page);
    for (const arvo of ["1234", "123456", "12a45", "12 34", "abcde", "1234.", "-1234"]) await kokeile(page, "postinumero", arvo, true);
    for (const arvo of ["70100", "00100", "99999"]) await kokeile(page, "postinumero", arvo, false);
  });
});

test.describe("Vaihe 3: salasana", () => {
  test("salasanassa pitää olla vähintään 6 merkkiä", async ({ page }) => {
    await avaa(page);
    await kokeile(page, "salasana", "Ab1!", true);
    await kokeile(page, "salasana", "Abc1!", true);
    await kokeile(page, "salasana", "Abcd1!", false);
  });

  test("salasanassa pitää olla numero", async ({ page }) => {
    await avaa(page);
    await kokeile(page, "salasana", "Salasana!", true);
    await kokeile(page, "salasana", "Salasana9!", false);
  });

  test("salasanassa pitää olla iso kirjain", async ({ page }) => {
    await avaa(page);
    await kokeile(page, "salasana", "salasana1!", true);
    await kokeile(page, "salasana", "salaSana1!", false);
  });

  test("salasanassa pitää olla jokin erikoismerkeistä !@£$€&%#", async ({ page }) => {
    await avaa(page);
    for (const arvo of ["Salasana1", "Salasana1?", "Salasana1-", "Sala sana1"]) await kokeile(page, "salasana", arvo, true);
    for (const merkki of "!@£$€&%#") await kokeile(page, "salasana", `Salasana1${merkki}`, false);
  });
});

test.describe("Vaihe 4: sähköposti", () => {
  test("hylkää osoitteet, jotka eivät ole sähköpostiosoitteen muotoisia", async ({ page }) => {
    await avaa(page);
    for (const arvo of ["matti", "matti@", "@esedu.fi", "matti@esedu", "matti@esedu.", "matti@@esedu.fi", "matti meikalainen@esedu.fi", "matti.esedu.fi"]) {
      await kokeile(page, "sahkoposti", arvo, true);
    }
  });

  test("hyväksyy sähköpostiosoitteen muotoiset osoitteet", async ({ page }) => {
    await avaa(page);
    for (const arvo of ["matti@esedu.fi", "matti.meikalainen@edu.esedu.fi", "m.m-123@esimerkki.com"]) {
      await kokeile(page, "sahkoposti", arvo, false);
    }
  });

  test("ilmoittaa kaikista virheellisistä kentistä kerralla", async ({ page }) => {
    await avaa(page);
    const virheet = { kayttaja: "abc", salasana: "salasana", postinumero: "123", sahkoposti: "matti" };
    await laheta(page, virheet);
    await tarkista(page, Object.keys(virheet), virheet);
  });
});
