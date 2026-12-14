import type { DayPoint, ForecastResponse, HourPoint } from '@/types/weather'

const CONDITION_KEYS = {
  clear: 'clear',
  mainlyClear: 'mainlyClear',
  partlyCloudy: 'partlyCloudy',
  overcast: 'overcast',
  fog: 'fog',
  drizzle: 'drizzle',
  freezingDrizzle: 'freezingDrizzle',
  rain: 'rain',
  freezingRain: 'freezingRain',
  snow: 'snow',
  snowGrains: 'snowGrains',
  rainShowers: 'rainShowers',
  snowShowers: 'snowShowers',
  thunderstorm: 'thunderstorm',
  thunderstormHail: 'thunderstormHail',
} as const

export type ConditionKey = (typeof CONDITION_KEYS)[keyof typeof CONDITION_KEYS]

export type WeatherTone =
  | 'clear'
  | 'night'
  | 'cloud'
  | 'rain'
  | 'snow'
  | 'storm'

export const conditionKey = (code: number): ConditionKey => {
  if (code === 0) return 'clear'
  if (code === 1) return 'mainlyClear'
  if (code === 2) return 'partlyCloudy'
  if (code === 3) return 'overcast'
  if (code === 45 || code === 48) return 'fog'
  if (code === 51 || code === 53 || code === 55) return 'drizzle'
  if (code === 56 || code === 57) return 'freezingDrizzle'
  if (code === 61 || code === 63 || code === 65) return 'rain'
  if (code === 66 || code === 67) return 'freezingRain'
  if (code === 71 || code === 73 || code === 75) return 'snow'
  if (code === 77) return 'snowGrains'
  if (code === 80 || code === 81 || code === 82) return 'rainShowers'
  if (code === 85 || code === 86) return 'snowShowers'
  if (code === 95) return 'thunderstorm'
  if (code === 96 || code === 99) return 'thunderstormHail'
  return 'clear'
}

export const weatherTone = (code: number, isDay: boolean): WeatherTone => {
  const key = conditionKey(code)
  if (
    !isDay &&
    (key === 'clear' || key === 'mainlyClear' || key === 'partlyCloudy')
  ) {
    return 'night'
  }
  if (key === 'clear' || key === 'mainlyClear') return 'clear'
  if (key === 'partlyCloudy' || key === 'overcast' || key === 'fog')
    return 'cloud'
  if (key === 'snow' || key === 'snowGrains' || key === 'snowShowers')
    return 'snow'
  if (key === 'thunderstorm' || key === 'thunderstormHail') return 'storm'
  return 'rain'
}

const DIRECTIONS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const

export const windDirection = (degrees: number) => {
  const index = Math.round(degrees / 45) % 8
  return DIRECTIONS[(index + 8) % 8]
}

const hourValue = (time: string) => time.slice(0, 13)

export const isLocalDaytime = (time: string, forecast: ForecastResponse) => {
  const date = time.slice(0, 10)
  const index = forecast.daily.time.indexOf(date)
  if (index < 0) return true
  const sunrise = forecast.daily.sunrise[index]
  const sunset = forecast.daily.sunset[index]
  if (!sunrise || !sunset) return true
  return time >= sunrise && time < sunset
}

export const nextHours = (
  forecast: ForecastResponse,
  count = 24,
): HourPoint[] => {
  const currentHour = hourValue(forecast.current.time)
  const start = forecast.hourly.time.findIndex(
    (time) => hourValue(time) >= currentHour,
  )
  const index = start < 0 ? 0 : start
  const points: HourPoint[] = []

  for (let offset = 0; offset < count; offset += 1) {
    const cursor = index + offset
    const time = forecast.hourly.time[cursor]
    if (!time) break
    points.push({
      time,
      temperature: forecast.hourly.temperature_2m[cursor],
      precipitationProbability:
        forecast.hourly.precipitation_probability[cursor],
      weatherCode: forecast.hourly.weather_code[cursor],
      windSpeed: forecast.hourly.wind_speed_10m[cursor],
      isDay: isLocalDaytime(time, forecast),
    })
  }

  return points
}

export const nextDays = (forecast: ForecastResponse): DayPoint[] =>
  forecast.daily.time.map((date, index) => ({
    date,
    weatherCode: forecast.daily.weather_code[index],
    temperatureMax: forecast.daily.temperature_2m_max[index],
    temperatureMin: forecast.daily.temperature_2m_min[index],
    precipitationSum: forecast.daily.precipitation_sum[index],
    precipitationProbability:
      forecast.daily.precipitation_probability_max[index],
    windSpeedMax: forecast.daily.wind_speed_10m_max[index],
  }))
