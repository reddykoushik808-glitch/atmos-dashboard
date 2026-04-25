import { CommuteData, MusicTrack, PlannerEvent, WeatherSnapshot, WellnessData } from "@/lib/types";

export const weatherSnapshot: WeatherSnapshot = {
  location: "Banjara Hills, Hyderabad",
  temperature: 27,
  condition: "Partly Cloudy",
  summary: "Calm afternoon with light clouds. Humidity moderate.",
  rainChance: 22,
  feelsLike: 30,
  sunrise: "06:01",
  sunset: "18:34",
  humidity: 58,
  wind: 14,
  aqi: 92
};

export const plannerEvents: PlannerEvent[] = [
  {
    id: "evt-1",
    time: "08:45",
    title: "Product Review Sync",
    priority: "high",
    weatherRisk: "Leave 20 min early due traffic"
  },
  {
    id: "evt-2",
    time: "11:30",
    title: "Design Critique with Team",
    priority: "medium"
  },
  {
    id: "evt-3",
    time: "17:50",
    title: "Evening Run",
    priority: "low",
    weatherRisk: "Great weather window 18:00 - 19:00"
  }
];

export const commuteData: CommuteData = {
  from: "Banjara Hills",
  to: "HITEC City",
  eta: "38 mins",
  traffic: "Moderate",
  leaveBy: "08:20"
};

export const wellnessData: WellnessData = {
  hydration: 62,
  steps: 5480,
  mood: 78,
  workoutWindow: "18:15 - 19:00",
  aqiTrend: [
    { time: "06:00", value: 68 },
    { time: "09:00", value: 74 },
    { time: "12:00", value: 89 },
    { time: "15:00", value: 92 },
    { time: "18:00", value: 80 },
    { time: "21:00", value: 72 }
  ]
};

export const tempTrend = [
  { time: "06:00", temp: 23, aqi: 68, productivity: 32 },
  { time: "09:00", temp: 25, aqi: 74, productivity: 61 },
  { time: "12:00", temp: 29, aqi: 89, productivity: 84 },
  { time: "15:00", temp: 30, aqi: 92, productivity: 76 },
  { time: "18:00", temp: 28, aqi: 80, productivity: 58 },
  { time: "21:00", temp: 25, aqi: 72, productivity: 36 }
];

export const tracks: MusicTrack[] = [
  {
    id: "trk-1",
    title: "Nee Kannu Neeli",
    artist: "Telugu Smart Mix",
    language: "Telugu",
    cover: "https://images.unsplash.com/photo-1458560871784-56d23406c091?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "trk-2",
    title: "Safar Nights",
    artist: "Hindi Commute Blend",
    language: "Hindi",
    cover: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "trk-3",
    title: "Midnight Focus",
    artist: "English Lo-Fi Mix",
    language: "English",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&auto=format&fit=crop"
  }
];
