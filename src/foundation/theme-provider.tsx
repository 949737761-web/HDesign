"use client"

import * as React from "react"

export type Theme = "light" | "dark" | "system"
type ThemeContextValue = { theme: Theme; setTheme: (theme: Theme) => void }
const ThemeContext = React.createContext<ThemeContextValue | undefined>(undefined)
const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark" || value === "system"

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "hdesign-theme",
}: {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}) {
  const [theme, setThemeState] = React.useState<Theme>(defaultTheme)
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(storageKey) } catch { /* Storage may be unavailable. */ }
    setThemeState(isTheme(saved) ? saved : defaultTheme)
    setReady(true)
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        setThemeState(isTheme(event.newValue) ? event.newValue : defaultTheme)
      }
    }
    window.addEventListener("storage", sync)
    return () => window.removeEventListener("storage", sync)
  }, [defaultTheme, storageKey])

  React.useEffect(() => {
    if (!ready) return
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const apply = () => {
      const resolved = theme === "system" ? (media.matches ? "dark" : "light") : theme
      const root = document.documentElement
      root.classList.toggle("dark", resolved === "dark")
      root.classList.toggle("light", resolved === "light")
      root.style.colorScheme = resolved
    }
    apply()
    if (theme !== "system") return
    media.addEventListener("change", apply)
    return () => media.removeEventListener("change", apply)
  }, [theme, ready])

  const setTheme = React.useCallback((next: Theme) => {
    if (!isTheme(next)) return
    try { localStorage.setItem(storageKey, next) } catch { /* Keep the in-memory choice. */ }
    setThemeState(next)
  }, [storageKey])

  const value = React.useMemo(() => ({ theme, setTheme }), [theme, setTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used within ThemeProvider")
  return context
}
