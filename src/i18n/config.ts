export const locales = ['zh', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'zh'

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale)
