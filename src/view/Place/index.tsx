'use client'

import { Button } from '@heroui/react'

import StatePanel from '@/components/Status/StatePanel'
import CurrentWeather from '@/components/Weather/CurrentWeather'
import DailyForecast from '@/components/Weather/DailyForecast'
import HourlyForecast from '@/components/Weather/HourlyForecast'
import WeatherSkeleton from '@/components/Weather/WeatherSkeleton'
import { Link } from '@/i18n/routing'
import { forecastQueryKey } from '@/query/keys'
import { getForecast } from '@/request/forecast'
import type { GeocodingPlace } from '@/types/weather'

import { useQuery } from '@tanstack/react-query'
import { useTranslations } from 'next-intl'

interface PlaceViewProps {
  place: GeocodingPlace
}

const PlaceView = ({ place }: PlaceViewProps) => {
  const t = useTranslations('weather')
  const forecast = useQuery({
    queryKey: forecastQueryKey(place),
    queryFn: () => getForecast(place.latitude, place.longitude, place.timezone),
  })

  return (
    <div className="mx-auto flex w-full min-w-0 max-w-5xl flex-col gap-4 px-4 py-6 md:py-10">
      <div>
        <Link
          href="/"
          className="text-sm font-medium text-teal-700 hover:underline dark:text-teal-300"
        >
          {t('back')}
        </Link>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-4xl">
          {place.name}
        </h1>
      </div>
      {forecast.isPending ? <WeatherSkeleton /> : null}
      {forecast.isError ? (
        <StatePanel
          tone="danger"
          title={t('errorTitle')}
          body={t('errorBody')}
          action={
            <Button
              color="primary"
              onPress={() => forecast.refetch()}
              isLoading={forecast.isFetching}
            >
              {t('retry')}
            </Button>
          }
        />
      ) : null}
      {forecast.data ? (
        <>
          <CurrentWeather place={place} forecast={forecast.data} />
          <HourlyForecast forecast={forecast.data} />
          <DailyForecast forecast={forecast.data} />
        </>
      ) : null}
    </div>
  )
}

export default PlaceView
