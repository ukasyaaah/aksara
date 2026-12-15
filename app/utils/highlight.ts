export type HighlightBox = {
  id: string
  x: number
  y: number
  width: number
  height: number
}

export const HIGHLIGHT_ACCEPT = 'image/jpeg,image/png,image/webp'
export const MAX_HIGHLIGHT_BYTES = 25 * 1024 * 1024
export const SUPPORTED_HIGHLIGHT_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

export const HIGHLIGHT_COLOR = '#5b9bf0'
export const HIGHLIGHT_OPACITY = 0.55

export function clampPercent(value: number) {
  return Math.min(100, Math.max(0, value))
}

export function boxFromPoints(
  start: { x: number; y: number },
  end: { x: number; y: number },
): Omit<HighlightBox, 'id'> {
  return {
    x: Math.min(start.x, end.x),
    y: Math.min(start.y, end.y),
    width: Math.abs(end.x - start.x),
    height: Math.abs(end.y - start.y),
  }
}
