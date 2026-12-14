'use client'

import { Button } from '@heroui/react'

import StatePanel from '@/components/Status/StatePanel'

import { useTranslations } from 'next-intl'

const LocaleError = ({ reset }: { error: Error; reset: () => void }) => {
  const t = useTranslations('weather')

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <StatePanel
        tone="danger"
        title={t('errorTitle')}
        body={t('errorBody')}
        action={
          <Button color="primary" onPress={() => reset()}>
            {t('retry')}
          </Button>
        }
      />
    </div>
  )
}

export default LocaleError
