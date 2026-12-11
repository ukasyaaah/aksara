<script setup lang="ts">
import { COVER_ACCEPT, MAX_COVER_BYTES, MAX_WRAPPED_BOOKS } from '~/utils/wrappedLimits'

const props = withDefaults(
  defineProps<{
    bookCount: number
    processing: boolean
    processedCount?: number
    processingTotal?: number
  }>(),
  {
    processedCount: 0,
    processingTotal: 0,
  },
)

const emit = defineEmits<{
  files: [files: File[]]
}>()

const inputId = useId()
const descriptionId = useId()
const isDragging = ref(false)
let dragDepth = 0

const remaining = computed(() => Math.max(0, MAX_WRAPPED_BOOKS - props.bookCount))
const isFull = computed(() => remaining.value === 0)
const isDisabled = computed(() => props.processing || isFull.value)
const maxMegabytes = Math.round(MAX_COVER_BYTES / 1024 / 1024)

function submitFiles(files: File[]) {
  if (files.length > 0 && !isDisabled.value) {
    emit('files', files)
  }
}

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  submitFiles(Array.from(input.files ?? []))
  input.value = ''
}

function onDragEnter() {
  if (isDisabled.value) {
    return
  }

  dragDepth += 1
  isDragging.value = true
}

function onDragLeave() {
  dragDepth = Math.max(0, dragDepth - 1)

  if (dragDepth === 0) {
    isDragging.value = false
  }
}

function onDrop(event: DragEvent) {
  dragDepth = 0
  isDragging.value = false

  if (isDisabled.value) {
    return
  }

  submitFiles(Array.from(event.dataTransfer?.files ?? []))
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex items-end justify-between gap-3">
      <div>
        <h2 class="text-base font-semibold text-[var(--ui-text-highlighted)]">Add book covers</h2>
        <p class="mt-1 text-sm text-[var(--ui-text-muted)]">JPEG, PNG, or WebP. Up to {{ maxMegabytes }} MB each.</p>
      </div>
      <p class="shrink-0 text-sm tabular-nums text-[var(--ui-text-muted)]">
        {{ bookCount }} / {{ MAX_WRAPPED_BOOKS }}
      </p>
    </div>

    <label
      :for="inputId"
      :class="[
        'relative flex min-h-40 cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed px-5 py-8 text-center transition-colors',
        'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ui-primary)]',
        isDragging
          ? 'border-[var(--ui-primary)] bg-[var(--color-aqua-50)]'
          : 'border-[var(--ui-border)] bg-[var(--ui-bg-muted)] hover:border-[var(--ui-primary)] hover:bg-[var(--ui-bg)]',
        isDisabled ? 'cursor-not-allowed opacity-60 hover:border-[var(--ui-border)] hover:bg-[var(--ui-bg-muted)]' : '',
      ]"
      :aria-describedby="descriptionId"
      :aria-disabled="isDisabled"
      @dragenter.prevent="onDragEnter"
      @dragover.prevent
      @dragleave.prevent="onDragLeave"
      @drop.prevent="onDrop"
    >
      <input
        :id="inputId"
        class="sr-only"
        type="file"
        :accept="COVER_ACCEPT"
        multiple
        :disabled="isDisabled"
        @change="onChange"
      />

      <span
        class="flex size-11 items-center justify-center rounded-full border border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-primary)]"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-image-plus" class="size-5" />
      </span>

      <span class="space-y-1">
        <span class="block text-sm font-semibold text-[var(--ui-text-highlighted)]">
          {{ isFull ? '50 book limit reached' : 'Drop cover photos here or choose files' }}
        </span>
        <span :id="descriptionId" class="block text-sm text-[var(--ui-text)]">
          {{
            isFull
              ? 'Remove a book before adding another cover.'
              : 'Select several covers at once. Each one becomes a book row.'
          }}
        </span>
      </span>

      <span
        v-if="!isFull"
        class="inline-flex min-h-9 items-center gap-2 rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 text-sm font-medium text-[var(--ui-text-highlighted)]"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-upload" class="size-4 text-[var(--ui-primary)]" />
        Choose covers
      </span>
    </label>

    <div v-if="processing" class="space-y-2" role="status" aria-live="polite">
      <div class="flex justify-between gap-3 text-sm">
        <span class="font-medium text-[var(--ui-text-highlighted)]">Processing covers</span>
        <span class="tabular-nums text-[var(--ui-text-muted)]">{{ processedCount }} / {{ processingTotal }}</span>
      </div>
      <AppProgress :model-value="processedCount" :max="processingTotal" />
    </div>
  </div>
</template>
