import { defineStore } from 'pinia'

export const useReadStore = defineStore('read', {
  state: () => {
    const colorMode = useColorMode()

    return {
      pages: undefined as number | undefined,
      title: '',
      time: {
        hour: undefined as number | undefined,
        minute: undefined as number | undefined,
      },
      textColor: (colorMode.value === 'dark' ? 'text-white' : 'text-black') as
        'text-black' | 'text-white',
      textColorTouched: false,
      orientation: 'horizontal' as 'horizontal' | 'vertical',
    }
  },
  getters: {
    totalMinutes: (state): number => {
      const hour = state.time.hour ?? 0
      const minute = state.time.minute ?? 0
      return hour * 60 + minute
    },
    minutesPerPage(): number | null {
      const pages = this.pages
      const totalMinutes = this.totalMinutes

      if (!pages || pages <= 0 || totalMinutes <= 0) {
        return null
      }

      return totalMinutes / pages
    },
    pace(): string {
      const minutesPerPage = this.minutesPerPage

      if (minutesPerPage === null) {
        return '0:00'
      }

      const minutes = Math.floor(minutesPerPage)
      const seconds = Math.round((minutesPerPage - minutes) * 60)

      return `${minutes}:${seconds.toString().padStart(2, '0')}`
    },
  },
  actions: {
    setTextColor(value: 'text-black' | 'text-white') {
      this.textColor = value
      this.textColorTouched = true
    },
  },
})
