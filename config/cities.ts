import { City } from '@/types/weather';

export const CITIES: City[] = [
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    lat: 35.6762,
    lon: 139.6503,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'new-york',
    name: 'New York',
    country: 'USA',
    lat: 40.7128,
    lon: -74.006,
    timezone: 'America/New_York',
  },
  {
    id: 'london',
    name: 'London',
    country: 'UK',
    lat: 51.5074,
    lon: -0.1278,
    timezone: 'Europe/London',
  },
  {
    id: 'delhi',
    name: 'Delhi',
    country: 'India',
    lat: 28.6139,
    lon: 77.209,
    timezone: 'Asia/Kolkata',
  },
];

export const DEFAULT_CITY_ID = 'tokyo';
