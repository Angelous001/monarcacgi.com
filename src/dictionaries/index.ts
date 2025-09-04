import type { Locale } from '@/lib/i18n'

const dictionaries = {
  en: () => import('./en.json').then((module) => module.default),
  es: () => import('./es.json').then((module) => module.default),
  tl: () => import('./tl.json').then((module) => module.default),
}

export const getDictionary = async (locale: Locale) => {
  try {
    return await dictionaries[locale]()
  } catch (error) {
    console.warn(`Dictionary for locale ${locale} not found, falling back to en`)
    return await dictionaries.en()
  }
}