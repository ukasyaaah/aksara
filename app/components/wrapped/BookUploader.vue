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
  <div class="space-y-4">
    <div class="flex items-end justify-between gap-3">
      <div>
        <h2 class="text-lg font-bold tracking-[-0.02em]">Tambah sampul buku</h2>
        <p class="mt-1 text-sm text-[var(--color-mist-500)]">
          JPEG, PNG, atau WebP. Maksimal {{ maxMegabytes }} MB per file.
        </p>
      </div>
      <span class="shrink-0 rounded-full border border-[var(--edge)] bg-[var(--fill-soft)] px-3 py-1 text-xs font-bold tabular-nums text-[var(--color-mist-300)]">
        {{ bookCount }} / {{ MAX_WRAPPED_BOOKS }}
      </span>
    </div>

    <label
      :for="inputId"
      :class="[
        'relative flex min-h-44 cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border border-dashed px-6 py-10 text-center transition-colors',
        'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)]',
        isDragging
          ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
          : 'border-[var(--edge-strong)] bg-[var(--fill-subtle)] hover:border-[var(--edge-hover)] hover:bg-[var(--fill-soft)]',
        isDisabled
          ? 'cursor-not-allowed opacity-50 hover:border-[var(--edge-strong)] hover:bg-[var(--fill-subtle)]'
          : '',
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
        class="flex size-12 items-center justify-center rounded-2xl border border-[var(--edge)] bg-[var(--fill-soft)] text-[var(--accent)]"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-image-plus" class="size-5" />
      </span>

      <span class="space-y-1.5">
        <span class="block text-base font-bold text-[var(--color-mist-100)]">
          {{ isFull ? 'Batas 50 buku tercapai' : 'Tarik sampul ke sini atau pilih file' }}
        </span>
        <span :id="descriptionId" class="block text-sm text-[var(--color-mist-500)]">
          {{
            isFull
              ? 'Hapus buku yang ada sebelum menambah sampul lain.'
              : 'Anda bisa memilih beberapa sampul sekaligus.'
          }}
        </span>
      </span>

      <span
        v-if="!isFull"
        class="btn-glass inline-flex min-h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-upload" class="size-4 text-[var(--accent)]" />
        Pilih sampul
      </span>
    </label>

    <div v-if="processing" class="space-y-2" role="status" aria-live="polite">
      <div class="flex justify-between gap-3 text-sm">
        <span class="font-semibold">Memproses sampul</span>
        <span class="font-semibold tabular-nums text-[var(--color-mist-500)]">
          {{ processedCount }} / {{ processingTotal }}
        </span>
      </div>
      <AppProgress :model-value="processedCount" :max="processingTotal" />
    </div>
  </div>
</template>
