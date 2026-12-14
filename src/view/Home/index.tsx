'use client'

import PlaceSearch from '@/components/Search/PlaceSearch'
import StatePanel from '@/components/Status/StatePanel'
import { FEATURED_PLACES } from '@/constants/places'
import { Link } from '@/i18n/routing'
import useSearchStore from '@/store/useSearch'

import { useTranslations } from 'next-intl'

const HomeView = () => {
  const t = useTranslations('home')
  const cities = useTranslations('cities')
  const query = useSearchStore((state) => state.query)
  const showEmpty = query.trim().length === 0

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 md:py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
        {t('eyebrow')}
      </p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-white md:text-5xl">
        {t('title')}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
        {t('subtitle')}
      </p>
      <div className="mt-8 max-w-xl">
        <PlaceSearch variant="hero" />
      </div>
      {showEmpty ? (
        <div className="mt-10 max-w-3xl">
          <StatePanel title={t('emptyTitle')} body={t('emptyBody')}>
            <div className="w-full">
              <p className="text-sm font-medium text-slate-500">
                {t('featured')}
              </p>
              <ul className="mt-4 flex flex-wrap justify-center gap-2">
                {FEATURED_PLACES.map((place) => (
                  <li key={place.id}>
                    <Link
                      href={`/place/${place.id}`}
                      className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 hover:border-teal-600 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400"
                    >
                      {cities(place.messageKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </StatePanel>
        </div>
      ) : null}
    </section>
  )
}

export default HomeView
