import type { Metadata } from 'next'

import { hrefLang, ogLocale, SITE_URL } from '@/constants/site'
import type { Locale } from '@/i18n/config'
import { routing } from '@/i18n/routing'

interface PageMetadataInput {
  locale: string
  title: string
  description: string
  path?: string
  index?: boolean
}

const asLocale = (locale: string): Locale => (locale === 'en' ? 'en' : 'zh')

export const buildPageMetadata = ({
  locale,
  title,
  description,
  path = '',
  index = true,
}: PageMetadataInput): Metadata => {
  const current = asLocale(locale)
  const pageUrl = `${SITE_URL}/${current}${path}`
  const languages: Record<string, string> = {}

  for (const item of routing.locales) {
    const code = asLocale(item)
    languages[hrefLang[code]] = `${SITE_URL}/${item}${path}`
  }
  languages['x-default'] = `${SITE_URL}/zh${path}`

  const imageUrl = `${pageUrl}/opengraph-image`

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical: pageUrl,
      languages,
    },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: current === 'zh' ? '天气' : 'Weather',
      type: 'website',
      locale: ogLocale[current],
      alternateLocale: [ogLocale[current === 'zh' ? 'en' : 'zh']],
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  }
}
