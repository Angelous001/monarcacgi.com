// src/contexts/LanguageContext.tsx - CONTEXTO ÚNICO Y SIMPLE
'use client'

import React, { createContext, useContext } from 'react'
import type { Locale } from '@/lib/i18n'

interface Dictionary {
  [key: string]: any
}

interface LanguageContextType {
  dictionary: Dictionary
  locale: Locale
  t: (key: string) => string
  showLanguageSelector: boolean
  changeLanguage: (newLocale: Locale) => void
}

const LanguageContext = createContext<LanguageContextType | null>(null)

export function LanguageProvider({
  children,
  dictionary,
  locale,
  showLanguageSelector = true
}: {
  children: React.ReactNode
  dictionary: Dictionary
  locale: Locale
  showLanguageSelector?: boolean
}) {
  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = dictionary
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        console.warn(`Translation key "${key}" not found for locale "${locale}"`)
        return key
      }
    }
    
    return typeof value === 'string' ? value : key
  }

  const changeLanguage = (newLocale: Locale) => {
    if (newLocale === 'en') {
      window.location.href = '/'
    } else {
      window.location.href = `/${newLocale}/`
    }
  }

  const contextValue: LanguageContextType = {
    dictionary,
    locale,
    t,
    showLanguageSelector,
    changeLanguage
  }

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  )
}

// HOOK ÚNICO - usar en todos lados
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

// ALIAS para compatibilidad (mismo hook, dos nombres)
export const useDictionary = useLanguage

export default LanguageContext

