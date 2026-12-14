'use client'

import { useEffect, useState } from 'react'
import { Button } from '@heroui/react'

import { setThemeCookie } from '@/services/theme'

import { IconMoon, IconSun } from '@tabler/icons-react'
import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'

const ThemeSwitch = () => {
  const t = useTranslations('header')
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = resolvedTheme === 'dark'
  const label = isDark ? t('themeToLight') : t('themeToDark')

  const onToggle = () => {
    const next = isDark ? 'light' : 'dark'
    setTheme(next)
    void setThemeCookie(next)
  }

  return (
    <Button
      isIconOnly
      variant="bordered"
      radius="lg"
      aria-label={mounted ? label : t('themeToDark')}
      onPress={onToggle}
      className="border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
    >
      {mounted && isDark ? <IconSun size={18} /> : <IconMoon size={18} />}
    </Button>
  )
}

export default ThemeSwitch
