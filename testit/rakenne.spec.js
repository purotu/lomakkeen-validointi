// Tarkistaa tiedostot suoraan, ilman selainta.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { HtmlValidate } from "html-validate";
import { sivut, pakolliset } from "./apu.js";

const html = () => readFileSync(join(sivut, "index.html"), "utf-8").replace(/<!--[\s\S]*?-->/g, "");

test.describe("Rakenne", () => {
  test("index.html on oikeaoppista HTML:ää", async () => {
    const raportti = await new HtmlValidate({ extends: ["html-validate:standard"] }).validateFile(join(sivut, "index.html"));
    const virheet = raportti.results.flatMap((tulos) => tulos.messages.map((v) => `rivi ${v.line}: ${v.message}`));
    expect(virheet, "HTML-virheet").toEqual([]);
  });

  test("sivulla ovat lomake #lomake, sen kentät, virhe-elementit, painike #laheta ja #onnistui", () => {
    const tunnukset = ["lomake", "laheta", "onnistui", "lisatietoja", ...pakolliset, ...pakolliset.map((id) => `${id}-virhe`)];
    for (const tunnus of tunnukset) {
      expect(html(), `Älä poista elementtiä id="${tunnus}"`).toMatch(new RegExp(`<[a-z0-9]+[^>]*\\sid="${tunnus}"`));
    }
  });

  test("lomakkeessa ei käytetä HTML:n omia tarkistuksia", () => {
    const kielletyt = html().match(/<(input|select|textarea)[^>]*\s(required|pattern|minlength|maxlength|min|max)(\s|=|>|\/)[^>]*>|<input[^>]*\stype="(email|number|tel|url)"[^>]*>/g) ?? [];
    expect(kielletyt, "Tarkista kentät JavaScriptillä. Älä käytä attribuutteja required, pattern, minlength tai maxlength äläkä tyyppejä email, number, tel ja url.").toEqual([]);
  });

  test("JavaScript on tiedostossa script.js", () => {
    expect(html(), "Liitä koodi sivuun: <script src=\"script.js\">").toMatch(/<script[^>]*\ssrc="(\.\/)?script\.js"/);
    const upotettu = [...html().matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)].filter((m) => m[1].trim());
    expect(upotettu.length, "Kirjoita koodi script.js-tiedostoon, älä <script>-elementin sisään").toBe(0);
  });
});
