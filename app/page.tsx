'use client';

import { useEffect, useCallback } from 'react';
import { City, TemperatureUnit } from '@/types/weather';
import { CITIES, DEFAULT_CITY_ID } from '@/config/cities';
import { useWeather } from '@/hooks/useWeather';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { WeatherBackground } from '@/components/WeatherBackground';
import { CitySelector } from '@/components/CitySelector';
import { UnitToggle } from '@/components/UnitToggle';
import { CurrentWeather } from '@/components/CurrentWeather';
import { HourlyForecast } from '@/components/HourlyForecast';
import { DailyForecast } from '@/components/DailyForecast';
import { LoadingSkeleton } from '@/components/LoadingSkeleton';
import { ErrorDisplay } from '@/components/ErrorDisplay';

export default function HomePage() {
  const [cityId, setCityId, mounted] = useLocalStorage<string>('skyline:city', DEFAULT_CITY_ID);
  const [unit, setUnit, unitMounted] = useLocalStorage<TemperatureUnit>('skyline:unit', 'metric');

  const { data, isLoading, error, fetchWeather } = useWeather();

  const selectedCity = CITIES.find((c) => c.id === cityId) ?? CITIES[0];

  // Initial load and whenever city or unit changes
  useEffect(() => {
    if (!mounted || !unitMounted) return;
    fetchWeather(cityId, unit);
  }, [cityId, unit, mounted, unitMounted, fetchWeather]);

  const handleCitySelect = useCallback(
    (city: City) => {
      if (city.id === cityId && !error) return;
      setCityId(city.id);
    },
    [cityId, error, setCityId]
  );

  const handleUnitChange = useCallback(
    (newUnit: TemperatureUnit) => {
      setUnit(newUnit);
    },
    [setUnit]
  );

  const handleRetry = useCallback(() => {
    fetchWeather(cityId, unit);
  }, [cityId, unit, fetchWeather]);

  const backgroundCondition = data?.current.weather[0];

  return (
    <WeatherBackground condition={backgroundCondition}>
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-white/8 bg-black/10 backdrop-blur-2xl">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <div className="flex items-center justify-between h-14">
              {/* Logo */}
              <div className="flex items-center gap-2.5">
                <div className="w-6 h-6 rounded-lg bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="7" cy="7" r="3" fill="white" opacity="0.9" />
                    <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M3.05 3.05l1.06 1.06M9.89 9.89l1.06 1.06M10.95 3.05L9.89 4.11M4.11 9.89 3.05 10.95" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-sm tracking-tight">Skyline</span>
              </div>

              {/* Unit toggle */}
              <UnitToggle unit={unit} onChange={handleUnitChange} disabled={isLoading} />
            </div>
          </div>
        </header>

        {/* City selector */}
        <div className="border-b border-white/8 bg-black/5 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 py-3">
            <CitySelector
              selectedCityId={cityId}
              onSelect={handleCitySelect}
              disabled={isLoading}
            />
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 py-8 space-y-8">
            {/* Loading state */}
            {isLoading && !data && <LoadingSkeleton />}

            {/* Error state */}
            {error && !isLoading && (
              <ErrorDisplay message={error} onRetry={handleRetry} />
            )}

            {/* Weather content */}
            {data && (
              <div
                className={`space-y-8 transition-opacity duration-300 ${
                  isLoading ? 'opacity-50 pointer-events-none' : 'opacity-100'
                }`}
              >
                {/* Current weather */}
                <CurrentWeather
                  current={data.current}
                  city={selectedCity}
                  unit={unit}
                />

                <div className="h-px bg-white/8" />

                {/* Hourly forecast */}
                <HourlyForecast
                  hourly={data.hourly}
                  timezone={data.timezone}
                  unit={unit}
                />

                <div className="h-px bg-white/8" />

                {/* Daily forecast */}
                <DailyForecast
                  daily={data.daily}
                  timezone={data.timezone}
                  unit={unit}
                />
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-white/8 mt-auto">
          <div className="mx-auto max-w-2xl px-4 sm:px-6 py-4 flex items-center justify-between">
            <p className="text-white/25 text-xs">
              Weather data by{' '}
              <a
                href="https://openweathermap.org"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/50 transition-colors underline underline-offset-2"
              >
                OpenWeatherMap
              </a>
            </p>
            <p className="text-white/20 text-xs">
              Updates every 5 min
            </p>
          </div>
        </footer>
      </div>
    </WeatherBackground>
  );
}
