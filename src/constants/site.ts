export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'
).replace(/\/$/, '')

export const ogLocale = {
  zh: 'zh_CN',
  en: 'en_US',
} as const

export const hrefLang = {
  zh: 'zh-CN',
  en: 'en',
} as const
