import { FORECAST_API } from '@/constants/api'
import { http } from '@/services/http'
import type { ForecastResponse } from '@/types/weather'

const CURRENT = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'cloud_cover',
  'pressure_msl',
  'wind_speed_10m',
  'wind_direction_10m',
].join(',')

const HOURLY = [
  'temperature_2m',
  'precipitation_probability',
  'weather_code',
  'wind_speed_10m',
].join(',')

const DAILY = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_sum',
  'precipitation_probability_max',
  'sunrise',
  'sunset',
  'wind_speed_10m_max',
].join(',')

export const getForecast = async (
  latitude: number,
  longitude: number,
  timezone: string,
) => {
  const { data } = await http.get<ForecastResponse>(FORECAST_API, {
    params: {
      latitude,
      longitude,
      timezone,
      current: CURRENT,
      hourly: HOURLY,
      daily: DAILY,
      forecast_days: 7,
      wind_speed_unit: 'kmh',
      precipitation_unit: 'mm',
    },
  })

  return data
}
