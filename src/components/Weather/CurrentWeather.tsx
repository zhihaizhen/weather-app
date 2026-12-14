import type { ForecastResponse, GeocodingPlace } from '@/types/weather'
import {
  formatMm,
  formatObserved,
  formatPercent,
  formatPlaceSubtitle,
  formatPressure,
  formatTemp,
  formatWind,
} from '@/utils/format'
import { conditionKey, weatherTone, windDirection } from '@/utils/weather'

import { useLocale, useTranslations } from 'next-intl'
import WeatherIcon from './WeatherIcon'

const toneClass = {
  clear: 'bg-gradient-to-br from-sky-400 via-sky-500 to-blue-700 text-white',
  night:
    'bg-gradient-to-br from-slate-800 via-indigo-950 to-slate-950 text-white',
  cloud:
    'bg-gradient-to-br from-slate-400 via-slate-500 to-slate-700 text-white',
  rain: 'bg-gradient-to-br from-slate-600 via-blue-800 to-slate-900 text-white',
  snow: 'bg-gradient-to-br from-sky-100 via-slate-100 to-slate-300 text-slate-900',
  storm:
    'bg-gradient-to-br from-slate-800 via-indigo-900 to-slate-950 text-white',
} as const

interface CurrentWeatherProps {
  place: GeocodingPlace
  forecast: ForecastResponse
}

const CurrentWeather = ({ place, forecast }: CurrentWeatherProps) => {
  const t = useTranslations('weather')
  const conditions = useTranslations('conditions')
  const locale = useLocale()
  const current = forecast.current
  const isDay = current.is_day === 1
  const tone = weatherTone(current.weather_code, isDay)
  const subtitle = formatPlaceSubtitle(place)
  const muted = tone === 'snow' ? 'text-slate-700' : 'text-white/80'
  const tile =
    tone === 'snow' ? 'bg-white/70 text-slate-900' : 'bg-white/15 text-white'

  const stats = [
    { label: t('feelsLike'), value: formatTemp(current.apparent_temperature) },
    {
      label: t('humidity'),
      value: formatPercent(current.relative_humidity_2m),
    },
    {
      label: t('wind'),
      value: `${formatWind(current.wind_speed_10m)} ${windDirection(current.wind_direction_10m)}`,
    },
    { label: t('precipitation'), value: formatMm(current.precipitation) },
    { label: t('pressure'), value: formatPressure(current.pressure_msl) },
    { label: t('cloud'), value: formatPercent(current.cloud_cover) },
  ]

  return (
    <section
      className={`overflow-hidden rounded-3xl p-5 shadow-card md:p-8 ${toneClass[tone]}`}
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={`text-sm font-medium ${muted}`}>{t('current')}</p>
          <div className="mt-3 flex items-center gap-4">
            <WeatherIcon code={current.weather_code} isDay={isDay} size={64} />
            <div>
              <p className="text-6xl font-semibold tracking-tight md:text-7xl">
                {formatTemp(current.temperature_2m)}
              </p>
              <p className="mt-1 text-lg">
                {conditions(conditionKey(current.weather_code))}
              </p>
            </div>
          </div>
          {subtitle ? (
            <p className={`mt-4 text-sm ${muted}`}>{subtitle}</p>
          ) : null}
          <p className={`mt-1 text-sm ${muted}`}>
            {t('updated', { time: formatObserved(current.time, locale) })}
          </p>
        </div>
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className={`rounded-2xl px-4 py-3 ${tile}`}>
            <dt className="text-xs uppercase tracking-wide opacity-80">
              {stat.label}
            </dt>
            <dd className="mt-1 text-lg font-semibold">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default CurrentWeather
