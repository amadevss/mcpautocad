import Image from "next/image";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { CopyField } from "@/components/copy-button";
import { HeroPreview } from "@/components/hero-preview";
import {
  ArrowRightIcon,
  BackupIcon,
  BlockIcon,
  BoltIcon,
  ChatIcon,
  CheckIcon,
  CheckListIcon,
  ChevronIcon,
  ComputerIcon,
  CubeIcon,
  CursorIcon,
  DownloadIcon,
  GearIcon,
  GithubIcon,
  HouseIcon,
  LayersIcon,
  LineIcon,
  LockIcon,
  PackageIcon,
  PipeIcon,
  PlugIcon,
  PulseIcon,
  RestartIcon,
  RulerIcon,
  SearchIcon,
  ShieldIcon,
  SlidersIcon,
  WindowsIcon,
  ZipIcon,
} from "@/components/icons";
import { PromptChip } from "@/components/prompt-chip";
import { Tabs } from "@/components/tabs";
import { ThemeImage } from "@/components/theme-image";
import { FAQ, MODES, PROMPTS } from "@/lib/content";
import { latestVersion, publicUrl, site } from "@/lib/site";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

const FEATURES: { icon: IconType; title: string; text: string }[] = [
  { icon: LineIcon, title: "Dibujo 2D", text: "Líneas, polilíneas, círculos, arcos, rectángulos y sombreados con medidas exactas." },
  { icon: RulerIcon, title: "Cotas y textos", text: "Cotas, cadenas de cotas, textos y anotaciones, sin calcular nada a mano." },
  { icon: LayersIcon, title: "Capas y estilos", text: "Crea y ordena capas (también las normas ISO), colores y tipos de línea." },
  { icon: BlockIcon, title: "Bloques", text: "Crea, inserta y revisa bloques para no repetir el mismo dibujo dos veces." },
  { icon: GearIcon, title: "Mecánica", text: "Piezas y vistas, patrones de agujeros, piezas normalizadas, soldadura y acabados." },
  { icon: HouseIcon, title: "Arquitectura", text: "Muros, vanos, escaleras, ejes, habitaciones y plantas completas con sus áreas." },
  { icon: PipeIcon, title: "P&ID y planta", text: "Símbolos, líneas e índices de tuberías e instrumentación, y metrados de tuberías y cables." },
  { icon: CubeIcon, title: "Sólidos 3D", text: "Cajas, cilindros y extrusiones directamente en tu AutoCAD." },
  { icon: CheckListIcon, title: "Revisión y exportación", text: "Claude revisa la calidad del plano y lo exporta a PDF o DXF." },
];

const APP_FEATURES: { icon: IconType; title: string; text: string }[] = [
  { icon: PulseIcon, title: "Indicadores de estado", text: "Ves al instante si Claude está conectado, si AutoCAD responde y si hay una versión nueva." },
  { icon: RestartIcon, title: "Reinicia Claude con un clic", text: "Después de conectar o guardar, cierra y vuelve a abrir Claude Desktop por ti, siempre preguntando antes." },
  { icon: SlidersIcon, title: "Tú eliges las herramientas", text: "Modo, paquetes y herramientas una por una, con el coste en tokens de cada opción en vivo." },
  { icon: SearchIcon, title: "Diagnóstico paso a paso", text: "Si Claude no ve las herramientas, el diagnóstico te dice qué falla y qué hacer en una frase." },
];

const SECURITY: { icon: IconType; title: string; text: string }[] = [
  { icon: ComputerIcon, title: "Todo en tu equipo", text: "La app solo escucha en tu PC y rechaza peticiones de otras páginas web." },
  { icon: ShieldIcon, title: "Comandos libres apagados", text: "Las herramientas que ejecutan comandos y LISP vienen apagadas, y el modo sin restricciones nunca se activa." },
  { icon: BackupIcon, title: "Copia antes de tocar nada", text: "La configuración de Claude solo se cambia con Claude cerrado y siempre se guarda una copia antes." },
  { icon: LockIcon, title: "Código abierto", text: "Licencia MIT. El instalador se construye en GitHub Actions, a la vista de cualquiera." },
];

const STATS = [
  ["246", "herramientas de dibujo"],
  ["7", "paquetes que activas a tu gusto"],
  ["≈ 550", "tokens en el modo más ligero"],
  ["100 %", "gratis y de código abierto"],
] as const;

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-wide text-red-700 uppercase dark:text-red-400">{eyebrow}</p>
        <h2 id={`${id}-titulo`} className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg text-pretty text-zinc-600 dark:text-zinc-400">{intro}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function Band({ children }: { children: ReactNode }) {
  return <div className="border-y border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/40">{children}</div>;
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="relative flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-700 text-sm font-semibold text-white">
        {n}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold">{title}</h3>
        <div className="mt-1 text-zinc-600 dark:text-zinc-400">{children}</div>
      </div>
    </li>
  );
}

function Note({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
      {children}
    </p>
  );
}

/** Ventana de la app con una captura real (clara u oscura según el tema). */
function AppShot({ light, dark, alt, height = 2360 }: { light: string; dark: string; alt: string; height?: number }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
        <span className="ml-2 text-xs text-zinc-500">MCP AutoCAD</span>
      </div>
      <div className="relative max-h-[34rem] overflow-hidden">
        <ThemeImage light={light} dark={dark} alt={alt} width={2000} height={height} sizes="(min-width: 1024px) 600px, 100vw" className="block h-auto w-full" />
        {height > 1500 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white dark:from-zinc-900" />
        )}
      </div>
      <figcaption className="sr-only">{alt}</figcaption>
    </figure>
  );
}

function JsonLd({ version }: { version: string }) {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: site.name,
      description: site.description,
      url: publicUrl,
      image: `${publicUrl}/opengraph-image`,
      screenshot: `${publicUrl}/img/panel-claro.png`,
      applicationCategory: "DesignApplication",
      applicationSubCategory: "CAD",
      operatingSystem: "Windows 10, Windows 11",
      softwareVersion: version,
      softwareRequirements: "AutoCAD (no LT) y Claude Desktop",
      downloadUrl: site.downloads.installer,
      installUrl: site.downloads.installer,
      license: "https://opensource.org/licenses/MIT",
      isAccessibleForFree: true,
      inLanguage: "es",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      author: { "@type": "Person", name: site.ownerName, url: site.repoUrl },
      sameAs: [site.repoUrl],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      url: publicUrl,
      inLanguage: "es",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      // El JSON se escapa para que no pueda cerrar la etiqueta <script>.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600";
const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-medium text-white shadow-sm shadow-red-700/25 transition-all hover:bg-red-600 hover:shadow-md active:scale-[0.98] ${focusRing}`;
const btnSecondary = `inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 font-medium text-zinc-800 transition-all hover:border-zinc-400 hover:bg-zinc-50 active:scale-[0.98] ${focusRing} dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800`;
const textLink = "font-medium text-red-700 underline-offset-4 hover:underline dark:text-red-400";

export default async function Home() {
  const version = await latestVersion();
  const maxTokens = Math.max(...MODES.map((m) => m.tokens));

  return (
    <main className="text-zinc-900 dark:text-zinc-100">
      <JsonLd version={version} />

      {/* Portada */}
      <div className="relative isolate overflow-hidden">
        <div className="cad-grid absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgb(200_16_46/0.14),transparent)] dark:bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgb(225_29_72/0.22),transparent)]" />
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div className="animate-fade-up">
            <a
              href={site.changelogUrl}
              className={`inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-800 transition-colors hover:bg-red-100 dark:border-red-900 dark:bg-red-950/60 dark:text-red-300 dark:hover:bg-red-950 ${focusRing}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
              Versión {version} · Novedades
              <ArrowRightIcon className="h-3 w-3" />
            </a>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Pídele a{" "}
              <span className="bg-gradient-to-r from-red-700 to-rose-500 bg-clip-text text-transparent dark:from-red-400 dark:to-rose-300">
                Claude
              </span>{" "}
              que dibuje en tu AutoCAD
            </h1>
            <p className="mt-5 max-w-xl text-lg text-pretty text-zinc-600 sm:text-xl dark:text-zinc-400">
              Describe lo que necesitas con tus palabras y míralo aparecer en tu dibujo: planos 2D, cotas, capas, bloques,
              piezas mecánicas, plantas de arquitectura, P&amp;ID y sólidos 3D.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={site.downloads.installer} className={btnPrimary}>
                <WindowsIcon className="h-4 w-4" />
                Descargar para Windows
              </a>
              <a href="#como-funciona" className={btnSecondary}>
                Cómo funciona
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
              {["Gratis", "Windows 10 y 11", "AutoCAD completo (no LT)", "Claude Desktop"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckIcon className="h-4 w-4 text-emerald-600" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="animate-fade-up [animation-delay:120ms]">
            <HeroPreview />
          </div>
        </div>

        {/* Cifras */}
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-200 lg:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800">
            {STATS.map(([value, label]) => (
              <div key={label} className="bg-white/90 px-5 py-6 text-center backdrop-blur dark:bg-zinc-950/90">
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-tight text-zinc-900 tabular-nums dark:text-white">{value}</span>
                  <span className="mt-1 block text-sm text-zinc-500">{label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Cómo funciona */}
      <Band>
        <Section id="como-funciona" eyebrow="Cómo funciona" title="De tus palabras a tu plano" intro="MCP AutoCAD conecta Claude Desktop con el AutoCAD abierto en tu PC usando el protocolo MCP.">
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              { icon: ChatIcon, title: "Le pides a Claude", text: "«Dibuja una brida de 150 mm con 6 agujeros de 18 mm». Como se lo dirías a un compañero." },
              { icon: PlugIcon, title: "MCP AutoCAD lo traduce", text: "Elige la herramienta adecuada y la convierte en órdenes exactas de AutoCAD." },
              { icon: CursorIcon, title: "AutoCAD lo dibuja", text: "El resultado aparece en tu dibujo abierto, en capas y con medidas reales, listo para seguir." },
            ].map(({ icon: I, title, text }, i) => (
              <li key={title} className="relative rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                    <I className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm text-zinc-400">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{text}</p>
                {i < 2 && (
                  <ArrowRightIcon className="absolute top-1/2 -right-3.5 z-10 hidden h-7 w-7 -translate-y-1/2 rounded-full border border-zinc-200 bg-white p-1.5 text-zinc-400 md:block dark:border-zinc-800 dark:bg-zinc-950" />
                )}
              </li>
            ))}
          </ol>
        </Section>
      </Band>

      {/* Funciones */}
      <Section id="funciones" eyebrow="Funciones" title="Todo lo que dibujas a diario" intro="246 herramientas organizadas en paquetes. Activa solo las que usas.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: I, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-red-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-red-900"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-100 text-red-700 transition-colors group-hover:bg-red-700 group-hover:text-white dark:bg-red-950 dark:text-red-300">
                <I className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-1 text-zinc-600 dark:text-zinc-400">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-center text-sm font-semibold text-zinc-500">Prueba a pedirle (pulsa para copiar)</h3>
          <ul className="mt-4 flex flex-wrap justify-center gap-2">
            {PROMPTS.map((p) => (
              <li key={p} className="max-w-full">
                <PromptChip text={p} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Ejemplo real */}
      <Band>
        <Section id="ejemplo" eyebrow="Un ejemplo real" title="Una planta completa con una sola petición" intro="Muros con sus uniones, puertas, ventanas, cadenas de cotas y el área de cada habitación, medida de los muros.">
          <figure className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl dark:border-zinc-800 dark:bg-white">
              <Image
                src="/img/ejemplo-plano.png"
                alt="Planta de 9 × 6,5 m con sala, cocina y dormitorio, con muros, puertas, ventanas, cotas y áreas"
                width={936}
                height={720}
                sizes="(min-width: 896px) 880px, 100vw"
                className="h-auto w-full rounded-xl"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-zinc-500">
              Dibujada con la herramienta <code className="rounded bg-zinc-200/70 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">arch_plan_from_spec</code> a
              partir de la petición «Dibuja una planta de 9 × 6,5 m con sala, cocina y dormitorio».
            </figcaption>
          </figure>
        </Section>
      </Band>

      {/* La app */}
      <Section id="la-app" eyebrow="La app" title="Todo bajo control, sin tocar archivos" intro="La app MCP AutoCAD conecta Claude en un clic y te deja decidir qué herramientas ve.">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.25fr]">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {APP_FEATURES.map(({ icon: I, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300">
                  <I className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <Tabs
            label="Pestañas de la app"
            tabs={[
              {
                id: "inicio",
                label: "Inicio",
                content: <AppShot light="/img/panel-claro.png" dark="/img/panel-oscuro.png" alt="Pestaña Inicio de la app: indicadores de estado, conexión con Claude Desktop, primeros pasos y ejemplos para copiar" />,
              },
              {
                id: "herramientas",
                label: "Herramientas",
                content: <AppShot light="/img/panel-herramientas-claro.png" dark="/img/panel-herramientas-oscuro.png" alt="Pestaña Herramientas: modos con sus tokens, paquetes con interruptores y barra inferior con Guardar" />,
              },
              {
                id: "diagnostico",
                label: "Diagnóstico",
                content: (
                  <AppShot
                    light="/img/panel-diagnostico-claro.png"
                    dark="/img/panel-diagnostico-oscuro.png"
                    height={1856}
                    alt="Diagnóstico terminado: «Todo está bien» y la lista de comprobaciones con su estado"
                  />
                ),
              },
            ]}
          />
        </div>
      </Section>

      {/* Modos */}
      <Band>
        <Section id="modos" eyebrow="Consumo" title="Elige cuánto gasta cada conversación" intro="Cada herramienta que Claude ve ocupa tokens. El modo es lo que más cambia el consumo, y lo cambias cuando quieras.">
          <div className="grid gap-4 md:grid-cols-3">
            {MODES.map((m) => {
              const recommended = "badge" in m;
              return (
                <div
                  key={m.id}
                  className={`flex flex-col rounded-2xl border bg-white p-6 dark:bg-zinc-950 ${
                    recommended ? "border-red-300 ring-1 ring-red-300 dark:border-red-900 dark:ring-red-900" : "border-zinc-200 dark:border-zinc-800"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {m.id === "ligero" ? (
                      <BoltIcon className="h-5 w-5 text-red-700 dark:text-red-400" />
                    ) : m.id === "busqueda" ? (
                      <SearchIcon className="h-5 w-5 text-red-700 dark:text-red-400" />
                    ) : (
                      <LayersIcon className="h-5 w-5 text-red-700 dark:text-red-400" />
                    )}
                    <h3 className="text-lg font-semibold">{m.name}</h3>
                    {recommended && (
                      <span className="ml-auto rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {m.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 flex-1 text-zinc-600 dark:text-zinc-400">{m.text}</p>
                  <p className="mt-5 text-2xl font-semibold tracking-tight tabular-nums">
                    ≈ {m.tokens.toLocaleString("es-ES")} <span className="text-base font-normal text-zinc-500">tokens</span>
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800" role="presentation">
                    <div className="h-full rounded-full bg-gradient-to-r from-red-700 to-rose-500" style={{ width: `${Math.max(2, (m.tokens / maxTokens) * 100)}%` }} />
                  </div>
                  <p className="mt-2 text-sm text-zinc-500">{m.tools}</p>
                </div>
              );
            })}
          </div>
        </Section>
      </Band>

      {/* Instalar */}
      <Section id="instalar" eyebrow="En 3 pasos" title="Instálalo en un par de minutos" intro="Necesitas Windows 10 u 11 (64 bits), AutoCAD completo y Claude Desktop. Python va incluido.">
        <div className="mx-auto max-w-3xl">
          <Tabs
            label="Elige cómo instalarlo"
            tabs={[
              {
                id: "instalador",
                label: "Instalador (recomendado)",
                content: (
                  <>
                    <ol className="grid gap-4">
                      <Step n={1} title="Descarga el instalador">
                        <a href={site.downloads.installer} className={`${btnPrimary} mt-2 w-full sm:w-auto`}>
                          <DownloadIcon className="h-4 w-4" />
                          Instalar-MCP-AutoCAD.exe
                        </a>
                      </Step>
                      <Step n={2} title="Ábrelo y sigue el asistente">
                        No pide permisos de administrador. Si Claude Desktop está abierto, te pedirá cerrarlo por completo
                        (clic derecho en su icono junto al reloj → <strong>Salir</strong>).
                      </Step>
                      <Step n={3} title="Pruébalo">
                        Abre AutoCAD con un dibujo y después Claude Desktop en modo <strong>Chat</strong>. En una
                        conversación nueva, el botón de herramientas debe mostrar <strong>autocad</strong>. Pídele:
                        <span className="mt-3 block">
                          <CopyField value="Dime el estado de AutoCAD y qué dibujo tengo abierto" label="Primera petición de prueba" />
                        </span>
                      </Step>
                    </ol>
                    <Note>
                      Si Windows muestra <strong>«Windows protegió su PC»</strong>, pulsa <strong>Más información → Ejecutar de todas
                      formas</strong>. Sale porque el instalador todavía no está firmado digitalmente.
                    </Note>
                  </>
                ),
              },
              {
                id: "extension",
                label: "Extensión .mcpb",
                content: (
                  <ol className="grid gap-4">
                    <Step n={1} title="Descarga la extensión">
                      <a href={site.downloads.extension} className={`${btnSecondary} mt-2 w-full sm:w-auto`}>
                        <PackageIcon className="h-4 w-4" />
                        MCP-AutoCAD.mcpb
                      </a>
                    </Step>
                    <Step n={2} title="Instálala en Claude Desktop">
                      Haz doble clic en el archivo (o arrástralo a Claude Desktop → Configuración → Extensiones) y pulsa{" "}
                      <strong>Instalar</strong>.
                    </Step>
                    <Step n={3} title="Configúrala">
                      En el formulario de la extensión elige el modo (<code className="font-mono text-sm">ligero</code>,{" "}
                      <code className="font-mono text-sm">completo</code> o <code className="font-mono text-sm">busqueda</code>) y
                      los paquetes. Después, desactiva y vuelve a activar la extensión.
                    </Step>
                  </ol>
                ),
              },
              {
                id: "portatil",
                label: "Portátil .zip",
                content: (
                  <ol className="grid gap-4">
                    <Step n={1} title="Descarga la versión portátil">
                      <a href={site.downloads.portable} className={`${btnSecondary} mt-2 w-full sm:w-auto`}>
                        <ZipIcon className="h-4 w-4" />
                        MCP-AutoCAD-portatil.zip
                      </a>
                    </Step>
                    <Step n={2} title="Descomprímela en una carpeta fija">
                      Por ejemplo <code className="font-mono text-sm">C:\MCP-AutoCAD</code>. Si la mueves después, vuelve a conectar.
                    </Step>
                    <Step n={3} title="Conecta con Claude">
                      Haz doble clic en <strong>MCP AutoCAD.exe</strong> y pulsa <strong>Conectar con Claude Desktop</strong>.
                    </Step>
                  </ol>
                ),
              },
            ]}
          />
          <p className="mt-6 text-center text-sm text-zinc-500">
            Usa <strong>una sola</strong> de las tres formas: con dos a la vez, Claude verá las herramientas repetidas.{" "}
            <a href={site.guideUrl} className={textLink}>
              Guía paso a paso
            </a>
          </p>
        </div>
      </Section>

      {/* Seguridad */}
      <Band>
        <Section id="seguridad" eyebrow="Seguridad" title="Tu AutoCAD, tus reglas" intro="Pensado para que puedas probarlo sin miedo a romper nada.">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY.map(({ icon: I, title, text }) => (
              <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <I className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </Section>
      </Band>

      {/* Preguntas */}
      <Section id="preguntas" eyebrow="Preguntas" title="Preguntas frecuentes">
        <div className="mx-auto max-w-3xl divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-950">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium transition-colors hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600 dark:hover:text-red-400">
                {f.q}
                <ChevronIcon className="chevron h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200" />
              </summary>
              <p className="animate-fade-in pb-5 text-zinc-600 dark:text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-zinc-500">
          ¿Otra duda?{" "}
          <a href={site.issuesUrl} className={textLink}>
            Abre un aviso en GitHub
          </a>{" "}
          y pega el informe del botón Diagnóstico de la app.
        </p>
      </Section>

      {/* Llamada final */}
      <section aria-labelledby="cta-titulo" className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-red-700 via-red-700 to-rose-600 p-8 text-white sm:p-12">
          <div className="cad-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <h2 id="cta-titulo" className="text-2xl font-semibold text-balance sm:text-3xl">
                Empieza a dibujar con Claude hoy
              </h2>
              <p className="mt-2 text-white/85">
                Gratis y de código abierto. Instálalo, conecta con un clic y pídele tu primer plano.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a
                href={site.downloads.installer}
                className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-medium text-red-800 transition-all hover:bg-red-50 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <WindowsIcon className="h-4 w-4" />
                Descargar para Windows
              </a>
              <a
                href={site.repoUrl}
                className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-xl border border-white/40 px-5 py-3 font-medium text-white transition-all hover:bg-white/10 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <GithubIcon className="h-4 w-4" />
                Ver en GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
