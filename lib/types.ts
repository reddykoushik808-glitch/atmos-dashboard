export type NavItem = {
  label: string;
  href: string;
  icon: string;
};

export type WeatherSnapshot = {
  location: string;
  temperature: number;
  condition: string;
  summary: string;
  rainChance: number;
  feelsLike: number;
  sunrise: string;
  sunset: string;
  humidity: number;
  wind: number;
  aqi: number;
};

export type PlannerEvent = {
  id: string;
  time: string;
  title: string;
  priority: "low" | "medium" | "high";
  weatherRisk?: string;
};

export type CommuteData = {
  from: string;
  to: string;
  eta: string;
  traffic: "Low" | "Moderate" | "High";
  leaveBy: string;
};

export type WellnessData = {
  hydration: number;
  steps: number;
  mood: number;
  workoutWindow: string;
  aqiTrend: { time: string; value: number }[];
};

export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  language: "Telugu" | "Hindi" | "English";
  cover: string;
};
