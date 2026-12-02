/** Textos de la landing. Las cifras de herramientas y tokens salen de mcpautocad/catalogo.json (v0.2.0). */

export const MODES = [
  {
    id: "ligero",
    name: "Ligero",
    badge: "Recomendado",
    text: "El día a día: dibujo 2D, cotas, capas, bloques y revisión.",
    tools: "66 herramientas",
    tokens: 27600,
  },
  {
    id: "busqueda",
    name: "Búsqueda",
    text: "Gasta lo mínimo: Claude busca la herramienta que necesita cuando la necesita.",
    tools: "3 herramientas (llega a 241)",
    tokens: 550,
  },
  {
    id: "completo",
    name: "Completo",
    text: "Todas las herramientas a la vista, a cambio de más tokens.",
    tools: "241 herramientas (246 con 3D)",
    tokens: 97300,
  },
] as const;

export const PROMPTS = [
  "Dime el estado de AutoCAD y qué dibujo tengo abierto",
  "Dibuja un rectángulo de 100 × 50 y un círculo de radio 20 en su centro",
  "Crea las capas ISO para un plano mecánico",
  "Dibuja una planta de 9 × 6,5 m con sala, cocina y dormitorio",
  "Acota todas las piezas de la capa CONTORNOS",
  "Revisa la calidad de este plano y dime qué corregirías",
  "Exporta el dibujo a PDF",
];

export const FAQ = [
  {
    q: "¿Cuánto cuesta?",
    a: "Nada. MCP AutoCAD es gratis y de código abierto (licencia MIT). Solo necesitas tu licencia de AutoCAD y una cuenta de Claude.",
  },
  {
    q: "¿Qué necesito para usarlo?",
    a: "Windows 10 u 11 de 64 bits, AutoCAD completo (no LT) y Claude Desktop instalado. No hace falta instalar Python: va incluido.",
  },
  {
    q: "¿Funciona con AutoCAD LT?",
    a: "No. AutoCAD LT no tiene la interfaz COM que usa MCP AutoCAD para dibujar. Necesitas AutoCAD completo; está probado con AutoCAD 2025.",
  },
  {
    q: "¿Funciona en Claude web o en el móvil?",
    a: "No. Funciona en Claude Desktop para Windows, en modo Chat, porque necesita hablar con el AutoCAD instalado en tu PC.",
  },
  {
    q: "¿Mis dibujos salen de mi equipo?",
    a: "MCP AutoCAD funciona solo en tu equipo y no envía tus archivos a ningún sitio. Claude recibe lo que le pides y la información que las herramientas le devuelven, como cualquier conversación.",
  },
  {
    q: "¿Claude puede borrar o romper mi dibujo?",
    a: "Las herramientas que ejecutan comandos y LISP libres vienen apagadas y el modo sin restricciones está siempre desactivado. Aun así, guarda tu trabajo antes de pedir cambios grandes, como harías con cualquier macro.",
  },
  {
    q: "Windows dice «Windows protegió su PC». ¿Es seguro?",
    a: "Sale porque el instalador todavía no está firmado digitalmente. Pulsa «Más información → Ejecutar de todas formas». El código es abierto y se construye en GitHub Actions a la vista de todos.",
  },
  {
    q: "Claude no ve las herramientas, ¿qué hago?",
    a: "Abre la app MCP AutoCAD y ve a Ayuda → Hacer diagnóstico. Lo más habitual es que Claude Desktop no se haya reiniciado del todo: usa el botón «Reiniciar Claude Desktop».",
  },
];
