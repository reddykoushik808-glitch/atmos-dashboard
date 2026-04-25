import { plannerEvents } from "@/lib/data/mock-data";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function PlannerPage() {
  return (
    <div className="grid gap-4">
      <Card>
        <h2 className="font-display text-2xl font-bold text-white">Planner</h2>
        <p className="text-sm text-zinc-400">Calendar sync, timeline priorities and weather conflict hints.</p>
      </Card>
      <div className="grid gap-3">
        {plannerEvents.map((event) => (
          <Card key={event.id} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">{event.time}</p>
              <p className="font-medium text-white">{event.title}</p>
              {event.weatherRisk ? <p className="text-xs text-cyan-200">{event.weatherRisk}</p> : null}
            </div>
            <Badge>{event.priority}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}
