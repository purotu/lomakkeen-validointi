// Testien asetukset. Testit avaavat sivut selaimessa ja käyttävät niitä kuten käyttäjä.
//
//   npm test                                    testaa tämän kansion sivut (vaiheet 1–4)
//   npm run lisatehtavat                        testaa lisätehtävät
//   BASE_URL=https://tunnus.github.io/repo/ npm test   testaa julkaistun sivun
import { defineConfig } from "@playwright/test";

const portti = 4173;
const julkaistu = process.env.BASE_URL;

export default defineConfig({
  testDir: "testit",
  timeout: 15_000,
  fullyParallel: true,
  reporter: process.env.CI ? [["github"], ["list"], ["html", { open: "never" }]] : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: julkaistu ? julkaistu.replace(/\/?$/, "/") : `http://localhost:${portti}/`,
    // Suomenkielinen selain, kuten opiskelijoilla.
    locale: "fi-FI",
  },
  projects: [
    { name: "tehtava", testIgnore: /lisatehtavat/ },
    { name: "lisatehtavat", testMatch: /lisatehtavat/ },
  ],
  webServer: julkaistu ? undefined : {
    command: `node testit/palvelin.js ${portti}`,
    url: `http://localhost:${portti}/`,
    reuseExistingServer: !process.env.CI,
  },
});
