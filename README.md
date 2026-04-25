# atmOS

atmOS is a premium, futuristic smart daily dashboard built with Next.js, TypeScript, Tailwind, Framer Motion, Zustand, and Recharts.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Recharts
- Lucide Icons
- Radix UI primitives (shadcn-style components)

## Features

- Glassmorphism UI with animated ambient backgrounds
- Sidebar navigation and top smart header
- AI daily brief section
- Weather intelligence cards
- Planner timeline cards
- Commute/traffic card (maps-style module)
- Wellness panel (AQI/hydration/steps/mood)
- Music recommendations module
- Analytics charts (temp, AQI, productivity)
- Quick actions
- Loading skeletons and responsive layout

## Pages

- `/` Dashboard
- `/planner`
- `/travel`
- `/wellness`
- `/music`
- `/settings`

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create env file:

```bash
cp .env.example .env.local
```

(Windows PowerShell)

```powershell
Copy-Item .env.example .env.local
```

3. Add your keys in `.env.local`:

- `GROQ_API_KEY`
- `OPENWEATHER_API_KEY`
- Spotify values are optional for now (app can run without them)

4. Start development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm run start
```

## API Notes

- Current dashboard data uses modular mock services for stable UI development.
- You can progressively replace modules with real APIs:
  - Weather: OpenWeather
  - AI Assistant: Groq
  - Music: Spotify (optional now)

## Environment Variables

See `.env.example` for required keys.

## Folder Structure

```text
app/
  (dashboard)/
  api/
components/
  dashboard/
  layout/
  ui/
lib/
  data/
  hooks/
  services/
  store/
```

## GitHub Push

```bash
git init
git add .
git commit -m "feat: initial atmOS dashboard"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## License

MIT (or your preferred license)
