'use client'

import type { PropsWithChildren } from 'react'
import { useRouter } from 'next/navigation'
import { HeroUIProvider } from '@heroui/react'

import QueryProvider from '@/query/provider'

import type { AbstractIntlMessages } from 'next-intl'
import { NextIntlClientProvider } from 'next-intl'
import type { ThemeProviderProps } from 'next-themes'
import { ThemeProvider } from 'next-themes'

interface IntlProps {
  locale: string
  timeZone: string
  messages: AbstractIntlMessages
}

interface AppProviderProps {
  themeProps?: ThemeProviderProps
  intlProps: IntlProps
}

export const AppProvider = ({
  children,
  intlProps,
  themeProps,
}: PropsWithChildren<AppProviderProps>) => {
  const router = useRouter()

  return (
    <NextIntlClientProvider {...intlProps}>
      <HeroUIProvider navigate={router.push}>
        <ThemeProvider
          {...themeProps}
          attribute="class"
          enableSystem={false}
          storageKey="__THEME__"
        >
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
      </HeroUIProvider>
    </NextIntlClientProvider>
  )
}
