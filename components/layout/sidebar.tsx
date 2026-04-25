"use client";

import { Home, CalendarCheck2, Car, HeartPulse, Music2, Settings, Sparkles } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/planner", label: "Planner", icon: CalendarCheck2 },
  { href: "/travel", label: "Travel", icon: Car },
  { href: "/wellness", label: "Wellness", icon: HeartPulse },
  { href: "/music", label: "Music", icon: Music2 },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-5 h-[calc(100vh-2.5rem)] rounded-3xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl">
      <div className="mb-7 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/20 text-cyan-300">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-xl font-bold text-white">atmOS</p>
          <p className="text-xs text-zinc-400">AI Daily Dashboard</p>
        </div>
      </div>

      <nav className="space-y-2">
        {nav.map((item, i) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <motion.div key={item.href} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}>
              <Link
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-all",
                  active
                    ? "border-cyan-300/40 bg-cyan-300/20 text-cyan-100"
                    : "border-white/5 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      <div className="mt-auto flex h-[calc(100%-340px)] items-end">
        <div className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-3">
          <Avatar>
            <AvatarImage src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop" alt="Profile" />
            <AvatarFallback>IZ</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold text-white">Isabella</p>
            <p className="text-xs text-zinc-400">Premium Plan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
