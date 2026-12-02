import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${site.name}: ${site.tagline}`,
    short_name: site.name,
    description: site.description,
    start_url: "/?origen=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["window-controls-overlay", "standalone", "minimal-ui"],
    orientation: "any",
    background_color: "#ffffff",
    theme_color: site.themeColor,
    lang: "es",
    dir: "ltr",
    categories: ["productivity", "utilities", "developer"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    screenshots: [
      { src: "/img/panel-claro.png", sizes: "2000x2360", type: "image/png", form_factor: "narrow", label: "La app MCP AutoCAD: conexión y primeros pasos" },
      { src: "/img/panel-herramientas-claro.png", sizes: "2000x2360", type: "image/png", form_factor: "narrow", label: "Modos, paquetes y tokens" },
      { src: "/img/captura-ancha.png", sizes: "1920x1080", type: "image/png", form_factor: "wide", label: "Landing de MCP AutoCAD" },
    ],
    shortcuts: [
      {
        name: "Descargar para Windows",
        short_name: "Descargar",
        url: "/#instalar",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "Preguntas frecuentes",
        short_name: "Ayuda",
        url: "/#preguntas",
        icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
