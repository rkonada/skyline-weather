import type { Metadata, Viewport } from 'next';
import './globals.css';

const APP_NAME = 'Skyline';
const APP_DESCRIPTION =
  'Live weather for the world\'s great cities — Tokyo, New York, London, Delhi. Beautiful, fast, and always accurate.';
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://skyline-weather.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: `${APP_NAME} — Live Weather`,
    template: `%s · ${APP_NAME}`,
  },
  description: APP_DESCRIPTION,
  keywords: ['weather', 'forecast', 'Tokyo', 'New York', 'London', 'Delhi', 'live weather', 'weather app'],
  authors: [{ name: 'Skyline' }],
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: APP_URL,
    siteName: APP_NAME,
    title: `${APP_NAME} — Live Weather`,
    description: APP_DESCRIPTION,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Skyline — Live Weather App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${APP_NAME} — Live Weather`,
    description: APP_DESCRIPTION,
    images: ['/og.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0f1e',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
