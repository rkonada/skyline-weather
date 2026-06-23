'use client';

import { DailyWeather, TemperatureUnit } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { formatDay } from '@/utils/weather';

interface DailyForecastProps {
  daily: DailyWeather[];
  timezone: string;
  unit: TemperatureUnit;
}

export function DailyForecast({ daily, timezone, unit }: DailyForecastProps) {
  const days = daily.slice(0, 7);

  // Compute the global min/max across all days for proportional range bars
  const allLows = days.map((d) => d.temp.min);
  const allHighs = days.map((d) => d.temp.max);
  const globalMin = Math.min(...allLows);
  const globalMax = Math.max(...allHighs);
  const span = globalMax - globalMin || 1;

  return (
    <section aria-label="7-day forecast">
      <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
        7-Day Forecast
      </h2>

      <div className="space-y-2">
        {days.map((day, index) => {
          const isToday = index === 0;
          const barLeftPct = ((day.temp.min - globalMin) / span) * 100;
          const barWidthPct = ((day.temp.max - day.temp.min) / span) * 100;

          return (
            <div
              key={day.dt}
              className={`
                flex items-center gap-3 sm:gap-4 rounded-2xl px-4 py-3 border
                transition-all duration-200
                ${isToday ? 'bg-white/12 border-white/18' : 'bg-white/6 border-white/10 hover:bg-white/10'}
              `}
            >
              {/* Day label */}
              <span className={`text-sm font-medium w-[72px] flex-shrink-0 ${isToday ? 'text-white' : 'text-white/65'}`}>
                {formatDay(day.dt, timezone)}
              </span>

              {/* Icon */}
              <WeatherIcon
                icon={day.weather[0].icon}
                description={day.weather[0].description}
                size="sm"
                className="flex-shrink-0"
              />

              {/* Precipitation probability */}
              <span
                className={`text-xs font-medium w-8 flex-shrink-0 text-right ${
                  day.pop > 0.05 ? 'text-sky-400' : 'text-transparent select-none'
                }`}
                aria-label={day.pop > 0.05 ? `${Math.round(day.pop * 100)}% chance of rain` : undefined}
              >
                {day.pop > 0.05 ? `${Math.round(day.pop * 100)}%` : '—'}
              </span>

              {/* Temperature range */}
              <div className="flex-1 flex items-center gap-2.5 min-w-0">
                <span className="text-white/40 text-sm tabular-nums w-8 text-right flex-shrink-0">
                  {Math.round(day.temp.min)}°
                </span>

                {/* Range bar */}
                <div className="flex-1 h-1.5 rounded-full bg-white/12 relative overflow-hidden">
                  <div
                    className="absolute inset-y-0 rounded-full"
                    style={{
                      left: `${barLeftPct}%`,
                      width: `${barWidthPct}%`,
                      background: 'linear-gradient(to right, #38bdf8, #fb923c)',
                    }}
                  />
                </div>

                <span className="text-white text-sm tabular-nums font-semibold w-8 flex-shrink-0">
                  {Math.round(day.temp.max)}°
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
