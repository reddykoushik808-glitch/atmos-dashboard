"use client";

import { useEffect } from "react";
import { useAtmosStore } from "@/lib/store/atmos-store";

export function ThemeSync() {
  const darkMode = useAtmosStore((s) => s.darkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("light", !darkMode);
  }, [darkMode]);

  return null;
}
