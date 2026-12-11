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
    class="relative flex min-h-[160px] cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[var(--ui-border)] bg-[var(--ui-bg-muted)] px-5 py-8 text-center transition-colors hover:border-[var(--ui-primary)] hover:bg-[var(--ui-bg)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ui-primary)]"
    :class="{ 'opacity-60 cursor-not-allowed': disabled, 'border-[var(--ui-primary)] bg-[var(--ui-bg)]': isDragging }"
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
