'use client';

import { ReactNode, useEffect, useState } from 'react';
import { WeatherCondition } from '@/types/weather';
import { getWeatherGradient } from '@/utils/weather';

interface WeatherBackgroundProps {
  condition?: WeatherCondition;
  children: ReactNode;
}

export function WeatherBackground({ condition, children }: WeatherBackgroundProps) {
  const [gradient, setGradient] = useState({
    from: '#0a0f1e',
    via: '#111827',
    to: '#0d1b2a',
  });

  useEffect(() => {
    if (condition) {
      setGradient(getWeatherGradient(condition));
    }
  }, [condition]);

  const bgStyle = {
    background: `linear-gradient(150deg, ${gradient.from} 0%, ${gradient.via} 55%, ${gradient.to} 100%)`,
    transition: 'background 2s ease-in-out',
  };

  return (
    <div className="relative min-h-screen" style={bgStyle}>
      {/* Subtle radial glow at top */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(99,130,255,0.15) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      {/* Grain overlay for depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
