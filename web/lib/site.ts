/**
 * Datos de la landing de MCP AutoCAD.
 * La URL pública sale de PUBLIC_URL o, en Vercel, del dominio de producción.
 */
const repo = "amadevss/mcpautocad";
const repoUrl = `https://github.com/${repo}`;
const latest = `${repoUrl}/releases/latest/download`;

export const site = {
  name: "MCP AutoCAD",
  tagline: "Pídele a Claude que dibuje en tu AutoCAD",
  description:
    "Conecta Claude Desktop con AutoCAD en Windows y dibuja con tus palabras: planos 2D, cotas, capas, bloques, piezas mecánicas, plantas de arquitectura, diagramas P&ID y sólidos 3D. Gratis y de código abierto.",
  keywords: [
    "AutoCAD",
    "Claude",
    "Claude Desktop",
    "MCP",
    "Model Context Protocol",
    "AutoCAD con IA",
    "inteligencia artificial para AutoCAD",
    "dibujar con IA",
    "planos 2D",
    "arquitectura",
    "dibujo mecánico",
    "P&ID",
    "CAD",
    "Windows",
  ],
  ownerName: "Bryan Oliveros Pérez",
  repo,
  repoUrl,
  releasesUrl: `${repoUrl}/releases`,
  issuesUrl: `${repoUrl}/issues`,
  guideUrl: `${repoUrl}/blob/main/docs/GUIA.md`,
  changelogUrl: `${repoUrl}/blob/main/CHANGELOG.md`,
  licenseUrl: `${repoUrl}/blob/main/LICENSE`,
  originalUrl: "https://github.com/U-C4N/Autocad-MCP",
  claudeDownloadUrl: "https://claude.ai/download",
  downloads: {
    installer: `${latest}/Instalar-MCP-AutoCAD.exe`,
    extension: `${latest}/MCP-AutoCAD.mcpb`,
    portable: `${latest}/MCP-AutoCAD-portatil.zip`,
  },
  /** Versión que se muestra si no se puede consultar GitHub durante el build. */
  fallbackVersion: "0.2.0",
  themeColor: "#c8102e",
};

/** Normaliza una URL ("mi-app.vercel.app", "https://x.com/", etc.) a su origen. */
function toOrigin(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  try {
    return new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`).origin;
  } catch {
    return null;
  }
}

/** URL pública: PUBLIC_URL, o el dominio de producción que Vercel pone en el build. */
export const publicUrl =
  toOrigin(process.env.PUBLIC_URL) ?? toOrigin(process.env.VERCEL_PROJECT_PRODUCTION_URL) ?? "http://localhost:3000";

/** Última versión publicada en GitHub (se revisa una vez al día). */
export async function latestVersion(): Promise<string> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return site.fallbackVersion;
    const data = (await res.json()) as { tag_name?: string };
    return data.tag_name?.replace(/^v/, "") || site.fallbackVersion;
  } catch {
    return site.fallbackVersion;
  }
}
