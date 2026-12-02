"use client";

import { useEffect } from "react";

/** Registra el service worker (public/sw.js) para instalar la web como app y verla sin conexión. */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch(() => {
      /* sin service worker la web funciona igual */
    });
  }, []);
  return null;
}
