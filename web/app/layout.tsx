import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { DownloadIcon, GithubIcon, Logo } from "@/components/icons";
import { ServiceWorker } from "@/components/service-worker";
import { publicUrl, site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = `${site.name}: ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(publicUrl),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: site.keywords,
  authors: [{ name: site.ownerName, url: site.repoUrl }],
  creator: site.ownerName,
  publisher: site.ownerName,
  category: "technology",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
  colorScheme: "light dark",
};

const NAV = [
  ["/#como-funciona", "Cómo funciona"],
  ["/#funciones", "Funciones"],
  ["/#la-app", "La app"],
  ["/#instalar", "Instalar"],
  ["/#preguntas", "Preguntas"],
] as const;

const navLink =
  "rounded-lg px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-red-600 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white";
const footLink = "transition-colors hover:text-zinc-900 dark:hover:text-white";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#contenido"
          className="sr-only z-50 rounded-lg bg-red-700 px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Saltar al contenido
        </a>

        <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/80">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" className="flex items-center gap-2.5 font-semibold text-zinc-900 dark:text-white" aria-label={`${site.name}, inicio`}>
              <Logo className="h-8 w-8" />
              <span>{site.name}</span>
            </Link>
            <nav aria-label="Principal" className="flex items-center gap-1">
              <div className="hidden items-center gap-1 lg:flex">
                {NAV.map(([href, label]) => (
                  <Link key={href} href={href} className={navLink}>
                    {label}
                  </Link>
                ))}
              </div>
              <a href={site.repoUrl} className={navLink} aria-label="Código fuente en GitHub">
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={site.downloads.installer}
                className="ml-1 inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3 py-1.5 text-sm font-medium text-white shadow-sm shadow-red-700/20 transition-all hover:bg-red-600 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
              >
                <DownloadIcon className="h-4 w-4" />
                Descargar
              </a>
            </nav>
          </div>
        </header>

        <div id="contenido" className="flex flex-1 flex-col">
          {children}
        </div>

        <footer className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 text-sm text-zinc-500 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
            <div className="max-w-md">
              <p className="flex items-center gap-2 font-medium text-zinc-800 dark:text-zinc-200">
                <Logo className="h-6 w-6" />
                {site.name}
              </p>
              <p className="mt-3">
                Proyecto independiente y de código abierto. No está afiliado ni respaldado por Autodesk ni por
                Anthropic. AutoCAD es una marca de Autodesk, Inc. y Claude es una marca de Anthropic, PBC.
              </p>
              <p className="mt-3">
                El trabajo de dibujo es de{" "}
                <a href={site.originalUrl} className="font-medium text-zinc-700 underline-offset-4 hover:underline dark:text-zinc-300">
                  AutoCAD MCP Pro
                </a>{" "}
                de Umutcan Edizsalan (licencia MIT).
              </p>
            </div>
            <nav aria-label="Producto" className="flex flex-col gap-2">
              <p className="font-medium text-zinc-800 dark:text-zinc-200">Producto</p>
              <a href={site.downloads.installer} className={footLink}>Descargar para Windows</a>
              <a href={site.releasesUrl} className={footLink}>Todas las versiones</a>
              <a href={site.changelogUrl} className={footLink}>Novedades</a>
            </nav>
            <nav aria-label="Ayuda" className="flex flex-col gap-2">
              <p className="font-medium text-zinc-800 dark:text-zinc-200">Ayuda</p>
              <a href={site.guideUrl} className={footLink}>Guía paso a paso</a>
              <a href={site.issuesUrl} className={footLink}>Informar de un problema</a>
              <a href={site.repoUrl} className={footLink}>Código fuente</a>
              <a href={site.licenseUrl} className={footLink}>Licencia MIT</a>
            </nav>
          </div>
        </footer>
        <ServiceWorker />
      </body>
    </html>
  );
}
