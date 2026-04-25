"use client";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { wellnessData } from "@/lib/data/mock-data";
import { useAtmosStore } from "@/lib/store/atmos-store";

export default function WellnessPage() {
  const hydration = useAtmosStore((s) => s.hydration);
  const setHydration = useAtmosStore((s) => s.setHydration);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <h2 className="font-display text-2xl font-bold text-white">Wellness</h2>
        <p className="mb-4 text-sm text-zinc-400">Track AQI, hydration, and mood.</p>
        <div className="space-y-4">
          <div>
            <div className="mb-2 flex items-center justify-between text-sm text-zinc-300">
              <span>Hydration</span>
              <span>{hydration}%</span>
            </div>
            <Progress value={hydration} />
            <input className="mt-3 w-full" type="range" min={0} max={100} value={hydration} onChange={(e) => setHydration(Number(e.target.value))} />
          </div>
          <p className="rounded-xl border border-emerald-300/20 bg-emerald-400/10 p-3 text-emerald-100">Best workout window: {wellnessData.workoutWindow}</p>
        </div>
      </Card>
      <Card>
        <h3 className="font-display text-xl text-white">Daily Stats</h3>
        <div className="mt-4 grid gap-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-200">AQI: {wellnessData.aqiTrend.at(-1)?.value}</div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-200">Steps: {wellnessData.steps.toLocaleString()}</div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-zinc-200">Mood: {wellnessData.mood}%</div>
        </div>
      </Card>
    </div>
  );
}
