"use client";

import { useEffect, useState } from "react";
import {
  AIBriefCard,
  AnalyticsCard,
  CommuteCard,
  MusicCard,
  PlannerCard,
  QuickActionsCard,
  WeatherHeroCard,
  WellnessCard
} from "@/components/dashboard/cards";
import { MotionCard } from "@/components/dashboard/motion-card";
import { Card } from "@/components/ui/card";
import { useAtmosStore } from "@/lib/store/atmos-store";
import { CommuteData, MusicTrack, PlannerEvent, WeatherSnapshot, WellnessData } from "@/lib/types";

type DashboardState = {
  weather: WeatherSnapshot;
  planner: PlannerEvent[];
  commute: CommuteData;
  wellness: WellnessData;
  tracks: MusicTrack[];
  analytics: { time: string; temp: number; aqi: number; productivity: number }[];
  brief: string;
  sources?: {
    weather: string;
    ai: string;
    maps: string;
    music: string;
  };
};

export default function DashboardPage() {
  const [data, setData] = useState<DashboardState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const musicPlaying = useAtmosStore((s) => s.musicPlaying);
  const toggleMusic = useAtmosStore((s) => s.toggleMusic);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => {
        if (!res.ok) throw new Error("dashboard request failed");
        return res.json();
      })
      .then((res) => setData(res))
      .catch(() => setError("Could not load dashboard data."));
  }, []);

  if (error) {
    return <Card className="text-rose-200">{error}</Card>;
  }

  if (!data) {
    return <div className="rounded-2xl border border-white/15 bg-white/5 p-10 text-center text-zinc-300">Loading atmOS dashboard...</div>;
  }

  return (
    <div className="grid gap-4 pb-8">
      {data.sources ? (
        <Card className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Weather: {data.sources.weather}</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">AI: {data.sources.ai}</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Maps: {data.sources.maps}</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1">Music: {data.sources.music}</span>
        </Card>
      ) : null}
      <MotionCard delay={0.02}>
        <WeatherHeroCard weather={data.weather} />
      </MotionCard>

      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-4">
          <MotionCard delay={0.06}>
            <AIBriefCard brief={data.brief} />
          </MotionCard>
          <MotionCard delay={0.08}>
            <PlannerCard events={data.planner} />
          </MotionCard>
          <MotionCard delay={0.1}>
            <AnalyticsCard data={data.analytics} />
          </MotionCard>
          <MotionCard delay={0.12}>
            <QuickActionsCard />
          </MotionCard>
        </div>

        <div className="grid gap-4">
          <MotionCard delay={0.07}>
            <CommuteCard commute={data.commute} />
          </MotionCard>
          <MotionCard delay={0.09}>
            <WellnessCard wellness={data.wellness} />
          </MotionCard>
          <MotionCard delay={0.11}>
            <MusicCard tracks={data.tracks} playing={musicPlaying} onToggle={toggleMusic} />
          </MotionCard>
        </div>
      </div>
    </div>
  );
}
