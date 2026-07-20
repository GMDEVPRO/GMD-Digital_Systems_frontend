import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DarkModeState {
  dark: boolean
  toggle: () => void
}

export const useDarkMode = create<DarkModeState>()(
  persist(
    (set, get) => ({
      dark: false,
      toggle: () => {
        const next = !get().dark
        document.documentElement.classList.toggle('dark', next)
        set({ dark: next })
      },
    }),
    { name: 'gmd_dark_mode' },
  ),
)

// Apply on load
if (typeof document !== 'undefined') {
  const saved = localStorage.getItem('gmd_dark_mode')
  if (saved) {
    try {
      const { state } = JSON.parse(saved)
      if (state?.dark) document.documentElement.classList.add('dark')
    } catch (_) {}
  }
}
