# Landing de MCP AutoCAD

Web pública del proyecto: qué hace, cómo funciona, la app, los modos y tokens, cómo instalarlo, seguridad y
preguntas frecuentes. Hecha con Next.js 16 y Tailwind CSS 4, con el mismo diseño que la landing de ActiveCollab MCP.

## Desarrollo

```bash
cd web
npm install
npm run dev
```

Abre http://localhost:3000. Antes de subir cambios: `npm run lint` y `npm run build`.

## Desplegar en Vercel

1. En Vercel, **Add New → Project** e importa el repositorio `amadevss/mcpautocad`.
2. En **Root Directory** elige **`web`**. Vercel detecta Next.js solo (también lo indica `web/vercel.json`).
3. Pulsa **Deploy**. No hace falta ninguna variable de entorno.
4. Opcional: añade tu dominio en **Settings → Domains**. Si quieres fijar la URL pública para canonical, Open Graph y
   el sitemap, crea la variable `PUBLIC_URL` (ver `.env.example`); si no, se usa el dominio de producción de Vercel.

`.vercelignore` (aquí y en la raíz del repo) deja fuera del despliegue el programa de Windows, las pruebas y el
instalador: solo se sube esta carpeta.

## Qué incluye

| Tema | Dónde |
|---|---|
| Metadatos SEO, Open Graph y X/Twitter | `app/layout.tsx` |
| Imagen para compartir (1200 × 630) | `app/opengraph-image.tsx`, `app/twitter-image.tsx` |
| Datos estructurados (SoftwareApplication, WebSite, FAQPage) | `app/page.tsx` → `JsonLd` |
| `robots.txt` y `sitemap.xml` | `app/robots.ts`, `app/sitemap.ts` |
| Favicon (SVG, ICO) e icono de Apple | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` |
| PWA: manifiesto, iconos *maskable*, accesos directos y capturas | `app/manifest.ts`, `public/icons/`, `public/img/` |
| Service worker y página sin conexión | `public/sw.js`, `public/offline.html`, `components/service-worker.tsx` |
| Textos, cifras y preguntas | `lib/content.ts`; enlaces y versión en `lib/site.ts` |

La versión que se muestra se consulta en GitHub (último Release) y se refresca una vez al día.

## Iconos y capturas

`app/icon.svg` es la fuente de todos los iconos. Para regenerar los PNG y el ICO (necesita Playwright con Chromium):

```bash
node scripts/generar-iconos.mjs
```

Las capturas de la app (`public/img/panel-*.png`) son las mismas del README: se generan con
`scripts/ilustraciones/capturas_panel.js` en la raíz del repo y se copian aquí.

Si cambias algo que el service worker guarda (iconos, página sin conexión), sube `VERSION` en `public/sw.js`.
