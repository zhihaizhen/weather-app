import type { GeocodingPlace } from '@/types/weather'

export const forecastQueryKey = (
  place: Pick<GeocodingPlace, 'latitude' | 'longitude' | 'timezone'>,
) => ['forecast', place.latitude, place.longitude, place.timezone] as const
