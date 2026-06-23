'use client';

import { HourlyWeather, TemperatureUnit } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import { formatHour } from '@/utils/weather';

interface HourlyForecastProps {
  hourly: HourlyWeather[];
  timezone: string;
  unit: TemperatureUnit;
}

export function HourlyForecast({ hourly, timezone, unit }: HourlyForecastProps) {
  const hours = hourly.slice(0, 12);

  return (
    <section aria-label="Hourly forecast">
      <h2 className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">
        Next 12 Hours
      </h2>

      <div
        className="flex gap-2.5 overflow-x-auto pb-1 scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {hours.map((hour, index) => {
          const isNow = index === 0;
          return (
            <div
              key={hour.dt}
              className={`
                flex flex-col items-center gap-2 min-w-[68px] rounded-2xl px-2 py-3
                border transition-all duration-200 flex-shrink-0
                ${isNow
                  ? 'bg-white/14 border-white/20'
                  : 'bg-white/6 border-white/10 hover:bg-white/10'
                }
              `}
            >
              <span className={`text-xs font-semibold whitespace-nowrap ${isNow ? 'text-white' : 'text-white/50'}`}>
                {isNow ? 'Now' : formatHour(hour.dt, timezone)}
              </span>

              <WeatherIcon
                icon={hour.weather[0].icon}
                description={hour.weather[0].description}
                size="sm"
              />

              <span className="text-white text-sm font-semibold">
                {Math.round(hour.temp)}°
              </span>

              {hour.pop > 0.05 ? (
                <span className="text-sky-400 text-xs font-medium">
                  {Math.round(hour.pop * 100)}%
                </span>
              ) : (
                <span className="text-transparent text-xs select-none" aria-hidden="true">—</span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
