const DEFAULT_TIME_ZONE = 'Asia/Shanghai'

export function getTimezone(fallback: string = DEFAULT_TIME_ZONE): string {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone
    return timeZone || fallback
  } catch {
    return fallback
  }
}
