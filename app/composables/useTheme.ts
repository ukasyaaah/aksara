export function useTheme() {
  const isDark = useState<boolean>('theme-dark', () => false)

  function setTheme(dark: boolean) {
    isDark.value = dark
    if (import.meta.client) {
      localStorage.setItem('readtrail-theme', dark ? 'dark' : 'light')
      if (dark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }
  }

  function toggleTheme() {
    setTheme(!isDark.value)
  }

  onMounted(() => {
    const saved = localStorage.getItem('readtrail-theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const dark = saved === 'dark' || (!saved && prefersDark)
    setTheme(dark)
  })

  return {
    isDark,
    toggleTheme,
  }
}
