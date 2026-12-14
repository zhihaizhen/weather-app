/**
 * Open-Meteo matches some places only under a longer or traditional name.
 * These aliases are exact, trimmed queries, not a general translator.
 */
export const SEARCH_ALIASES: Record<string, string[]> = {
  台北: ['台北市'],
  臺北: ['台北市'],
  纽约: ['New York'],
}
