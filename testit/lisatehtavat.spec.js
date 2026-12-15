// Lisätehtävät. Ne eivät ole pakollisia: npm test ei aja niitä. Aja ne komennolla npm run lisatehtavat.
import { test, expect } from "@playwright/test";
import { avaa, laheta, tayta, tarkista, tyhja } from "./apu.js";

test.describe("Lisätehtävä: tarkistus kentästä poistuttaessa", () => {
  test("kenttä tarkistetaan, kun siitä siirrytään pois, ilman lähetystä", async ({ page }) => {
    await avaa(page);
    await page.locator("#postinumero").fill("123");
    await page.locator("#postinumero").press("Tab");
    await expect(page.locator("#postinumero-virhe"), "Virheen pitää näkyä heti, kun kentästä siirrytään pois. Vinkki: blur- tai change-tapahtuma").not.toHaveText(/^\s*$/);
    await page.locator("#postinumero").fill("70100");
    await page.locator("#postinumero").press("Tab");
    await expect.poll(() => tyhja(page, "#postinumero-virhe"), { message: "Virheen pitää poistua, kun kenttä on korjattu ja siitä siirrytään pois" }).toBe(true);
  });
});

test.describe("Lisätehtävä: fokus ensimmäiseen virheeseen", () => {
  test("lähetyksen jälkeen ensimmäinen virheellinen kenttä saa fokuksen", async ({ page }) => {
    await avaa(page);
    await laheta(page, { osoite: "", sahkoposti: "matti" });
    await expect(page.locator("#osoite"), "Siirrä fokus ensimmäiseen virheelliseen kenttään. Vinkki: focus()").toBeFocused();
    await laheta(page, { salasana: "abc", sahkoposti: "matti" });
    await expect(page.locator("#salasana")).toBeFocused();
  });
});

test.describe("Lisätehtävä: aria-invalid", () => {
  test("virheellisellä kentällä on aria-invalid=\"true\", kunnossa olevalla ei", async ({ page }) => {
    await avaa(page);
    await laheta(page, { postinumero: "123" });
    await expect(page.locator("#postinumero"), "Merkitse virheellinen kenttä: setAttribute(\"aria-invalid\", \"true\")").toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#kayttaja")).not.toHaveAttribute("aria-invalid", "true");
    await laheta(page);
    await expect(page.locator("#postinumero"), "Kun kenttä on korjattu, aria-invalid ei saa olla true").not.toHaveAttribute("aria-invalid", "true");
  });
});

test.describe("Lisätehtävä: salasana uudelleen", () => {
  test("salasanat eivät täsmää -> virhe kentässä #salasana2", async ({ page }) => {
    await avaa(page);
    await expect(page.locator("input#salasana2"), "Lisää lomakkeeseen kenttä <input id=\"salasana2\" type=\"password\">").toHaveCount(1);
    await expect(page.locator("#salasana2-virhe"), "Lisää kentälle virhe-elementti id=\"salasana2-virhe\"").toHaveCount(1);
    await laheta(page, { salasana2: "Salasana2!" });
    await tarkista(page, ["salasana2"], { salasana2: "Salasana2!" });
    await tayta(page, { salasana2: "Salasana1!" });
    await page.locator("#laheta").click();
    await tarkista(page, []);
  });
});
