import type { ForecastResponse } from '@/types/weather'
import { formatDay, formatMm, formatPercent, formatTemp } from '@/utils/format'
import { conditionKey, nextDays } from '@/utils/weather'

import { useLocale, useTranslations } from 'next-intl'
import WeatherIcon from './WeatherIcon'

interface DailyForecastProps {
  forecast: ForecastResponse
}

const DailyForecast = ({ forecast }: DailyForecastProps) => {
  const t = useTranslations('weather')
  const conditions = useTranslations('conditions')
  const locale = useLocale()
  const days = nextDays(forecast)
  const today = forecast.current.time.slice(0, 10)
  const min = Math.min(...days.map((day) => day.temperatureMin))
  const max = Math.max(...days.map((day) => day.temperatureMax))
  const span = Math.max(max - min, 1)

  return (
    <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900 md:p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
        {t('daily')}
      </h2>
      <ol className="mt-2 divide-y divide-slate-100 dark:divide-slate-800">
        {days.map((day) => {
          const left = ((day.temperatureMin - min) / span) * 100
          const width = Math.max(
            ((day.temperatureMax - day.temperatureMin) / span) * 100,
            8,
          )
          const label =
            day.date === today ? t('today') : formatDay(day.date, locale)
          return (
            <li
              key={day.date}
              className="grid grid-cols-[6.5rem_auto_minmax(0,1fr)] items-center gap-3 py-3 md:grid-cols-[7.5rem_auto_minmax(0,1fr)_auto]"
            >
              <div>
                <p className="whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white md:text-base">
                  {label}
                </p>
                <p className="text-xs text-slate-500">
                  {conditions(conditionKey(day.weatherCode))}
                </p>
              </div>
              <WeatherIcon code={day.weatherCode} size={28} />
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-10 text-slate-500">
                    {formatTemp(day.temperatureMin)}
                  </span>
                  <div className="relative h-1.5 flex-1 rounded-full bg-slate-100 dark:bg-slate-800">
                    <span
                      className="absolute inset-y-0 rounded-full bg-gradient-to-r from-sky-400 to-amber-400"
                      style={{ left: `${left}%`, width: `${width}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-medium text-slate-900 dark:text-white">
                    {formatTemp(day.temperatureMax)}
                  </span>
                </div>
              </div>
              <p className="col-span-3 text-xs text-slate-500 md:col-span-1 md:text-right">
                {t('precipChance')}{' '}
                {formatPercent(day.precipitationProbability)} ·{' '}
                {formatMm(day.precipitationSum)}
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default DailyForecast
