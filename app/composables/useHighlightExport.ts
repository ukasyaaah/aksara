import { ref } from 'vue'
import type { HighlightBox } from '~/utils/highlight'
import { HIGHLIGHT_COLOR, HIGHLIGHT_OPACITY } from '~/utils/highlight'

type DecodedSource = {
  source: CanvasImageSource
  width: number
  height: number
  release: () => void
}

async function decodeImageFile(file: File): Promise<DecodedSource> {
  if (typeof createImageBitmap === 'function') {
    try {
      const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
      return {
        source: bitmap,
        width: bitmap.width,
        height: bitmap.height,
        release: () => bitmap.close(),
      }
    } catch {
      // Fall back to an image element when bitmap decoding rejects.
    }
  }

  const url = URL.createObjectURL(file)

  try {
    const image = new Image()
    image.decoding = 'async'
    image.src = url
    await image.decode()

    return {
      source: image,
      width: image.naturalWidth,
      height: image.naturalHeight,
      release: () => URL.revokeObjectURL(url),
    }
  } catch (error) {
    URL.revokeObjectURL(url)
    throw error
  }
}

function drawHighlight(
  context: CanvasRenderingContext2D,
  box: HighlightBox,
  imageWidth: number,
  imageHeight: number,
) {
  const x = (box.x / 100) * imageWidth
  const y = (box.y / 100) * imageHeight
  const width = (box.width / 100) * imageWidth
  const height = (box.height / 100) * imageHeight
  const radius = Math.min(12, Math.min(width, height) * 0.16)

  context.save()
  context.globalCompositeOperation = 'multiply'
  context.globalAlpha = HIGHLIGHT_OPACITY
  context.fillStyle = HIGHLIGHT_COLOR
  context.beginPath()
  context.roundRect(x, y, width, height, radius)
  context.fill()
  context.restore()
}

function buildFilename(originalName: string) {
  const base = originalName
    .replace(/\.[^.]+$/, '')
    .replace(/[\\/:*?"<>|]+/g, '-')
    .trim()
  return `${base || 'kutipan'}-highlight.png`
}

export function useHighlightExport() {
  const isExporting = ref(false)

  async function exportHighlightedPhoto(
    file: File,
    highlights: HighlightBox[],
  ): Promise<{ width: number; height: number }> {
    if (isExporting.value) {
      throw new Error('Export is already running')
    }

    isExporting.value = true
    let decoded: DecodedSource | null = null

    try {
      decoded = await decodeImageFile(file)

      const canvas = document.createElement('canvas')
      canvas.width = decoded.width
      canvas.height = decoded.height

      const context = canvas.getContext('2d')
      if (!context) {
        throw new Error('Canvas is not available')
      }

      context.drawImage(decoded.source, 0, 0, decoded.width, decoded.height)

      for (const box of highlights) {
        drawHighlight(context, box, decoded.width, decoded.height)
      }

      const { width, height } = decoded

      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((result) => {
          if (result) {
            resolve(result)
          } else {
            reject(new Error('PNG encoding failed'))
          }
        }, 'image/png')
      })

      canvas.width = 1
      canvas.height = 1

      const downloadUrl = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = buildFilename(file.name)
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000)

      return { width, height }
    } finally {
      decoded?.release()
      isExporting.value = false
    }
  }

  return { isExporting, exportHighlightedPhoto }
}
