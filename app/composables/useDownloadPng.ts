import { useReadStore } from '~/stores/read'

export function useDownloadPng() {
  const store = useReadStore()
  const toast = useToast()
  const isGenerating = ref(false)

  async function downloadPNG(
    element: HTMLElement | null,
    fileName = 'read-trail-stat.png',
    pixelRatio = 2,
  ) {
    if (!element || isGenerating.value) {
      return
    }

    if (!store.pages) {
      toast.add({
        title: 'Halaman wajib diisi',
        description: 'Masukkan jumlah halaman yang dibaca sebelum mengunduh.',
        icon: 'i-lucide-circle-alert',
        color: 'error',
      })
      return
    }

    if (!store.time.hour && !store.time.minute) {
      toast.add({
        title: 'Durasi wajib diisi',
        description: 'Masukkan jam atau menit yang dibaca sebelum mengunduh.',
        icon: 'i-lucide-circle-alert',
        color: 'error',
      })
      return
    }

    isGenerating.value = true

    try {
      await document.fonts.ready

      const { toPng } = await import('html-to-image')

      const dataUrl = await toPng(element, {
        backgroundColor: undefined,
        pixelRatio,
        cacheBust: true,
      })

      const link = document.createElement('a')
      link.download = fileName.endsWith('.png') ? fileName : `${fileName}.png`
      link.href = dataUrl
      link.click()

      toast.add({
        title: 'Kartu diunduh',
        description: 'PNG transparan tersimpan di folder unduhan Anda.',
        icon: 'i-lucide-circle-check',
        color: 'success',
      })
    } catch {
      toast.add({
        title: 'Unduhan gagal',
        description: 'Kartu tidak bisa dirender. Coba lagi.',
        icon: 'i-lucide-circle-x',
        color: 'error',
      })
    } finally {
      isGenerating.value = false
    }
  }

  return { downloadPNG, isGenerating }
}
