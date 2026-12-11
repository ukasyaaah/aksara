const MAX_COVER_EDGE = 800
const JPEG_QUALITY = 0.85

function renderCover(
  sourceWidth: number,
  sourceHeight: number,
  draw: (context: CanvasRenderingContext2D, width: number, height: number) => void,
): string {
  const scale = Math.min(1, MAX_COVER_EDGE / Math.max(sourceWidth, sourceHeight))
  const width = Math.max(1, Math.round(sourceWidth * scale))
  const height = Math.max(1, Math.round(sourceHeight * scale))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d')

  if (!context) {
    throw new Error('Canvas is not available')
  }

  context.fillStyle = '#FFFFFF'
  context.fillRect(0, 0, width, height)
  draw(context, width, height)

  const dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY)
  canvas.width = 1
  canvas.height = 1

  if (!dataUrl.startsWith('data:image/jpeg')) {
    throw new Error('Cover could not be encoded')
  }

  return dataUrl
}

async function fileToBitmapCover(file: File): Promise<string | null> {
  if (typeof createImageBitmap !== 'function') {
    return null
  }

  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })

  try {
    return renderCover(bitmap.width, bitmap.height, (context, width, height) => {
      context.drawImage(bitmap, 0, 0, width, height)
    })
  } finally {
    bitmap.close()
  }
}

async function fileToElementCover(file: File): Promise<string> {
  const url = URL.createObjectURL(file)

  try {
    const image = new Image()
    image.decoding = 'async'
    image.src = url
    await image.decode()

    return renderCover(image.naturalWidth, image.naturalHeight, (context, width, height) => {
      context.drawImage(image, 0, 0, width, height)
    })
  } finally {
    URL.revokeObjectURL(url)
  }
}

export async function fileToCoverDataUrl(file: File): Promise<string> {
  try {
    const cover = await fileToBitmapCover(file)

    if (cover) {
      return cover
    }
  } catch {
    // Fall back to an image element for browsers without bitmap orientation support.
  }

  return fileToElementCover(file)
}
