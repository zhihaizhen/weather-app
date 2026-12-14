import type { Viewport } from 'next'
import { cookies } from 'next/headers'

import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { fontSans } from '@/config/fonts'
import { buildPageMetadata } from '@/constants/metadata'
import { routing } from '@/i18n/routing'
import { AppProvider } from '@/providers/app'
import { getTimezone } from '@/utils/timeZone'

import clsx from 'clsx'
import { getMessages, getTranslations } from 'next-intl/server'

import '@/styles/globals.css'
import '@/styles/scrollbar.css'

export const generateStaticParams = () =>
  routing.locales.map((locale) => ({ locale }))

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ locale: string }>
}) => {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'metadata' })
  return buildPageMetadata({
    locale,
    title: t('title'),
    description: t('description'),
  })
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#020617' },
  ],
  width: 'device-width',
  initialScale: 1,
}

interface RootLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

const RootLayout = async ({ children, params }: RootLayoutProps) => {
  const { locale } = await params
  const [timeZone, cookieStore, messages, t] = await Promise.all([
    Promise.resolve(getTimezone()),
    cookies(),
    getMessages({ locale }),
    getTranslations({ locale, namespace: 'header' }),
  ])
  const theme =
    cookieStore.get('__THEME__')?.value === 'dark' ? 'dark' : 'light'

  return (
    <html
      suppressHydrationWarning
      lang={locale === 'zh' ? 'zh-CN' : 'en'}
      className={clsx(theme === 'dark' && 'dark', fontSans.variable)}
    >
      <body
        suppressHydrationWarning
        className="min-h-[100dvh] overflow-x-hidden bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100"
      >
        <AppProvider
          themeProps={{ defaultTheme: theme, forcedTheme: undefined }}
          intlProps={{ locale, messages, timeZone }}
        >
          <div className="flex min-h-[100dvh] flex-col">
            <a
              href="#content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2"
            >
              {t('skip')}
            </a>
            <Header />
            <main id="content" className="min-w-0 flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  )
}

export default RootLayout
