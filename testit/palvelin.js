// Pieni www-palvelin testejä varten. Jakaa sivut kansiosta SIVUT (oletus: repon juuri).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";

const juuri = resolve(process.env.SIVUT ?? ".");
const portti = Number(process.argv[2] ?? 4173);
const tyypit = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };

createServer(async (req, res) => {
  let polku = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (polku.endsWith("/")) polku += "index.html";
  const tiedosto = normalize(join(juuri, polku));
  if (!tiedosto.startsWith(juuri)) return res.writeHead(403).end();
  try {
    const sisalto = await readFile(tiedosto);
    res.writeHead(200, { "Content-Type": tyypit[extname(tiedosto)] ?? "application/octet-stream" }).end(sisalto);
  } catch {
    res.writeHead(404).end("Ei löytynyt");
  }
}).listen(portti);
