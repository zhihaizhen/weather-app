import type { MetadataRoute } from 'next'

import { FEATURED_PLACES } from '@/constants/places'
import { hrefLang, SITE_URL } from '@/constants/site'
import type { Locale } from '@/i18n/config'
import { routing } from '@/i18n/routing'

const languageLinks = (path: string) => {
  const languages: Record<string, string> = {}
  for (const locale of routing.locales) {
    const code: Locale = locale === 'en' ? 'en' : 'zh'
    languages[hrefLang[code]] = `${SITE_URL}/${locale}${path}`
  }
  languages['x-default'] = `${SITE_URL}/zh${path}`
  return languages
}

const sitemap = (): MetadataRoute.Sitemap => {
  const lastModified = new Date()
  const paths = ['', ...FEATURED_PLACES.map((place) => `/place/${place.id}`)]

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified,
      changeFrequency: path === '' ? 'daily' : 'hourly',
      priority: path === '' ? 1 : 0.7,
      alternates: {
        languages: languageLinks(path),
      },
    })),
  )
}

export default sitemap
