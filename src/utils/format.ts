import type { GeocodingPlace } from '@/types/weather'

export const formatPlaceSubtitle = (place: GeocodingPlace) => {
  const parts = [place.admin2, place.admin1, place.country].filter(
    (part): part is string => {
      if (!part) return false
      if (part === place.name) return false
      if (part.includes(' or ')) return false
      return true
    },
  )

  return parts
    .filter((part, index) => parts.indexOf(part) === index)
    .join(' · ')
}

export const formatTemp = (value: number | null | undefined) => {
  if (value == null || Number.isNaN(value)) return '—'
  return `${Math.round(value)}°`
}

export const formatPercent = (value: number | null | undefined) => {
  if (value == null || Number.isNaN(value)) return '—'
  return `${Math.round(value)}%`
}

export const formatWind = (value: number | null | undefined) => {
  if (value == null || Number.isNaN(value)) return '—'
  return `${Math.round(value)} km/h`
}

export const formatMm = (value: number | null | undefined) => {
  if (value == null || Number.isNaN(value)) return '—'
  return `${Math.round(value * 10) / 10} mm`
}

export const formatPressure = (value: number | null | undefined) => {
  if (value == null || Number.isNaN(value)) return '—'
  return `${Math.round(value)} hPa`
}

export const formatHour = (time: string) => time.slice(11, 16)

export const formatObserved = (time: string, locale: string) => {
  const [date, clock = ''] = time.split('T')
  const [, month = '', day = ''] = date.split('-')
  const hm = clock.slice(0, 5)
  if (locale === 'zh') return `${Number(month)}月${Number(day)}日 ${hm}`
  return `${date} ${hm}`
}

export const formatDay = (date: string, locale: string) => {
  const [year, month, day] = date.split('-').map(Number)
  if (!year || !month || !day) return date
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    weekday: 'short',
    month: 'numeric',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}
