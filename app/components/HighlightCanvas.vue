<script setup lang="ts">
import type { HighlightBox } from '~/utils/highlight'
import { HIGHLIGHT_COLOR, HIGHLIGHT_OPACITY, boxFromPoints, clampPercent } from '~/utils/highlight'

const props = defineProps<{
  src: string
  width: number
  height: number
  highlights: HighlightBox[]
  disabled?: boolean
}>()

const emit = defineEmits<{
  add: [box: HighlightBox]
}>()

const surfaceRef = ref<HTMLDivElement | null>(null)
const draft = ref<Omit<HighlightBox, 'id'> | null>(null)
const activePointer = ref<number | null>(null)
let startPoint = { x: 0, y: 0 }

const boxes = computed(() => {
  const items: Array<Pick<HighlightBox, 'x' | 'y' | 'width' | 'height'>> = [...props.highlights]

  if (draft.value) {
    items.push(draft.value)
  }

  return items
})

function pointFromEvent(event: PointerEvent) {
  const rect = surfaceRef.value?.getBoundingClientRect()

  if (!rect || rect.width === 0 || rect.height === 0) {
    return { x: 0, y: 0 }
  }

  return {
    x: clampPercent(((event.clientX - rect.left) / rect.width) * 100),
    y: clampPercent(((event.clientY - rect.top) / rect.height) * 100),
  }
}

function beginHighlight(event: PointerEvent) {
  if (props.disabled || event.button !== 0 || activePointer.value !== null) {
    return
  }

  const surface = surfaceRef.value
  const point = pointFromEvent(event)

  activePointer.value = event.pointerId
  startPoint = point
  draft.value = { x: point.x, y: point.y, width: 0, height: 0 }
  surface?.setPointerCapture(event.pointerId)
  event.preventDefault()
}

function updateHighlight(event: PointerEvent) {
  if (activePointer.value !== event.pointerId) {
    return
  }

  draft.value = boxFromPoints(startPoint, pointFromEvent(event))
}

function finishHighlight(event: PointerEvent) {
  if (activePointer.value !== event.pointerId) {
    return
  }

  const box = draft.value
  activePointer.value = null
  draft.value = null

  if (surfaceRef.value?.hasPointerCapture(event.pointerId)) {
    surfaceRef.value.releasePointerCapture(event.pointerId)
  }

  if (box && box.width >= 0.6 && box.height >= 0.5) {
    emit('add', { id: crypto.randomUUID(), ...box })
  }
}

function cancelHighlight(event: PointerEvent) {
  if (activePointer.value !== event.pointerId) {
    return
  }

  activePointer.value = null
  draft.value = null
}
</script>

<template>
  <div
    ref="surfaceRef"
    class="relative isolate inline-block max-w-full touch-none select-none overflow-hidden rounded-xl"
    :class="disabled ? 'cursor-default' : 'cursor-crosshair'"
    role="group"
    aria-label="Area foto buku. Tarik untuk menandai kalimat favorit."
    :aria-disabled="disabled ? 'true' : undefined"
    @pointerdown="beginHighlight"
    @pointermove="updateHighlight"
    @pointerup="finishHighlight"
    @pointercancel="cancelHighlight"
  >
    <img
      :src="src"
      alt="Foto buku yang diunggah"
      :width="width"
      :height="height"
      draggable="false"
      class="block h-auto max-h-[min(68dvh,760px)] w-auto max-w-full"
    />

    <div class="pointer-events-none absolute inset-0 overflow-hidden rounded-xl" aria-hidden="true">
      <span
        v-for="(box, index) in boxes"
        :key="index"
        class="absolute rounded-[5px]"
        :style="{
          left: `${box.x}%`,
          top: `${box.y}%`,
          width: `${box.width}%`,
          height: `${box.height}%`,
          backgroundColor: HIGHLIGHT_COLOR,
          opacity: HIGHLIGHT_OPACITY,
          mixBlendMode: 'multiply',
        }"
      />
    </div>
  </div>
</template>
