import { commuteData, plannerEvents, tempTrend, tracks, weatherSnapshot, wellnessData } from "@/lib/data/mock-data";

const delay = (ms = 420) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getDashboardData() {
  await delay();
  return {
    weather: weatherSnapshot,
    planner: plannerEvents,
    commute: commuteData,
    wellness: wellnessData,
    tracks,
    analytics: tempTrend,
    brief:
      "Busy morning ahead. Leave by 8:20 AM due traffic. AQI moderate. Great evening for a walk."
  };
}
