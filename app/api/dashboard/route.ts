import { NextResponse } from "next/server";
import { getDashboardData } from "@/lib/services/mock-api";

function toIsoTime(unixSeconds: number, timezoneShift: number) {
  const utcMs = unixSeconds * 1000;
  const localMs = utcMs + timezoneShift * 1000;
  const date = new Date(localMs);
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC"
  }).format(date);
}

async function getWeather(city: string) {
  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) return null;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${key}&units=metric`;
  const response = await fetch(url, { next: { revalidate: 600 } });
  if (!response.ok) return null;
  return response.json();
}

async function getGroqBrief(context: string) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`
    },
    body: JSON.stringify({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are atmOS, a premium daily assistant. Return one concise practical daily brief, max 24 words."
        },
        {
          role: "user",
          content: context
        }
      ],
      temperature: 0.5
    })
  });

  if (!response.ok) return null;
  const payload = await response.json();
  return payload?.choices?.[0]?.message?.content?.trim() || null;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const city = url.searchParams.get("city") || process.env.NEXT_PUBLIC_DEFAULT_CITY || "Hyderabad";

  const base = await getDashboardData();
  const weatherJson = await getWeather(city);

  if (!weatherJson) {
    return NextResponse.json({
      ...base,
      sources: {
        weather: "mock",
        ai: "mock",
        maps: "mock",
        music: "mock"
      }
    });
  }

  const liveWeather = {
    location: `${weatherJson.name}, ${weatherJson.sys?.country || "IN"}`,
    temperature: Math.round(weatherJson.main?.temp ?? base.weather.temperature),
    condition: weatherJson.weather?.[0]?.main || base.weather.condition,
    summary: weatherJson.weather?.[0]?.description || base.weather.summary,
    rainChance: weatherJson.clouds?.all ? Math.min(100, Math.round(weatherJson.clouds.all * 0.8)) : base.weather.rainChance,
    feelsLike: Math.round(weatherJson.main?.feels_like ?? base.weather.feelsLike),
    sunrise: toIsoTime(weatherJson.sys?.sunrise ?? 0, weatherJson.timezone ?? 0),
    sunset: toIsoTime(weatherJson.sys?.sunset ?? 0, weatherJson.timezone ?? 0),
    humidity: weatherJson.main?.humidity ?? base.weather.humidity,
    wind: Math.round((weatherJson.wind?.speed ?? 0) * 3.6),
    aqi: base.weather.aqi
  };

  const aiContext = `City: ${liveWeather.location}. Temp: ${liveWeather.temperature}C. Condition: ${liveWeather.condition}. Rain chance ${liveWeather.rainChance}%. Traffic moderate.`;
  const groqBrief = await getGroqBrief(aiContext);

  return NextResponse.json({
    ...base,
    weather: liveWeather,
    brief: groqBrief || base.brief,
    sources: {
      weather: "openweather",
      ai: groqBrief ? "groq" : "mock",
      maps: "mock",
      music: "mock"
    }
  });
}
