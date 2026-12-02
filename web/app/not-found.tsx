import Link from "next/link";
import { CursorIcon } from "@/components/icons";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="cad-grid flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <CursorIcon className="h-12 w-12 text-red-700 dark:text-red-400" />
      <p className="mt-6 font-mono text-sm text-zinc-500">Error 404 · objeto no encontrado</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Esta página no está en el dibujo</h1>
      <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-400">Puede que el enlace esté mal escrito o que la página ya no exista.</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-3 font-medium text-white transition-all hover:bg-red-600 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
