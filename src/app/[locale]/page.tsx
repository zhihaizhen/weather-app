import { SITE_URL } from '@/constants/site'
import HomeView from '@/view/Home'

import { getTranslations } from 'next-intl/server'

interface PageProps {
  params: Promise<{ locale: string }>
}

const HomePage = async ({ params }: PageProps) => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata' })
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t('siteName'),
    description: t('description'),
    applicationCategory: 'WeatherApplication',
    operatingSystem: 'Web',
    url: `${SITE_URL}/${locale}`,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is built from translated strings, not user HTML.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView />
    </>
  )
}

export default HomePage
