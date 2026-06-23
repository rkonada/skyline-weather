import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Skyline — Live Weather';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(150deg, #0a1628 0%, #0f2d5e 55%, #0a2040 100%)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          position: 'relative',
        }}
      >
        {/* Radial glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 50% at 50% 20%, rgba(99,130,255,0.2) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 24,
            position: 'relative',
          }}
        >
          {/* Icon */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 36,
            }}
          >
            ☀️
          </div>

          {/* App name */}
          <div
            style={{
              fontSize: 72,
              fontWeight: 200,
              color: 'white',
              letterSpacing: '-3px',
              lineHeight: 1,
            }}
          >
            Skyline
          </div>

          {/* Tagline */}
          <div
            style={{
              fontSize: 28,
              color: 'rgba(255,255,255,0.5)',
              fontWeight: 300,
              letterSpacing: '-0.5px',
            }}
          >
            Live weather for the world&apos;s great cities
          </div>

          {/* Cities */}
          <div
            style={{
              display: 'flex',
              gap: 12,
              marginTop: 16,
            }}
          >
            {['Tokyo', 'New York', 'London', 'Delhi'].map((city) => (
              <div
                key={city}
                style={{
                  padding: '8px 18px',
                  borderRadius: 100,
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: 18,
                  fontWeight: 500,
                }}
              >
                {city}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
