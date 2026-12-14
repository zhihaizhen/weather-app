export interface GeocodingPlace {
  id: number
  name: string
  latitude: number
  longitude: number
  elevation?: number
  country?: string
  country_code?: string
  admin1?: string
  admin2?: string
  timezone: string
  population?: number
}

export interface ForecastCurrent {
  time: string
  temperature_2m: number
  relative_humidity_2m: number
  apparent_temperature: number
  is_day: number
  precipitation: number
  weather_code: number
  cloud_cover: number
  pressure_msl: number
  wind_speed_10m: number
  wind_direction_10m: number
}

export interface ForecastResponse {
  latitude: number
  longitude: number
  timezone: string
  current: ForecastCurrent
  hourly: {
    time: string[]
    temperature_2m: number[]
    precipitation_probability: number[]
    weather_code: number[]
    wind_speed_10m: number[]
  }
  daily: {
    time: string[]
    weather_code: number[]
    temperature_2m_max: number[]
    temperature_2m_min: number[]
    precipitation_sum: number[]
    precipitation_probability_max: number[]
    sunrise: string[]
    sunset: string[]
    wind_speed_10m_max: number[]
  }
}

export interface HourPoint {
  time: string
  temperature: number
  precipitationProbability: number
  weatherCode: number
  windSpeed: number
  isDay: boolean
}

export interface DayPoint {
  date: string
  weatherCode: number
  temperatureMax: number
  temperatureMin: number
  precipitationSum: number
  precipitationProbability: number
  windSpeedMax: number
}
