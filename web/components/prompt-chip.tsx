"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

/** Ejemplo de petición para Claude que se copia con un clic. */
export function PromptChip({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      /* sin permiso de portapapeles: el texto sigue a la vista */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Copiar"
      className={`group inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-2 text-left text-sm transition-all active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${
        copied
          ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
          : "border-zinc-200 bg-white text-zinc-700 hover:border-red-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-red-900 dark:hover:text-white"
      }`}
    >
      <span className="min-w-0">«{text}»</span>
      {copied ? (
        <CheckIcon className="h-4 w-4 shrink-0" />
      ) : (
        <CopyIcon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-red-600" />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? "Copiado al portapapeles" : ""}
      </span>
    </button>
  );
}
