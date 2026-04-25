"use client";

import { useEffect } from "react";

export function CursorGlow() {
  useEffect(() => {
    const handler = (event: MouseEvent) => {
      const root = document.documentElement;
      root.style.setProperty("--glow-x", `${event.clientX}px`);
      root.style.setProperty("--glow-y", `${event.clientY}px`);
    };

    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  return <div className="pointer-events-none fixed inset-0 z-10 hidden bg-[radial-gradient(380px_circle_at_var(--glow-x)_var(--glow-y),rgba(56,189,248,0.13),transparent_40%)] lg:block" />;
}
