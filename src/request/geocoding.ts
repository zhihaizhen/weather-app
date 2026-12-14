import { cache } from 'react'

import { GEOCODING_API } from '@/constants/api'
import { SEARCH_ALIASES } from '@/constants/searchAliases'
import type { Locale } from '@/i18n/config'
import { http } from '@/services/http'
import type { GeocodingPlace } from '@/types/weather'

const languageOf = (locale: Locale) => (locale === 'en' ? 'en' : 'zh')

const searchOnce = async (name: string, locale: Locale) => {
  const { data } = await http.get<{ results?: GeocodingPlace[] }>(
    `${GEOCODING_API}/search`,
    {
      params: {
        name,
        count: 8,
        language: languageOf(locale),
        format: 'json',
      },
    },
  )

  return data.results ?? []
}

export const searchPlaces = async (name: string, locale: Locale) => {
  const queries = SEARCH_ALIASES[name] ?? [name]
  const batches = await Promise.all(
    queries.map((query) => searchOnce(query, locale)),
  )
  const seen = new Set<number>()
  const places: GeocodingPlace[] = []

  for (const batch of batches) {
    for (const place of batch) {
      if (seen.has(place.id)) continue
      seen.add(place.id)
      places.push(place)
      if (places.length === 8) return places
    }
  }

  return places
}

export const getPlace = cache(async (id: string, locale: Locale) => {
  const { data } = await http.get<GeocodingPlace>(`${GEOCODING_API}/get`, {
    params: {
      id,
      language: languageOf(locale),
    },
  })

  if (!data?.id || !data.timezone || !data.name) {
    throw new Error('Location not found')
  }

  return data
})
