import { commuteData } from "@/lib/data/mock-data";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TravelPage() {
  return (
    <div className="grid gap-4">
      <Card>
        <h2 className="font-display text-2xl font-bold text-white">Maps / Commute</h2>
        <p className="text-sm text-zinc-400">Google Maps style commute preview with live traffic guidance.</p>
      </Card>
      <Card className="h-80 overflow-hidden p-0">
        <div className="h-full w-full bg-[linear-gradient(135deg,rgba(56,189,248,0.22),rgba(168,85,247,0.16))] p-6">
          <div className="mb-4 text-sm text-zinc-300">Route: {commuteData.from} to {commuteData.to}</div>
          <div className="rounded-2xl border border-white/15 bg-slate-950/40 p-4">
            <p className="text-3xl font-bold text-white">{commuteData.eta}</p>
            <p className="text-zinc-300">Traffic: {commuteData.traffic}</p>
            <p className="mt-3 text-sm text-cyan-200">Suggested leave by: {commuteData.leaveBy}</p>
            <Button className="mt-4">Navigate Now</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
