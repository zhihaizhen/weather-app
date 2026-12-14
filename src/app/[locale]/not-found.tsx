import StatePanel from '@/components/Status/StatePanel'
import { Link } from '@/i18n/routing'

import { getTranslations } from 'next-intl/server'

const NotFoundPage = async () => {
  const t = await getTranslations('place')

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <StatePanel
        title={t('notFoundTitle')}
        body={t('notFoundBody')}
        action={
          <Link
            href="/"
            className="inline-flex rounded-xl bg-teal-700 px-4 py-2 text-sm font-medium text-white"
          >
            {t('backHome')}
          </Link>
        }
      />
    </div>
  )
}

export default NotFoundPage
