"use client";

import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Line,
  LineChart,
  Legend
} from "recharts";
import {
  AlarmClock,
  CarFront,
  Droplets,
  Dumbbell,
  Music4,
  Play,
  Route,
  SunMedium,
  Sunrise,
  Sunset,
  Umbrella,
  Waves
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CountUp } from "@/components/dashboard/count-up";
import { CommuteData, MusicTrack, PlannerEvent, WeatherSnapshot, WellnessData } from "@/lib/types";

export function WeatherHeroCard({ weather }: { weather: WeatherSnapshot }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="absolute -right-10 -top-10 h-40 w-40 animate-float rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="mb-3 flex items-center justify-between">
        <Badge className="bg-cyan-400/20 text-cyan-100">Today Weather</Badge>
        <SunMedium className="h-5 w-5 text-amber-300" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="font-display text-4xl font-bold text-white">
            <CountUp value={weather.temperature} suffix="C" />
          </p>
          <p className="mt-1 text-zinc-300">{weather.condition}</p>
          <p className="mt-4 text-sm text-zinc-300">{weather.summary}</p>
        </div>
        <div className="grid gap-2 text-sm text-zinc-300">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex items-center gap-2"><Umbrella className="h-4 w-4" />Rain Chance</span>
            <span>{weather.rainChance}%</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex items-center gap-2"><Waves className="h-4 w-4" />Feels Like</span>
            <span>{weather.feelsLike}C</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex items-center gap-2"><Sunrise className="h-4 w-4" />Sunrise</span>
            <span>{weather.sunrise}</span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="flex items-center gap-2"><Sunset className="h-4 w-4" />Sunset</span>
            <span>{weather.sunset}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

export function AIBriefCard({ brief }: { brief: string }) {
  return (
    <Card>
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-cyan-200">AI Daily Brief</p>
      <p className="text-sm leading-relaxed text-zinc-200">{brief}</p>
    </Card>
  );
}

export function PlannerCard({ events }: { events: PlannerEvent[] }) {
  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold text-white">Today Planner</h3>
      <div className="space-y-3">
        {events.map((event) => (
          <motion.div key={event.id} whileHover={{ scale: 1.01 }} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-medium text-zinc-100">{event.time}</span>
              <Badge className={event.priority === "high" ? "bg-rose-400/20 text-rose-100" : event.priority === "medium" ? "bg-amber-400/20 text-amber-100" : "bg-emerald-400/20 text-emerald-100"}>{event.priority}</Badge>
            </div>
            <p className="text-sm text-white">{event.title}</p>
            {event.weatherRisk ? <p className="mt-1 text-xs text-cyan-200">{event.weatherRisk}</p> : null}
          </motion.div>
        ))}
      </div>
    </Card>
  );
}

export function CommuteCard({ commute }: { commute: CommuteData }) {
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Commute</h3>
        <Badge className="bg-indigo-400/20 text-indigo-100">{commute.traffic} Traffic</Badge>
      </div>
      <div className="mb-3 h-36 rounded-2xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-cyan-500/10 to-transparent p-3">
        <div className="flex items-center gap-2 text-xs text-zinc-300"><Route className="h-4 w-4" />{commute.from} to {commute.to}</div>
        <div className="mt-6 flex items-end justify-between">
          <p className="text-2xl font-bold text-white">{commute.eta}</p>
          <CarFront className="h-8 w-8 text-cyan-200" />
        </div>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-sm text-zinc-300">Leave by {commute.leaveBy}</p>
        <Button size="sm">Leave Now</Button>
      </div>
    </Card>
  );
}

export function WellnessCard({ wellness }: { wellness: WellnessData }) {
  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold text-white">Wellness</h3>
      <div className="space-y-4 text-sm">
        <div>
          <div className="mb-2 flex items-center justify-between text-zinc-300">
            <span className="flex items-center gap-2"><Droplets className="h-4 w-4" />Hydration</span>
            <span>{wellness.hydration}%</span>
          </div>
          <Progress value={wellness.hydration} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-zinc-400">Steps</p>
            <p className="font-display text-2xl text-white">{wellness.steps.toLocaleString()}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="text-zinc-400">Mood</p>
            <p className="font-display text-2xl text-white">{wellness.mood}%</p>
          </div>
        </div>
        <p className="rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-3 text-emerald-100">Best workout time: {wellness.workoutWindow}</p>
      </div>
    </Card>
  );
}

export function MusicCard({ tracks, playing, onToggle }: { tracks: MusicTrack[]; playing: boolean; onToggle: () => void }) {
  const current = tracks[0];
  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-white">Music Picks</h3>
        <Badge className={playing ? "animate-pulse bg-fuchsia-400/20 text-fuchsia-100" : "bg-white/10 text-zinc-300"}>Live Mix</Badge>
      </div>
      <div className="mb-3 grid grid-cols-[72px_1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={current.cover} alt={current.title} className="h-[72px] w-[72px] rounded-lg object-cover" />
        <div>
          <p className="font-medium text-white">{current.title}</p>
          <p className="text-sm text-zinc-400">{current.artist}</p>
        </div>
        <button onClick={onToggle} className="rounded-full border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20">
          <Play className="h-4 w-4" />
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 text-xs text-zinc-300">
        {tracks.map((track) => (
          <div key={track.id} className="rounded-lg border border-white/10 bg-white/5 p-2 text-center">
            <p className="truncate">{track.language}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function AnalyticsCard({ data }: { data: { time: string; temp: number; aqi: number; productivity: number }[] }) {
  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold text-white">Analytics</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="time" stroke="#9ca3af" fontSize={11} />
            <YAxis stroke="#9ca3af" fontSize={11} />
            <Tooltip contentStyle={{ background: "rgba(15,23,42,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12 }} />
            <Legend />
            <Line type="monotone" dataKey="temp" stroke="#22d3ee" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="aqi" stroke="#a78bfa" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="productivity" stroke="#34d399" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}

export function QuickActionsCard() {
  const actions = [
    { label: "Play Focus Mode", icon: Play },
    { label: "Navigate Home", icon: Route },
    { label: "Start Workout", icon: Dumbbell },
    { label: "Relax Mode", icon: Music4 },
    { label: "Umbrella Reminder", icon: AlarmClock }
  ];

  return (
    <Card>
      <h3 className="mb-4 font-display text-lg font-semibold text-white">Quick Actions</h3>
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button key={action.label} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-zinc-100 transition hover:border-cyan-300/30 hover:bg-cyan-300/10">
              <Icon className="h-4 w-4 text-cyan-200" />
              {action.label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}

export function AqiMiniChart({ data }: { data: { time: string; value: number }[] }) {
  return (
    <div className="h-28">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="aqiGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" hide />
          <YAxis hide />
          <Tooltip contentStyle={{ background: "rgba(15,23,42,0.9)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12 }} />
          <Area type="monotone" dataKey="value" stroke="#22d3ee" fill="url(#aqiGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
