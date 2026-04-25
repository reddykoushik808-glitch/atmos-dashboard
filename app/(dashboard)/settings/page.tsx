"use client";

import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useAtmosStore } from "@/lib/store/atmos-store";

export default function SettingsPage() {
  const darkMode = useAtmosStore((s) => s.darkMode);
  const setDarkMode = useAtmosStore((s) => s.setDarkMode);
  const musicPlaying = useAtmosStore((s) => s.musicPlaying);
  const toggleMusic = useAtmosStore((s) => s.toggleMusic);

  return (
    <div className="grid gap-4">
      <Card>
        <h2 className="font-display text-2xl font-bold text-white">Settings</h2>
        <p className="text-sm text-zinc-400">Polish your atmOS experience.</p>
      </Card>

      <Card className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
          <div>
            <p className="font-medium text-white">Dark mode</p>
            <p className="text-xs text-zinc-400">Enable premium dark atmosphere</p>
          </div>
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
        </div>

        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
          <div>
            <p className="font-medium text-white">Auto music playback</p>
            <p className="text-xs text-zinc-400">Start smart mixes automatically</p>
          </div>
          <Switch checked={musicPlaying} onCheckedChange={toggleMusic} />
        </div>

        <div className="rounded-xl border border-cyan-300/20 bg-cyan-400/10 p-3 text-sm text-cyan-100">
          Settings are state-managed with Zustand and instantly reflected across pages.
        </div>
      </Card>
    </div>
  );
}
