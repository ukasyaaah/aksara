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
        title: 'Pages read is required',
        description: "Please enter the number of pages you've read",
        icon: 'i-lucide-circle-alert',
        color: 'error',
      })
      return
    }

    if (!store.time.hour && !store.time.minute) {
      toast.add({
        title: 'Reading time is required',
        description: 'Please enter the hours or minutes you spent reading',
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
        title: 'Success',
        description: 'Your reading stat has been downloaded',
        icon: 'i-lucide-circle-check',
        color: 'success',
      })
    } catch {
      toast.add({
        title: 'Download failed',
        description: 'Something went wrong while generating your image. Please try again.',
        icon: 'i-lucide-circle-x',
        color: 'error',
      })
    } finally {
      isGenerating.value = false
    }
  }

  return { downloadPNG, isGenerating }
}
