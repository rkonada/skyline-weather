interface WeatherIconProps {
  icon: string;
  description?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_PX: Record<string, number> = {
  xs: 24,
  sm: 36,
  md: 50,
  lg: 80,
  xl: 128,
};

export function WeatherIcon({
  icon,
  description = 'Weather condition icon',
  size = 'md',
  className = '',
}: WeatherIconProps) {
  const px = SIZE_PX[size];
  // Use @2x for crisp rendering on all screens
  const src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={description}
      width={px}
      height={px}
      className={`select-none ${className}`}
      style={{ imageRendering: 'auto', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.4))' }}
    />
  );
}
