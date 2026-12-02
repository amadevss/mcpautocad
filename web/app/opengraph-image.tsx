import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const grid = "linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)";

// Imagen para compartir en redes (Open Graph y X/Twitter), generada en el build.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #18181b 0%, #2a0a12 55%, #7f1022 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: grid, backgroundSize: "40px 40px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <svg width="68" height="68" viewBox="0 0 1024 1024">
              <rect x="41" y="41" width="942" height="942" rx="210" fill="#d01a35" />
              <g fill="none" stroke="#fff" strokeWidth="72">
                <rect x="379" y="379" width="266" height="266" />
                <path d="M143 512h175M706 512h175M512 143v175M512 706v175" />
              </g>
            </svg>
            <div style={{ fontSize: 34, fontWeight: 600 }}>{site.name}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>Pídele a Claude que dibuje en tu AutoCAD</div>
            <div style={{ fontSize: 28, opacity: 0.78 }}>Planos 2D, cotas, capas, mecánica, arquitectura, P&ID y 3D con tus palabras.</div>
          </div>
          <div style={{ display: "flex", gap: 12, fontSize: 22 }}>
            {["Gratis", "Código abierto", "Windows"].map((t) => (
              <div key={t} style={{ padding: "8px 18px", borderRadius: 999, background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        {/* Plano de ejemplo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1, paddingRight: 56 }}>
          <div style={{ display: "flex", position: "relative", width: 360, height: 300 }}>
          <svg width="360" height="300" viewBox="0 0 360 300">
            <g fill="none" stroke="#f4f4f5" strokeWidth="6">
              <rect x="30" y="40" width="300" height="220" />
              <path d="M180 40v45m0 35v140M180 140h50m35 0h65" />
            </g>
            <g fill="none" stroke="#facc15" strokeWidth="2">
              <path d="M180 85a35 35 0 0 1 35 35h-35" />
            </g>
            <g stroke="#4ade80" strokeWidth="1.5">
              <path d="M30 18h300M30 10v16M330 10v16" />
            </g>
            <g stroke="#ffffff" strokeWidth="1.5" opacity="0.9">
              <path d="M300 230h-22m44 0h-14M300 230v-22m0 44v-14" />
              <rect x="294" y="224" width="12" height="12" fill="none" />
            </g>
          </svg>
          {/* Satori no admite <text> en SVG: las etiquetas van como HTML encima. */}
          {[
            ["SALA", 105, 150],
            ["COCINA", 255, 90],
            ["DORMITORIO", 255, 200],
          ].map(([t, x, y]) => (
            <div
              key={t}
              style={{ position: "absolute", left: Number(x) - 70, top: Number(y) - 12, width: 140, display: "flex", justifyContent: "center", fontSize: 15, fontWeight: 600, color: "#e4e4e7" }}
            >
              {t}
            </div>
          ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
