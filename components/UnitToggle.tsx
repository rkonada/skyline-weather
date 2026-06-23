'use client';

import { TemperatureUnit } from '@/types/weather';

interface UnitToggleProps {
  unit: TemperatureUnit;
  onChange: (unit: TemperatureUnit) => void;
  disabled?: boolean;
}

export function UnitToggle({ unit, onChange, disabled = false }: UnitToggleProps) {
  return (
    <div
      className="flex items-center p-1 rounded-full border border-white/15 bg-white/8 backdrop-blur-xl"
      role="group"
      aria-label="Temperature unit"
    >
      {(['metric', 'imperial'] as TemperatureUnit[]).map((u) => {
        const isActive = unit === u;
        return (
          <button
            key={u}
            onClick={() => !disabled && onChange(u)}
            disabled={disabled}
            aria-pressed={isActive}
            className={`
              px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200
              focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50
              disabled:opacity-40 disabled:cursor-not-allowed
              ${isActive
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-white/60 hover:text-white/90'
              }
            `}
          >
            {u === 'metric' ? '°C' : '°F'}
          </button>
        );
      })}
    </div>
  );
}
