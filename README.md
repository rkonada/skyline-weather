<<<<<<< HEAD
# Skyline — Live Weather

A beautiful, production-ready weather app built with Next.js 14, TypeScript, and Tailwind CSS. Features live weather for Tokyo, New York, London, and Delhi using the OpenWeatherMap One Call API 3.0.

---

## ✨ Features

- **Live weather data** — current conditions, 12-hour hourly, 7-day forecast
- **4 cities** — Tokyo, New York City, London, Delhi
- **°C / °F toggle** — persisted across refreshes via localStorage
- **Dynamic backgrounds** — gradient shifts with weather conditions
- **5-minute server-side cache** — fast and API-friendly
- **Loading skeletons** — smooth perceived performance
- **Error handling** — clear, actionable error states
- **SEO + Open Graph** — shareable with rich social previews
- **Fully responsive** — works great on mobile

---

## 🚀 Quick Start

### 1. Clone / download and install

```bash
# If using git
git clone <your-repo-url> skyline-weather
cd skyline-weather

# Install dependencies
npm install
```

### 2. Get your OpenWeatherMap API key

1. Create a free account at [openweathermap.org](https://openweathermap.org)
2. Go to [API Keys](https://home.openweathermap.org/api_keys)
3. Copy your key
4. Subscribe to **One Call API 3.0** (free tier: 1,000 calls/day):
   [openweathermap.org/api/one-call-3](https://openweathermap.org/api/one-call-3)

> ⚠️ New API keys can take up to 2 hours to activate.

### 3. Set environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and fill in:

```env
OPENWEATHER_API_KEY=your_actual_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run locally

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) ✅

---

## 🏗️ Project Structure

```
skyline-weather/
├── app/
│   ├── api/
│   │   └── weather/
│   │       └── route.ts          # Server-side weather API proxy
│   ├── globals.css                # Tailwind + global styles
│   ├── layout.tsx                 # Root layout, metadata, OG tags
│   ├── opengraph-image.tsx        # Auto-generated OG image
│   └── page.tsx                   # Main page (client interactive)
├── components/
│   ├── CitySelector.tsx           # City tab bar
│   ├── CurrentWeather.tsx         # Temperature + stat cards
│   ├── DailyForecast.tsx          # 7-day list with range bars
│   ├── ErrorDisplay.tsx           # Error states with retry
│   ├── HourlyForecast.tsx         # 12-hour horizontal scroll
│   ├── LoadingSkeleton.tsx        # Animated loading placeholders
│   ├── UnitToggle.tsx             # °C / °F switcher
│   ├── WeatherBackground.tsx      # Dynamic gradient background
│   └── WeatherIcon.tsx            # OWM icon wrapper
├── config/
│   └── cities.ts                  # City data (lat/lon/timezone)
├── hooks/
│   ├── useLocalStorage.ts         # SSR-safe localStorage hook
│   └── useWeather.ts              # Fetch + loading + error state
├── lib/
│   └── api/
│       └── weather.ts             # Server-side OWM fetcher + cache
├── types/
│   └── weather.ts                 # All TypeScript interfaces
├── utils/
│   └── weather.ts                 # Formatting helpers
├── public/
│   └── favicon.svg
├── .env.local.example
├── vercel.json
└── README.md
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI if you haven't
npm install -g vercel

# Deploy (follow the prompts)
vercel

# For production deployment
vercel --prod
```

When prompted, set these environment variables in the Vercel dashboard:

| Variable | Value |
|---|---|
| `OPENWEATHER_API_KEY` | Your OWM API key |
| `NEXT_PUBLIC_APP_URL` | Your Vercel URL (e.g. `https://skyline-weather.vercel.app`) |

### Option B — Vercel Dashboard (one-click)

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Add environment variables:
   - `OPENWEATHER_API_KEY` → your key
   - `NEXT_PUBLIC_APP_URL` → your Vercel domain
5. Click **Deploy**

---

## 🔨 Build Commands

```bash
# Development server (hot reload)
npm run dev

# Type check only
npm run type-check

# Lint
npm run lint

# Production build (verify before deploying)
npm run build

# Start production server locally
npm start
```

---

## ⚙️ Configuration

### Adding or changing cities

Edit `config/cities.ts`:

```typescript
export const CITIES: City[] = [
  {
    id: 'paris',           // URL-safe, unique
    name: 'Paris',
    country: 'France',
    lat: 48.8566,
    lon: 2.3522,
    timezone: 'Europe/Paris',
  },
  // ... add more
];
```

### Changing cache duration

Edit `lib/api/weather.ts`:

```typescript
const CACHE_TTL_MS = 5 * 60 * 1000; // change from 5 minutes
```

And `app/api/weather/route.ts`:

```typescript
'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
// Change 300 to your desired seconds
```

---

## ✅ Pre-Deploy Checklist

- [ ] `OPENWEATHER_API_KEY` is set and valid
- [ ] API key is subscribed to One Call API 3.0
- [ ] `npm run build` completes without errors
- [ ] `npm run type-check` passes
- [ ] Weather loads for all 4 cities locally
- [ ] °C / °F toggle works and persists on refresh
- [ ] Mobile layout looks correct
- [ ] `NEXT_PUBLIC_APP_URL` is set to your production URL in Vercel
- [ ] OG image appears when sharing the link (check with [opengraph.xyz](https://www.opengraph.xyz))

---

## 📡 API Reference

The app proxies all weather requests through `/api/weather` to keep your API key server-side:

```
GET /api/weather?city=tokyo&units=metric
GET /api/weather?city=london&units=imperial
```

Valid city IDs: `tokyo`, `new-york`, `london`, `delhi`
Valid units: `metric` (°C), `imperial` (°F)

---

## 🛠️ Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Weather API | OpenWeatherMap One Call 3.0 |
| Deployment | Vercel |
| Caching | In-memory (server) + Next.js fetch cache |

---

## 📝 License

MIT — use freely.
=======
# skyline-weather
>>>>>>> 6ef0b7ef56121cde9efe33ebfa9a63981518d543
