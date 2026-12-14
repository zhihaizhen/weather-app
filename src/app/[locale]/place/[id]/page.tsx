import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { buildPageMetadata } from '@/constants/metadata'
import { SITE_URL } from '@/constants/site'
import { isLocale } from '@/i18n/config'
import getDehydratedState from '@/query/getDehydratedState'
import HydrateClient from '@/query/hydrate.client'
import { forecastQueryKey } from '@/query/keys'
import { getForecast } from '@/request/forecast'
import { getPlace } from '@/request/geocoding'
import { HttpError } from '@/services/http'
import { formatPlaceSubtitle } from '@/utils/format'
import PlaceView from '@/view/Place'
import PlaceLoadError from '@/view/Place/LoadError'

import { getTranslations } from 'next-intl/server'

interface PageProps {
  params: Promise<{ locale: string; id: string }>
}

const PLACE_ID = /^\d{1,12}$/

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { locale, id } = await params
  const t = await getTranslations({ locale, namespace: 'metadata' })

  if (!isLocale(locale) || !PLACE_ID.test(id)) {
    return buildPageMetadata({
      locale,
      title: t('title'),
      description: t('description'),
      path: `/place/${id}`,
      index: false,
    })
  }

  try {
    const place = await getPlace(id, locale)
    return buildPageMetadata({
      locale,
      title: t('placeTitle', { name: place.name }),
      description: t('placeDescription', { name: place.name }),
      path: `/place/${place.id}`,
    })
  } catch {
    return buildPageMetadata({
      locale,
      title: t('title'),
      description: t('description'),
      path: `/place/${id}`,
      index: false,
    })
  }
}

const PlacePage = async ({ params }: PageProps) => {
  const { locale, id } = await params
  if (!isLocale(locale) || !PLACE_ID.test(id)) notFound()

  let place: Awaited<ReturnType<typeof getPlace>>
  try {
    place = await getPlace(id, locale)
  } catch (error) {
    if (error instanceof HttpError && error.status === 400) notFound()
    if (error instanceof HttpError) return <PlaceLoadError />
    notFound()
  }

  const dehydratedState = await getDehydratedState([
    {
      queryKey: forecastQueryKey(place),
      queryFn: () =>
        getForecast(place.latitude, place.longitude, place.timezone),
    },
  ])

  const subtitle = formatPlaceSubtitle(place)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: place.name,
    description: subtitle,
    url: `${SITE_URL}/${locale}/place/${place.id}`,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: place.latitude,
      longitude: place.longitude,
    },
    address: place.country
      ? {
          '@type': 'PostalAddress',
          addressCountry: place.country_code,
          addressRegion: place.admin1,
        }
      : undefined,
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized from API fields, not raw HTML.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HydrateClient state={dehydratedState}>
        <PlaceView place={place} />
      </HydrateClient>
    </>
  )
}

export default PlacePage
