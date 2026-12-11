<script setup lang="ts">
const props = defineProps<{
  accept?: string
  multiple?: boolean
  disabled?: boolean
  descriptionId?: string
}>()

const emit = defineEmits<{
  files: [files: File[]]
}>()

const isDragging = ref(false)
let dragDepth = 0

function onChange(e: Event) {
  const input = e.target as HTMLInputElement
  if (input.files && input.files.length > 0) {
    emit('files', Array.from(input.files))
    input.value = ''
  }
}

function onDrop(e: DragEvent) {
  dragDepth = 0
  isDragging.value = false
  if (props.disabled) return
  if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
    emit('files', Array.from(e.dataTransfer.files))
  }
}
</script>

<template>
  <label
    class="relative flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed px-5 py-8 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--color-lens-cyan)]"
    :class="
      disabled
        ? 'cursor-not-allowed opacity-60'
        : isDragging
          ? 'border-[var(--color-lens-cyan)] bg-[rgba(10,132,255,0.12)]'
          : 'border-white/15 bg-white/[0.025] hover:border-white/30 hover:bg-white/[0.045]'
    "
    :aria-describedby="descriptionId"
    @dragenter.prevent="!disabled && (dragDepth++, isDragging = true)"
    @dragleave.prevent="!disabled && (dragDepth--, dragDepth === 0 && (isDragging = false))"
    @dragover.prevent
    @drop.prevent="onDrop"
  >
    <input
      type="file"
      class="sr-only"
      :accept="accept"
      :multiple="multiple"
      :disabled="disabled"
      @change="onChange"
    />
    <slot />
  </label>
</template>
