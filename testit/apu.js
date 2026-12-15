// Yhteiset apufunktiot testeille.
import { expect } from "@playwright/test";
import { resolve } from "node:path";

/** Kansio, jonka sivut testataan. */
export const sivut = resolve(process.env.SIVUT ?? ".");

/** Pakolliset kentät lomakkeen järjestyksessä. Lisätietoja ei ole pakollinen. */
export const pakolliset = ["kayttaja", "salasana", "nimi", "osoite", "postinumero", "maa", "sahkoposti"];

/** Kelvolliset arvot. Testit muuttavat näistä yhden tai useamman. */
export const kelvollinen = {
  kayttaja: "matti123",
  salasana: "Salasana1!",
  nimi: "Matti Meikäläinen",
  osoite: "Opistotie 2",
  postinumero: "70100",
  maa: "fi",
  sahkoposti: "matti.meikalainen@esedu.fi",
  lisatietoja: "",
};

/**
 * Avaa sivun. Palauttaa listan sivulla avautuneista alert-, confirm- ja prompt-ikkunoista,
 * jotta testit voivat tarkistaa, ettei niitä käytetä.
 */
export const avaa = async (page) => {
  const ikkunat = [];
  page.on("dialog", (ikkuna) => {
    ikkunat.push(`${ikkuna.type()}: ${ikkuna.message()}`);
    ikkuna.dismiss().catch(() => {});
  });
  await page.goto("./");
  return ikkunat;
};

/** Onko kenttä sivulla (lisätehtävän kenttä #salasana2 voi puuttua). */
const loytyy = async (page, id) => (await page.locator(`#${id}`).count()) > 0;

/** Täyttää lomakkeen kelvollisilla arvoilla, joista muutokset korvaavat osan. */
export const tayta = async (page, muutokset = {}) => {
  const arvot = { ...kelvollinen, ...muutokset };
  for (const [id, arvo] of Object.entries(arvot)) {
    if (id === "maa") await page.locator("#maa").selectOption(arvo);
    else await page.locator(`#${id}`).fill(arvo);
  }
  // Lisätehtävän salasanan vahvistus täytetään samalla salasanalla, jos kenttä on tehty.
  if (!("salasana2" in muutokset) && (await loytyy(page, "salasana2"))) {
    await page.locator("#salasana2").fill(arvot.salasana);
  }
};

/** Täyttää lomakkeen ja painaa Rekisteröidy. */
export const laheta = async (page, muutokset = {}) => {
  await tayta(page, muutokset);
  await page.locator("#laheta").click();
};

/** Onko elementti tyhjä tai piilotettu. */
export const tyhja = (page, valitsin) =>
  page.locator(valitsin).evaluate((el) => el.textContent.trim() === "" || !el.checkVisibility({ visibilityProperty: true }));

const kuvaus = (muutokset) => {
  const osat = Object.entries(muutokset).map(([id, arvo]) => `#${id} = "${arvo}"`);
  return osat.length ? `Kun ${osat.join(", ")}` : "Kun kaikki kentät ovat kunnossa";
};

/**
 * Tarkistaa, että virheilmoitus näkyy täsmälleen virheellisten kenttien virhe-elementeissä
 * ja että #onnistui näkyy vain, kun virheitä ei ole.
 */
export const tarkista = async (page, virheelliset, muutokset = {}) => {
  const kun = kuvaus(muutokset);
  const kentat = [...pakolliset];
  if (await loytyy(page, "salasana2-virhe")) kentat.push("salasana2");
  for (const id of kentat) {
    const virhe = page.locator(`#${id}-virhe`);
    if (virheelliset.includes(id)) {
      await expect(virhe, `${kun}, #${id}-virhe-elementissä pitää näkyä virheilmoitus`).toBeVisible();
      await expect(virhe, `${kun}, #${id}-virhe-elementissä pitää näkyä virheilmoitus`).not.toHaveText(/^\s*$/);
    } else {
      await expect
        .poll(() => tyhja(page, `#${id}-virhe`), { message: `${kun}, kentässä #${id} ei ole virhettä, joten #${id}-virhe-elementin pitää olla tyhjä` })
        .toBe(true);
    }
  }
  if (virheelliset.length) {
    await expect.poll(() => tyhja(page, "#onnistui"), { message: `${kun}, lomakkeessa on virheitä, joten #onnistui-elementin pitää olla tyhjä` }).toBe(true);
  } else {
    await expect(page.locator("#onnistui"), `${kun}, #onnistui-elementissä pitää näkyä viesti onnistuneesta rekisteröitymisestä`).toBeVisible();
    await expect(page.locator("#onnistui")).not.toHaveText(/^\s*$/);
  }
};

/** Lähettää lomakkeen, jossa yksi kenttä on muutettu, ja tarkistaa, onko se virheellinen. */
export const kokeile = async (page, id, arvo, virheellinen) => {
  await laheta(page, { [id]: arvo });
  await tarkista(page, virheellinen ? [id] : [], { [id]: arvo });
};
