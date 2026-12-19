import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export const THEMES = [
  { id: 'midnight', name: 'Midnight', hint: 'Dark cinematic violet' },
  { id: 'ivory', name: 'Ivory', hint: 'Light minimal editorial' },
  { id: 'ember', name: 'Ember', hint: 'Warm cinematic orange' },
] as const

export type ThemeId = (typeof THEMES)[number]['id']

const STORAGE_KEY = 'mediazz-theme'

function isThemeId(value: string | null): value is ThemeId {
  return THEMES.some((theme) => theme.id === value)
}

type ThemeContextValue = {
  theme: ThemeId
  themeName: string
  nextThemeName: string
  cycleTheme: () => ThemeId
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'midnight',
  themeName: 'Midnight',
  nextThemeName: 'Ivory',
  cycleTheme: () => 'midnight',
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'midnight'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return isThemeId(saved) ? saved : 'midnight'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme === 'ivory' ? 'light' : 'dark'
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const cycleTheme = useCallback(() => {
    let next: ThemeId = 'midnight'
    setTheme((current) => {
      const index = THEMES.findIndex((item) => item.id === current)
      next = THEMES[(index + 1) % THEMES.length].id
      return next
    })
    return next
  }, [])

  const value = useMemo<ThemeContextValue>(() => {
    const index = THEMES.findIndex((item) => item.id === theme)
    return {
      theme,
      themeName: THEMES[index].name,
      nextThemeName: THEMES[(index + 1) % THEMES.length].name,
      cycleTheme,
    }
  }, [theme, cycleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
