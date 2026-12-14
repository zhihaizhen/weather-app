'use client'

import { Button } from '@heroui/react'

import PlaceSearch from '@/components/Search/PlaceSearch'
import ThemeSwitch from '@/components/ThemeSwitch'
import { Link, usePathname, useRouter } from '@/i18n/routing'

import clsx from 'clsx'
import { useLocale, useTranslations } from 'next-intl'

const Header = () => {
  const t = useTranslations('header')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()
  const showSearch = pathname !== '/'

  const switchLocale = () => {
    router.replace(pathname, { locale: locale === 'zh' ? 'en' : 'zh' })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3">
        <Link
          href="/"
          className="flex items-center gap-2 text-slate-900 dark:text-white"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white">
            {locale === 'zh' ? '天' : 'W'}
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold">{t('brand')}</span>
            <span className="hidden text-xs text-slate-500 sm:block">
              {t('tagline')}
            </span>
          </span>
        </Link>
        <div
          className={clsx(
            showSearch
              ? 'col-span-3 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1'
              : 'hidden',
          )}
        >
          {showSearch ? <PlaceSearch /> : null}
        </div>
        <div className="col-start-3 flex items-center gap-2">
          <Button
            variant="bordered"
            radius="lg"
            onPress={switchLocale}
            className="border-slate-200 bg-white font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {locale === 'zh' ? t('switchToEn') : t('switchToZh')}
          </Button>
          <ThemeSwitch />
        </div>
      </div>
    </header>
  )
}

export default Header
