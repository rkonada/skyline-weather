'use client';

import { City } from '@/types/weather';
import { CITIES } from '@/config/cities';

interface CitySelectorProps {
  selectedCityId: string;
  onSelect: (city: City) => void;
  disabled?: boolean;
}

export function CitySelector({ selectedCityId, onSelect, disabled = false }: CitySelectorProps) {
  return (
    <nav
      className="flex items-center gap-2 flex-wrap"
      aria-label="City selection"
    >
      {CITIES.map((city) => {
        const isSelected = city.id === selectedCityId;
        return (
          <button
            key={city.id}
            onClick={() => !disabled && onSelect(city)}
            disabled={disabled}
            aria-current={isSelected ? 'true' : undefined}
            className={`
              relative px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-200 border
              focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50
              disabled:cursor-not-allowed
              ${isSelected
                ? 'bg-white text-gray-900 border-white shadow-lg shadow-black/20'
                : 'bg-white/8 text-white/65 border-white/12 hover:bg-white/15 hover:text-white hover:border-white/20 backdrop-blur-xl'
              }
            `}
          >
            <span>{city.name}</span>
            {isSelected && (
              <span className="ml-1.5 text-gray-500 text-xs font-normal">
                {city.country}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
