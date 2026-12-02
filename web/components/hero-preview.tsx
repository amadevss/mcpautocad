import { CheckIcon, Logo } from "./icons";

/**
 * Vista previa de la portada: la petición en Claude y el plano que aparece en AutoCAD.
 * Es una ilustración (SVG): los trazos se dibujan solos al cargar.
 */
export function HeroPreview() {
  // Planta de 9 × 6,5 m a 30 px por metro.
  const x0 = 50, y0 = 40, w = 270, h = 195, mid = x0 + 135, cut = y0 + 90;
  const walls = [
    `M${x0} ${y0}h${w}v${h}h${-w}z`,
    `M${mid} ${y0}v40m0 30v${h - 70}`,
    `M${mid} ${cut}h45m30 0h${w - 135 - 75}`,
  ];
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-red-500/25 via-rose-400/10 to-amber-300/20 blur-2xl dark:from-red-600/25 dark:to-amber-500/10" />

      {/* Claude */}
      <div className="relative z-10 mr-8 rounded-2xl border border-zinc-200 bg-white/90 p-4 shadow-xl backdrop-blur sm:mr-16 dark:border-zinc-800 dark:bg-zinc-900/90">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Claude Desktop · autocad conectado
        </div>
        <p className="mt-3 ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-md bg-zinc-100 px-4 py-2.5 text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100">
          Dibuja una planta de 9 × 6,5 m con sala, cocina y dormitorio, con cotas.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
            <Logo className="h-3.5 w-3.5" />
            arch_plan_from_spec
            <CheckIcon className="h-3.5 w-3.5 text-emerald-600" />
          </span>
          <span className="text-zinc-500">Listo: 3 habitaciones, 2 puertas, 3 ventanas y cotas.</span>
        </div>
      </div>

      {/* AutoCAD */}
      <div className="relative mt-3 ml-6 overflow-hidden rounded-2xl border border-zinc-700/60 bg-[#1f2329] shadow-2xl sm:ml-14">
        <div className="flex items-center justify-between border-b border-white/5 bg-[#2b3038] px-3 py-2 text-[11px] text-zinc-400">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
            <span className="ml-2">planta.dwg</span>
          </span>
          <span className="font-mono">MODELO</span>
        </div>
        <svg viewBox="0 0 370 270" className="block w-full">
          <defs>
            <pattern id="hero-grid" width="15" height="15" patternUnits="userSpaceOnUse">
              <path d="M15 0H0v15" fill="none" stroke="#ffffff" strokeOpacity=".05" />
            </pattern>
          </defs>
          <rect width="370" height="270" fill="url(#hero-grid)" />
          {/* muros */}
          <g fill="none" stroke="#f4f4f5" strokeWidth="5" strokeLinejoin="miter">
            {walls.map((d, i) => (
              <path key={d} d={d} pathLength={1} className="draw animate-draw" style={{ animationDelay: `${0.2 + i * 0.5}s` }} />
            ))}
          </g>
          {/* puertas y ventanas */}
          <g fill="none" strokeWidth="1.4" className="animate-fade-in" style={{ animationDelay: "1.9s" }}>
            <path d={`M${mid} ${y0 + 40}a30 30 0 0 1 30 30h-30`} stroke="#facc15" />
            <path d={`M${mid + 45} ${cut}a30 30 0 0 1 30 -30v30`} stroke="#facc15" />
            <path d={`M${x0 + 40} ${y0 + h}h50M${x0 + 40} ${y0 + h - 4}h50`} stroke="#38bdf8" strokeWidth="2" />
            <path d={`M${mid + 50} ${y0}h45M${mid + 50} ${y0 + 4}h45`} stroke="#38bdf8" strokeWidth="2" />
            <path d={`M${x0 + w} ${cut + 40}v45M${x0 + w - 4} ${cut + 40}v45`} stroke="#38bdf8" strokeWidth="2" />
          </g>
          {/* cotas */}
          <g stroke="#4ade80" strokeWidth="1" className="animate-fade-in" style={{ animationDelay: "2.3s" }}>
            <path d={`M${x0} ${y0 - 18}h${w}M${x0} ${y0 - 24}v12M${x0 + w} ${y0 - 24}v12`} />
            <path d={`M${x0 - 20} ${y0}v${h}M${x0 - 26} ${y0}h12M${x0 - 26} ${y0 + h}h12`} />
            <g fill="#4ade80" stroke="none" fontSize="10" fontFamily="ui-monospace, monospace" textAnchor="middle">
              <text x={x0 + w / 2} y={y0 - 22}>9,00</text>
              <text x={x0 - 24} y={y0 + h / 2} transform={`rotate(-90 ${x0 - 24} ${y0 + h / 2})`}>6,50</text>
            </g>
          </g>
          {/* habitaciones */}
          <g fill="#d4d4d8" fontSize="10" fontFamily="ui-sans-serif, system-ui" textAnchor="middle" className="animate-fade-in" style={{ animationDelay: "2.6s" }}>
            <text x={x0 + 67} y={y0 + 95} fontWeight="600">SALA</text>
            <text x={x0 + 67} y={y0 + 109} fill="#a1a1aa" fontSize="9">29,25 m²</text>
            <text x={mid + 67} y={y0 + 48} fontWeight="600">COCINA</text>
            <text x={mid + 67} y={y0 + 62} fill="#a1a1aa" fontSize="9">13,50 m²</text>
            <text x={mid + 67} y={cut + 55} fontWeight="600">DORMITORIO</text>
            <text x={mid + 67} y={cut + 69} fill="#a1a1aa" fontSize="9">15,75 m²</text>
          </g>
          {/* cursor de AutoCAD */}
          <g stroke="#f4f4f5" strokeWidth="1" opacity=".85">
            <path d="M335 248h-20m40 0h-14M335 248v-20m0 40v-14" />
            <rect x="331" y="244" width="8" height="8" fill="none" />
          </g>
        </svg>
        <div className="flex items-center justify-between border-t border-white/5 bg-[#2b3038] px-3 py-1.5 font-mono text-[10px] text-zinc-500">
          <span>
            Comando: <span className="text-zinc-300">listo</span>
            <span className="animate-blink ml-0.5 text-zinc-300">▍</span>
          </span>
          <span>9000.00, 6500.00, 0.00</span>
        </div>
      </div>
    </div>
  );
}
