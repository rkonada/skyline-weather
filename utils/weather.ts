import { WeatherCondition } from '@/types/weather';

export function formatTemperature(temp: number, unit: 'metric' | 'imperial'): string {
  return `${Math.round(temp)}°${unit === 'metric' ? 'C' : 'F'}`;
}

export function formatTime(unixTimestamp: number, timezone: string): string {
  return new Date(unixTimestamp * 1000).toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatHour(unixTimestamp: number, timezone: string): string {
  return new Date(unixTimestamp * 1000).toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    hour12: true,
  });
}

export function formatDay(unixTimestamp: number, timezone: string): string {
  const date = new Date(unixTimestamp * 1000);

  const label = date.toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  // Detect "today" by comparing date strings in the target timezone
  const todayLabel = new Date().toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrowLabel = tomorrowDate.toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  if (label === todayLabel) return 'Today';
  if (label === tomorrowLabel) return 'Tomorrow';

  return date.toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'short',
  });
}

export function getWeatherGradient(condition: WeatherCondition): {
  from: string;
  via: string;
  to: string;
} {
  const id = condition.id;
  const isDay = condition.icon?.endsWith('d');

  // Thunderstorm
  if (id >= 200 && id < 300) {
    return { from: '#0f0c29', via: '#302b63', to: '#24243e' };
  }
  // Drizzle
  if (id >= 300 && id < 400) {
    return { from: '#1a2a4a', via: '#2c4a7c', to: '#1a3a5c' };
  }
  // Rain
  if (id >= 500 && id < 600) {
    return { from: '#141e30', via: '#243b55', to: '#1a2a3f' };
  }
  // Snow
  if (id >= 600 && id < 700) {
    return { from: '#2c3e50', via: '#4a6080', to: '#485563' };
  }
  // Atmosphere (fog, mist, haze)
  if (id >= 700 && id < 800) {
    return { from: '#3d4b5c', via: '#555f6d', to: '#2d3748' };
  }
  // Clear sky
  if (id === 800) {
    if (isDay) {
      return { from: '#0a1628', via: '#0f2d5e', to: '#0a2040' };
    }
    return { from: '#050a14', via: '#0a1628', to: '#070d1c' };
  }
  // Few clouds
  if (id === 801) {
    if (isDay) return { from: '#0d1f3c', via: '#1a3a6b', to: '#0a2040' };
    return { from: '#0a0f1e', via: '#111827', to: '#0d1b2a' };
  }
  // Scattered/broken/overcast clouds
  if (id >= 802 && id < 900) {
    return { from: '#1a2233', via: '#2d3a4f', to: '#1a2a3f' };
  }

  return { from: '#0a0f1e', via: '#111827', to: '#0d1b2a' };
}

export function getWindDirection(deg: number): string {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
}

export function capitalizeWords(str: string): string {
  return str
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getLocalTime(timezone: string): string {
  return new Date().toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function getLocalDate(timezone: string): string {
  return new Date().toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}
