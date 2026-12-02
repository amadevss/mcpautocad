// Genera los iconos PNG/ICO de la landing a partir de app/icon.svg.
//
// Uso (desde web/):  node scripts/generar-iconos.mjs
// Necesita Playwright con Chromium (npx playwright install chromium si no lo tienes).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

// require (y no import) para que también encuentre un Playwright global vía NODE_PATH.
const { chromium } = createRequire(import.meta.url)("playwright");

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = readFileSync(join(raiz, "app", "icon.svg"), "utf8");
const comoDataUrl = (texto) => `data:image/svg+xml;base64,${Buffer.from(texto).toString("base64")}`;
const dataUrl = comoDataUrl(svg);
// Para «maskable» y Apple: el sistema recorta la forma, así que el fondo va a sangre (sin esquinas
// redondeadas) y la mira, que ocupa el 72 % central, queda dentro de la zona segura (círculo del 80 %).
const svgASangre = svg.replace(/<rect x="41" y="41" width="942" height="942" rx="210"/g, '<rect width="1024" height="1024"');
const dataUrlASangre = comoDataUrl(svgASangre);

const iconos = [
  { archivo: "public/icons/icon-192.png", lado: 192 },
  { archivo: "public/icons/icon-512.png", lado: 512 },
  { archivo: "public/icons/maskable-192.png", lado: 192, maskable: true },
  { archivo: "public/icons/maskable-512.png", lado: 512, maskable: true },
  { archivo: "app/apple-icon.png", lado: 180, maskable: true },
  { archivo: "favicon-16.png", lado: 16, temporal: true },
  { archivo: "favicon-32.png", lado: 32, temporal: true },
  { archivo: "favicon-48.png", lado: 48, temporal: true },
];

const navegador = await chromium.launch();
const pagina = await navegador.newPage({ deviceScaleFactor: 1 });
const pngs = {};
for (const { archivo, lado, maskable, temporal } of iconos) {
  await pagina.setViewportSize({ width: lado, height: lado });
  await pagina.setContent(
    `<html><body style="margin:0;width:${lado}px;height:${lado}px;overflow:hidden">` +
      `<img src="${maskable ? dataUrlASangre : dataUrl}" style="width:${lado}px;height:${lado}px;display:block"></body></html>`,
  );
  await pagina.waitForLoadState("load");
  const png = await pagina.screenshot({ omitBackground: !maskable, type: "png" });
  pngs[lado + (maskable ? "m" : "")] = png;
  if (!temporal) {
    mkdirSync(join(raiz, dirname(archivo)), { recursive: true });
    writeFileSync(join(raiz, archivo), png);
  }
}
await navegador.close();

// favicon.ico con PNG incrustados de 16, 32 y 48 px (formato admitido desde Windows Vista).
const tamanos = [16, 32, 48];
const cabecera = Buffer.alloc(6 + 16 * tamanos.length);
cabecera.writeUInt16LE(0, 0);
cabecera.writeUInt16LE(1, 2);
cabecera.writeUInt16LE(tamanos.length, 4);
let desplazamiento = cabecera.length;
tamanos.forEach((t, i) => {
  const datos = pngs[t];
  const e = 6 + 16 * i;
  cabecera.writeUInt8(t, e);
  cabecera.writeUInt8(t, e + 1);
  cabecera.writeUInt16LE(1, e + 4);
  cabecera.writeUInt16LE(32, e + 6);
  cabecera.writeUInt32LE(datos.length, e + 8);
  cabecera.writeUInt32LE(desplazamiento, e + 12);
  desplazamiento += datos.length;
});
writeFileSync(join(raiz, "app", "favicon.ico"), Buffer.concat([cabecera, ...tamanos.map((t) => pngs[t])]));
console.log("Iconos generados en app/ y public/icons/");
