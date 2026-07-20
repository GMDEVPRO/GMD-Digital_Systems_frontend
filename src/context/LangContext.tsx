import { createContext, useContext, useState, type ReactNode } from 'react'

type Lang = 'fr' | 'en'

interface LangContextValue {
  lang: Lang
  toggle: () => void
  set: (l: Lang) => void
  t: (fr: string, en: string) => string
}

const LangContext = createContext<LangContextValue | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fr')

  const toggle = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'))
  const set = (l: Lang) => setLang(l)
  const t = (fr: string, en: string) => (lang === 'fr' ? fr : en)

  return (
    <LangContext.Provider value={{ lang, toggle, set, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
