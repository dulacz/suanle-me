"use client";

import { useEffect } from "react";
import { basePath } from "@/lib/site";

export function PwaRegister() {
  useEffect(() => {
    // Under a base path another site owns the origin, and its service worker (if any) handles offline use.
    if (process.env.NODE_ENV !== "production" || basePath) {
      return;
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // PWA registration is progressive enhancement; the app still works without it.
      });
    }
  }, []);

  return null;
}
