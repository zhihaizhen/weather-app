'use server'

import { cookies } from 'next/headers'

export const setThemeCookie = async (theme: 'light' | 'dark') => {
  const store = await cookies()
  store.set('__THEME__', theme, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax',
  })
}
