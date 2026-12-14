'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@heroui/react'

import StatePanel from '@/components/Status/StatePanel'

import { useTranslations } from 'next-intl'

const PlaceLoadError = () => {
  const t = useTranslations('place')
  const weather = useTranslations('weather')
  const router = useRouter()

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <StatePanel
        tone="danger"
        title={t('loadErrorTitle')}
        body={t('loadErrorBody')}
        action={
          <Button color="primary" onPress={() => router.refresh()}>
            {weather('retry')}
          </Button>
        }
      />
    </div>
  )
}

export default PlaceLoadError
