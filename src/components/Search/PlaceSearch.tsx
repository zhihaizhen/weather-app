'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Button, Input, Spinner } from '@heroui/react'

import { useDebouncedValue } from '@/hooks/useDebouncedValue'
import type { Locale } from '@/i18n/config'
import { useRouter } from '@/i18n/routing'
import { searchPlaces } from '@/request/geocoding'
import useSearchStore from '@/store/useSearch'
import { formatPlaceSubtitle } from '@/utils/format'

import { IconSearch } from '@tabler/icons-react'
import { useQuery } from '@tanstack/react-query'
import clsx from 'clsx'
import { useLocale, useTranslations } from 'next-intl'

interface PlaceSearchProps {
  variant?: 'hero' | 'compact'
}

const PlaceSearch = ({ variant = 'compact' }: PlaceSearchProps) => {
  const t = useTranslations('search')
  const tHeader = useTranslations('header')
  const locale = useLocale() as Locale
  const router = useRouter()
  const query = useSearchStore((state) => state.query)
  const setQuery = useSearchStore((state) => state.setQuery)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const listId = useId()
  const debounced = useDebouncedValue(query, 300)
  const term = debounced.trim()
  const [trackedTerm, setTrackedTerm] = useState(term)
  const enabled = term.length >= 2

  if (trackedTerm !== term) {
    setTrackedTerm(term)
    setActive(0)
  }

  const search = useQuery({
    queryKey: ['places', locale, term],
    queryFn: () => searchPlaces(term, locale),
    enabled,
    staleTime: 60_000,
  })

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    return () => document.removeEventListener('mousedown', onPointerDown)
  }, [])

  const results = search.data ?? []

  const go = (id: number) => {
    setOpen(false)
    router.push(`/place/${id}`)
  }

  const showPanel = open && term.length > 0

  return (
    <div ref={containerRef} className="relative w-full">
      <Input
        aria-label={tHeader('searchPlaceholder')}
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        role="combobox"
        value={query}
        onValueChange={(value) => {
          setQuery(value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') {
            setOpen(false)
            return
          }
          if (event.key === 'ArrowDown' && results.length > 0) {
            event.preventDefault()
            setOpen(true)
            setActive((index) => (index + 1) % results.length)
            return
          }
          if (event.key === 'ArrowUp' && results.length > 0) {
            event.preventDefault()
            setOpen(true)
            setActive((index) => (index - 1 + results.length) % results.length)
            return
          }
          if (event.key === 'Enter' && results[active]) {
            event.preventDefault()
            go(results[active].id)
          }
        }}
        placeholder={tHeader('searchPlaceholder')}
        variant="bordered"
        radius="lg"
        size={variant === 'hero' ? 'lg' : 'md'}
        startContent={<IconSearch size={18} className="text-slate-400" />}
        classNames={{
          inputWrapper:
            'border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900',
          input: 'text-base',
        }}
      />
      {showPanel ? (
        <div
          id={listId}
          className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card dark:border-slate-700 dark:bg-slate-900"
        >
          {term.length < 2 ? (
            <p className="px-4 py-3 text-sm text-slate-500">
              {t('keepTyping')}
            </p>
          ) : null}
          {enabled && search.isPending ? (
            <div className="flex items-center gap-2 px-4 py-3 text-sm text-slate-500">
              <Spinner size="sm" />
              <span>{t('loading')}</span>
            </div>
          ) : null}
          {enabled && search.isError ? (
            <div className="flex items-center justify-between gap-3 px-4 py-3">
              <p className="text-sm text-rose-700 dark:text-rose-300">
                {t('error')}
              </p>
              <Button size="sm" variant="flat" onPress={() => search.refetch()}>
                {t('retry')}
              </Button>
            </div>
          ) : null}
          {enabled && search.isSuccess && results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-600 dark:text-slate-300">
              {t('noResults', { query: term })}
            </p>
          ) : null}
          {results.length > 0 ? (
            <ul
              aria-label={t('results')}
              className="max-h-80 overflow-y-auto py-1"
            >
              {results.map((place, index) => {
                const subtitle = formatPlaceSubtitle(place)
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(index)}
                      onClick={() => go(place.id)}
                      className={clsx(
                        'flex w-full flex-col px-4 py-2.5 text-left',
                        index === active
                          ? 'bg-teal-50 dark:bg-teal-950/40'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800',
                      )}
                    >
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {place.name}
                      </span>
                      {subtitle ? (
                        <span className="text-sm text-slate-500">
                          {subtitle}
                        </span>
                      ) : null}
                    </button>
                  </li>
                )
              })}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export default PlaceSearch
