import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

// Two themes only. Clean light (Ivory) is the permanent default;
// the sun/moon toggle in the header switches to dark (Midnight) and back.
export const THEMES = [
  { id: 'ivory', name: 'Ivory', hint: 'Clean light editorial' },
  { id: 'midnight', name: 'Midnight', hint: 'Dark cinematic' },
] as const

export type ThemeId = (typeof THEMES)[number]['id']

const STORAGE_KEY = 'mediazz-theme'

function isThemeId(value: string | null): value is ThemeId {
  return value === 'ivory' || value === 'midnight'
}

type ThemeContextValue = {
  theme: ThemeId
  themeName: string
  isDark: boolean
  setTheme: (theme: ThemeId) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'ivory',
  themeName: 'Ivory',
  isDark: false,
  setTheme: () => {},
  toggleTheme: () => {},
})

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'ivory'
    const saved = window.localStorage.getItem(STORAGE_KEY)
    // Any old saved theme (e.g. an old third theme) falls back to permanent Ivory light.
    return isThemeId(saved) ? saved : 'ivory'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme === 'ivory' ? 'light' : 'dark'
    window.localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const setTheme = useCallback((next: ThemeId) => setThemeState(next), [])
  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === 'ivory' ? 'midnight' : 'ivory'))
  }, [])

  const value = useMemo<ThemeContextValue>(() => ({
    theme,
    themeName: theme === 'ivory' ? 'Ivory' : 'Midnight',
    isDark: theme === 'midnight',
    setTheme,
    toggleTheme,
  }), [theme, setTheme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  return useContext(ThemeContext)
}
