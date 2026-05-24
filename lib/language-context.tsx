'use client'
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import type { PreferredLanguage } from './types'

interface LanguageContextValue {
  language: PreferredLanguage
  setLanguage: (lang: PreferredLanguage) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'ka',
  setLanguage: () => {},
})

export function LanguageProvider({ children, defaultLang = 'ka' }: { children: ReactNode; defaultLang?: PreferredLanguage }) {
  const [language, setLanguageState] = useState<PreferredLanguage>(defaultLang)

  useEffect(() => {
    const stored = localStorage.getItem('rewear-lang') as PreferredLanguage | null
    if (stored === 'ka' || stored === 'en') setLanguageState(stored)
  }, [])

  const setLanguage = (lang: PreferredLanguage) => {
    setLanguageState(lang)
    localStorage.setItem('rewear-lang', lang)
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
