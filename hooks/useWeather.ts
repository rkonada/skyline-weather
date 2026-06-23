'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { WeatherData, TemperatureUnit } from '@/types/weather';

interface WeatherState {
  data: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  lastFetchedCity: string | null;
  lastFetchedUnit: TemperatureUnit | null;
}

const initialState: WeatherState = {
  data: null,
  isLoading: false,
  error: null,
  lastFetchedCity: null,
  lastFetchedUnit: null,
};

export function useWeather() {
  const [state, setState] = useState<WeatherState>(initialState);
  const abortRef = useRef<AbortController | null>(null);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const fetchWeather = useCallback(async (cityId: string, units: TemperatureUnit) => {
    // Cancel any previous in-flight request
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setState((prev) => ({
      ...prev,
      isLoading: true,
      error: null,
    }));

    try {
      const res = await fetch(
        `/api/weather?city=${encodeURIComponent(cityId)}&units=${units}`,
        { signal: controller.signal }
      );

      const json = await res.json();

      if (controller.signal.aborted) return;

      if (!res.ok || json.error) {
        throw new Error(json.error || `Request failed with status ${res.status}`);
      }

      setState({
        data: json.data,
        isLoading: false,
        error: null,
        lastFetchedCity: cityId,
        lastFetchedUnit: units,
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;

      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Failed to load weather data.',
        lastFetchedCity: cityId,
        lastFetchedUnit: units,
      }));
    }
  }, []);

  return {
    data: state.data,
    isLoading: state.isLoading,
    error: state.error,
    fetchWeather,
  };
}
