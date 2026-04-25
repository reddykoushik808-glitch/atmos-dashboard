import type { Metadata } from "next";
import "./globals.css";
import { ThemeSync } from "@/components/layout/theme-sync";
import { CursorGlow } from "@/components/layout/cursor-glow";

export const metadata: Metadata = {
  title: "atmOS",
  description: "Premium AI smart daily dashboard"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased">
        <ThemeSync />
        <CursorGlow />
        <div className="pointer-events-none fixed inset-0 -z-20 bg-[radial-gradient(circle_at_10%_0%,rgba(59,130,246,0.2),transparent_35%),radial-gradient(circle_at_90%_10%,rgba(168,85,247,0.2),transparent_35%),linear-gradient(135deg,#070c19,#0a1124_35%,#0c1a36)]" />
        <div className="pointer-events-none fixed inset-0 -z-10 opacity-35 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.22)_1px,transparent_0)] [background-size:24px_24px]" />
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-[8%] top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="absolute right-[10%] top-40 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />
        </div>
        {children}
      </body>
    </html>
  );
}
