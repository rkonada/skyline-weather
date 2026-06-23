'use client';

import { CurrentWeather as CurrentWeatherType, TemperatureUnit } from '@/types/weather';
import { City } from '@/types/weather';
import { WeatherIcon } from './WeatherIcon';
import {
  formatTemperature,
  formatTime,
  getWindDirection,
  capitalizeWords,
  getLocalTime,
  getLocalDate,
} from '@/utils/weather';

interface CurrentWeatherProps {
  current: CurrentWeatherType;
  city: City;
  unit: TemperatureUnit;
}

interface StatCardProps {
  emoji: string;
  label: string;
  value: string;
  sub?: string;
}

function StatCard({ emoji, label, value, sub }: StatCardProps) {
  return (
    <div className="group flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/6 backdrop-blur-xl p-4 transition-all duration-200 hover:bg-white/10 hover:border-white/15">
      <div className="flex items-center gap-1.5">
        <span className="text-sm" aria-hidden="true">{emoji}</span>
        <span className="text-white/45 text-xs font-semibold uppercase tracking-widest">
          {label}
        </span>
      </div>
      <p className="text-white text-lg font-semibold leading-none">{value}</p>
      {sub && <p className="text-white/40 text-xs">{sub}</p>}
    </div>
  );
}

export function CurrentWeather({ current, city, unit }: CurrentWeatherProps) {
  const condition = current.weather[0];
  const localTime = getLocalTime(city.timezone);
  const localDate = getLocalDate(city.timezone);

  return (
    <div className="space-y-6">
      {/* City + local time header */}
      <div>
        <p className="text-white/40 text-xs font-medium uppercase tracking-widest">
          {localDate}
        </p>
        <div className="flex items-baseline gap-3 mt-0.5">
          <h1 className="text-white/90 text-xl font-semibold">{city.name}</h1>
          <span className="text-white/40 text-sm">{city.country}</span>
          <span className="ml-auto text-white/35 text-sm tabular-nums">{localTime}</span>
        </div>
      </div>

      {/* Giant temperature + icon */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-start">
            <span
              className="font-extralight text-white leading-none tracking-tighter select-none"
              style={{ fontSize: 'clamp(4.5rem, 14vw, 8.5rem)' }}
            >
              {Math.round(current.temp)}
            </span>
            <span
              className="text-white/50 font-extralight leading-none mt-3 ml-1"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
            >
              {unit === 'metric' ? '°C' : '°F'}
            </span>
          </div>
          <p className="text-white/75 text-xl font-light -mt-1">
            {capitalizeWords(condition.description)}
          </p>
          <p className="text-white/40 text-sm mt-1.5">
            Feels like {formatTemperature(current.feels_like, unit)}
          </p>
        </div>
        <WeatherIcon
          icon={condition.icon}
          description={condition.description}
          size="xl"
          className="opacity-95 -mt-2 -mr-2 flex-shrink-0"
        />
      </div>

      {/* Stat cards grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <StatCard
          emoji="💧"
          label="Humidity"
          value={`${current.humidity}%`}
          sub="Relative humidity"
        />
        <StatCard
          emoji="💨"
          label="Wind"
          value={`${Math.round(current.wind_speed)} ${unit === 'metric' ? 'm/s' : 'mph'}`}
          sub={`Direction: ${getWindDirection(current.wind_deg)}`}
        />
        <StatCard
          emoji="🌅"
          label="Sunrise"
          value={formatTime(current.sunrise, city.timezone)}
          sub="Local time"
        />
        <StatCard
          emoji="🌇"
          label="Sunset"
          value={formatTime(current.sunset, city.timezone)}
          sub="Local time"
        />
      </div>
    </div>
  );
}
