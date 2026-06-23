import {
  CurrentWeather,
  DailyWeather,
  HourlyWeather,
  WeatherCondition,
  WeatherData,
} from '@/types/weather';

const OWM_BASE = 'https://api.openweathermap.org/data/4.0/onecall';
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

const OWM_ENDPOINTS = {
  current: `${OWM_BASE}/current`,
  hourly: `${OWM_BASE}/timeline/1h`,
  daily: `${OWM_BASE}/timeline/1day`,
} as const;

interface CacheEntry {
  data: WeatherData;
  fetchedAt: number;
}

interface OwmEnvelope<T> {
  lat: number;
  lon: number;
  timezone: string;
  timezone_offset: number;
  data: T[];
}

// Module-level in-memory cache (persists across requests within the same server instance)
const weatherCache = new Map<string, CacheEntry>();

function getCacheKey(lat: number, lon: number, units: string): string {
  return `${lat.toFixed(4)},${lon.toFixed(4)},${units}`;
}

function buildOwmUrl(
  endpoint: string,
  lat: number,
  lon: number,
  units: string,
  apiKey: string
): string {
  const url = new URL(endpoint);
  url.searchParams.set('lat', lat.toString());
  url.searchParams.set('lon', lon.toString());
  url.searchParams.set('appid', apiKey);
  url.searchParams.set('units', units);
  return url.toString();
}

async function fetchOwm<T>(
  endpoint: string,
  lat: number,
  lon: number,
  units: 'metric' | 'imperial',
  apiKey: string
): Promise<OwmEnvelope<T>> {
  const response = await fetch(buildOwmUrl(endpoint, lat, lon, units, apiKey), {
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    let errorMessage = `OpenWeatherMap API error: HTTP ${response.status}`;
    let errorBodyParsed: { cod?: number | string; message?: string } | null = null;

    try {
      const errorBody = await response.json();
      errorBodyParsed = errorBody;
      if (errorBody.message) {
        errorMessage += ` — ${errorBody.message}`;
      }
    } catch {
      // ignore JSON parse failure for error body
    }

    // #region agent log
    fetch('http://127.0.0.1:7679/ingest/8c23c92f-c7a9-4322-9123-fa6d2f40ca90',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'c18304'},body:JSON.stringify({sessionId:'c18304',location:'weather.ts:error-response',message:'OWM error response',data:{status:response.status,endpoint,errorBody:errorBodyParsed,errorMessage},timestamp:Date.now(),hypothesisId:'A,B',runId:'post-fix'})}).catch(()=>{});
    // #endregion

    if (response.status === 401) {
      throw new Error(
        'Invalid API key. Check your OPENWEATHER_API_KEY and ensure you have subscribed to the One Call API 4.0.'
      );
    }
    if (response.status === 429) {
      throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    }

    throw new Error(errorMessage);
  }

  return response.json();
}

const FALLBACK_WEATHER: WeatherCondition = {
  id: 800,
  main: 'Clear',
  description: 'Unknown',
  icon: '01d',
};

function normalizeWeather(weather: WeatherCondition[] | null | undefined): WeatherCondition[] {
  if (Array.isArray(weather) && weather.length > 0) {
    return weather;
  }
  return [FALLBACK_WEATHER];
}

function mapCurrentEntry(entry: CurrentWeather): CurrentWeather {
  return { ...entry, weather: normalizeWeather(entry.weather) };
}

function mapHourlyEntry(entry: HourlyWeather): HourlyWeather {
  return { ...entry, weather: normalizeWeather(entry.weather) };
}

function mapDailyEntry(entry: DailyWeather): DailyWeather {
  const weather = normalizeWeather(entry.weather);
  return {
    ...entry,
    weather,
    summary: entry.summary ?? weather[0]?.description ?? '',
  };
}

export async function fetchWeatherData(
  lat: number,
  lon: number,
  units: 'metric' | 'imperial' = 'metric'
): Promise<WeatherData> {
  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    throw new Error(
      'OPENWEATHER_API_KEY environment variable is not set. ' +
        'Add it to your .env.local file or Vercel dashboard.'
    );
  }

  const cacheKey = getCacheKey(lat, lon, units);
  const cached = weatherCache.get(cacheKey);

  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.data;
  }

  // #region agent log
  fetch('http://127.0.0.1:7679/ingest/8c23c92f-c7a9-4322-9123-fa6d2f40ca90',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'c18304'},body:JSON.stringify({sessionId:'c18304',location:'weather.ts:pre-fetch',message:'OWM 4.0 request params',data:{endpoints:OWM_ENDPOINTS,lat,lon,units,apiKeyPresent:!!apiKey,apiKeyLength:apiKey?.length??0},timestamp:Date.now(),hypothesisId:'A',runId:'post-fix'})}).catch(()=>{});
  // #endregion

  const [currentRes, hourlyRes, dailyRes] = await Promise.all([
    fetchOwm<CurrentWeather>(OWM_ENDPOINTS.current, lat, lon, units, apiKey),
    fetchOwm<HourlyWeather>(OWM_ENDPOINTS.hourly, lat, lon, units, apiKey),
    fetchOwm<DailyWeather>(OWM_ENDPOINTS.daily, lat, lon, units, apiKey),
  ]);

  const current = currentRes.data[0];
  if (!current) {
    throw new Error('OpenWeatherMap API returned no current weather data for this location.');
  }

  const data: WeatherData = {
    lat: currentRes.lat,
    lon: currentRes.lon,
    timezone: currentRes.timezone,
    timezone_offset: currentRes.timezone_offset,
    current: mapCurrentEntry(current),
    hourly: hourlyRes.data.map(mapHourlyEntry),
    daily: dailyRes.data.map(mapDailyEntry),
  };

  // #region agent log
  fetch('http://127.0.0.1:7679/ingest/8c23c92f-c7a9-4322-9123-fa6d2f40ca90',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'c18304'},body:JSON.stringify({sessionId:'c18304',location:'weather.ts:success',message:'OWM 4.0 fetch succeeded',data:{hasCurrent:!!data.current,hourlyCount:data.hourly.length,dailyCount:data.daily.length,timezone:data.timezone},timestamp:Date.now(),hypothesisId:'A',runId:'post-fix'})}).catch(()=>{});
  // #endregion

  weatherCache.set(cacheKey, { data, fetchedAt: Date.now() });

  return data;
}
