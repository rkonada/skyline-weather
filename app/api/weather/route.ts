import { NextRequest, NextResponse } from 'next/server';
import { fetchWeatherData } from '@/lib/api/weather';
import { CITIES } from '@/config/cities';
import { TemperatureUnit } from '@/types/weather';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const cityId = searchParams.get('city');
  const units = (searchParams.get('units') as TemperatureUnit) || 'metric';

  if (!cityId) {
    return NextResponse.json(
      { data: null, error: 'Missing required parameter: city', cityId: '' },
      { status: 400 }
    );
  }

  if (!['metric', 'imperial'].includes(units)) {
    return NextResponse.json(
      { data: null, error: 'Invalid units parameter. Use "metric" or "imperial".', cityId },
      { status: 400 }
    );
  }

  const city = CITIES.find((c) => c.id === cityId);

  if (!city) {
    return NextResponse.json(
      { data: null, error: `City "${cityId}" is not supported.`, cityId },
      { status: 404 }
    );
  }

  try {
    const data = await fetchWeatherData(city.lat, city.lon, units);

    return NextResponse.json(
      { data, error: null, cityId },
      {
        status: 200,
        headers: {
          'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=60',
        },
      }
    );
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'An unexpected error occurred while fetching weather data.';

    console.error(`[Weather API] Failed for city=${cityId} units=${units}:`, message);

    return NextResponse.json(
      { data: null, error: message, cityId },
      { status: 500 }
    );
  }
}
