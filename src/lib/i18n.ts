export type Locale = 'en' | 'es' | 'tl'

export const locales: Locale[] = ['en', 'es', 'tl']
export const defaultLocale: Locale = 'en'

export const localeNames = {
  en: {
    name: 'English',
    flag: '🇺🇸',
    dir: 'ltr'
  },
  es: {
    name: 'Español',
    flag: '🇪🇸',
    dir: 'ltr'
  },
  tl: {
    name: 'Filipino',
    flag: '🇵🇭', 
    dir: 'ltr'
  }
} as const

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}