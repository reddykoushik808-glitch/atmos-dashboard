"use client";

import { Bell, CloudSun, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useLiveClock } from "@/lib/hooks/use-live-clock";

export function TopHeader() {
  const time = useLiveClock();

  return (
    <header className="mb-5 flex flex-col gap-3 rounded-3xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="font-display text-2xl font-bold text-white lg:text-3xl">Good Morning, Isabella</h1>
        <p className="text-sm text-zinc-400">Your AI-powered day at a glance</p>
      </div>

      <div className="flex flex-1 items-center gap-3 lg:max-w-2xl lg:justify-end">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input placeholder="Search plans, routes, playlists..." className="pl-9" />
        </div>
        <button className="rounded-xl border border-white/20 bg-white/10 p-2 text-zinc-200 hover:bg-white/20">
          <Bell className="h-4 w-4" />
        </button>
        <Badge className="gap-1 bg-cyan-400/20 text-cyan-100">
          <CloudSun className="h-3.5 w-3.5" />
          27C
        </Badge>
        <Badge>{time}</Badge>
      </div>
    </header>
  );
}
