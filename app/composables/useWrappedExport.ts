import type { SlideDescriptor } from '~/utils/wrappedStats'
import { slideFileName } from '~/utils/wrappedStats'
import { wrappedTheme } from '~/utils/wrappedTheme'

type HtmlToImageModule = typeof import('html-to-image')

export class WrappedExportError extends Error {
  slideNumber: number

  constructor(slideNumber: number, cause: unknown) {
    super(`Slide ${slideNumber} could not be rendered`, { cause })
    this.name = 'WrappedExportError'
    this.slideNumber = slideNumber
  }
}

let htmlToImagePromise: Promise<HtmlToImageModule> | undefined

function loadHtmlToImage() {
  htmlToImagePromise ??= import('html-to-image')
  return htmlToImagePromise
}

function downloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  link.rel = 'noopener'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export function useWrappedExport() {
  const isExporting = useState('wrapped-exporting', () => false)
  const progress = useState('wrapped-export-progress', () => ({ current: 0, total: 0 }))
  let warmedUp = false
  let fontEmbedCss: string | undefined

  async function slideToPngBlob(element: HTMLElement): Promise<Blob> {
    await document.fonts.ready

    const { toBlob, getFontEmbedCSS } = await loadHtmlToImage()
    const bgColor = element.style.backgroundColor || wrappedTheme.bg
    const options = {
      width: 1080,
      height: 1920,
      pixelRatio: 1,
      backgroundColor: bgColor,
      cacheBust: false,
      skipAutoScale: true,
      style: {
        transform: 'none',
        transformOrigin: 'top left',
      },
    } as const

    if (!fontEmbedCss) {
      fontEmbedCss = await getFontEmbedCSS(element, options)
    }

    if (!warmedUp) {
      try {
        await toBlob(element, { ...options, fontEmbedCSS: fontEmbedCss })
      } catch {
        // The real render below reports the failure with the slide number.
      }
      warmedUp = true
    }

    const blob = await toBlob(element, { ...options, fontEmbedCSS: fontEmbedCss })

    if (!blob) {
      throw new Error('The browser returned an empty image')
    }

    return blob
  }

  async function downloadSlide(element: HTMLElement, fileName: string) {
    if (isExporting.value) {
      return
    }

    isExporting.value = true

    try {
      const blob = await slideToPngBlob(element)
      downloadBlob(blob, fileName)
    } finally {
      isExporting.value = false
    }
  }

  async function downloadAllZip(
    slides: SlideDescriptor[],
    year: number,
    renderSlide: (slide: SlideDescriptor, index: number) => Promise<HTMLElement>,
  ) {
    if (isExporting.value || slides.length === 0) {
      return
    }

    isExporting.value = true
    progress.value = { current: 0, total: slides.length }

    try {
      const { zipSync } = await import('fflate')
      const files: Record<string, Uint8Array> = {}

      for (let index = 0; index < slides.length; index += 1) {
        const slide = slides[index]

        if (!slide) {
          continue
        }

        try {
          const element = await renderSlide(slide, index)
          const blob = await slideToPngBlob(element)
          files[slideFileName(slide, index, year)] = new Uint8Array(await blob.arrayBuffer())
        } catch (error) {
          throw new WrappedExportError(index + 1, error)
        }

        progress.value = { current: index + 1, total: slides.length }
      }

      const zip = zipSync(files, { level: 0 })
      downloadBlob(new Blob([zip], { type: 'application/zip' }), `aksara-wrapped-${year}.zip`)
    } finally {
      isExporting.value = false
      progress.value = { current: 0, total: 0 }
    }
  }

  return { isExporting, progress, downloadSlide, downloadAllZip }
}
