"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { tracks } from "@/lib/data/mock-data";
import { useAtmosStore } from "@/lib/store/atmos-store";

export default function MusicPage() {
  const playing = useAtmosStore((s) => s.musicPlaying);
  const toggleMusic = useAtmosStore((s) => s.toggleMusic);

  return (
    <div className="grid gap-4">
      <Card className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">Music Recommendations</h2>
          <p className="text-sm text-zinc-400">Smart Telugu, Hindi, and English mood mixes.</p>
        </div>
        <Button onClick={toggleMusic}>{playing ? "Pause" : "Play"}</Button>
      </Card>

      <div className="grid gap-3 md:grid-cols-3">
        {tracks.map((track) => (
          <Card key={track.id} className="p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={track.cover} alt={track.title} className="mb-3 h-40 w-full rounded-xl object-cover" />
            <p className="font-semibold text-white">{track.title}</p>
            <p className="text-sm text-zinc-400">{track.artist}</p>
            <p className="mt-2 text-xs text-cyan-200">{track.language}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
