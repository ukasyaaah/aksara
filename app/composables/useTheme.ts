export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'aksara-theme'

export function useTheme() {
  const isDark = useState<boolean>('theme-dark', () => false)

  function applyTheme(dark: boolean) {
    if (!import.meta.client) {
      return
    }

    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'

    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', dark ? '#050507' : '#e8eef7')
    }
  }

  function setTheme(dark: boolean, persist = true) {
    isDark.value = dark
    applyTheme(dark)

    if (persist && import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
      } catch {
        // Storage can be unavailable in private contexts; the toggle still works.
      }
    }
  }

  function toggleTheme() {
    setTheme(!isDark.value)
  }

  onMounted(() => {
    let saved: string | null = null

    try {
      saved = localStorage.getItem(STORAGE_KEY)
    } catch {
      saved = null
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = saved === 'dark' || (saved !== 'light' && prefersDark)
    setTheme(dark, false)
  })

  return {
    isDark,
    setTheme,
    toggleTheme,
  }
}
