import type { ForecastResponse } from '@/types/weather'
import { formatHour, formatPercent, formatTemp } from '@/utils/format'
import { conditionKey, nextHours } from '@/utils/weather'

import { useTranslations } from 'next-intl'
import WeatherIcon from './WeatherIcon'

interface HourlyForecastProps {
  forecast: ForecastResponse
}

const HourlyForecast = ({ forecast }: HourlyForecastProps) => {
  const t = useTranslations('weather')
  const conditions = useTranslations('conditions')
  const hours = nextHours(forecast, 24)

  return (
    <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        {t('hourly')}
      </h2>
      <div className="mt-4 overflow-x-auto pb-2 [contain:inline-size]">
        <div className="flex w-max gap-2">
          {hours.map((hour) => (
            <article
              key={hour.time}
              className="flex w-[4.75rem] shrink-0 flex-col items-center gap-1 rounded-2xl bg-slate-50 px-2 py-3 text-center dark:bg-slate-800"
            >
              <p className="text-xs text-slate-500">{formatHour(hour.time)}</p>
              <WeatherIcon
                code={hour.weatherCode}
                isDay={hour.isDay}
                size={26}
              />
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {formatTemp(hour.temperature)}
              </p>
              <p className="text-xs text-sky-700 dark:text-sky-300">
                {formatPercent(hour.precipitationProbability)}
              </p>
              <p className="sr-only">
                {conditions(conditionKey(hour.weatherCode))}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HourlyForecast
