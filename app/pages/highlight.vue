<script setup lang="ts">
import { useHighlightExport } from '~/composables/useHighlightExport'
import type { HighlightBox } from '~/utils/highlight'
import { HIGHLIGHT_ACCEPT, MAX_HIGHLIGHT_BYTES, SUPPORTED_HIGHLIGHT_TYPES } from '~/utils/highlight'

useSeoMeta({
  title: 'Tandai Kutipan · AKSARA',
  description:
    'Unggah foto halaman buku, sorot kalimat favorit, dan unduh PNG pada resolusi asli tanpa mengunggah apa pun.',
})

definePageMeta({
  layout: 'default',
})

const toast = useToast()
const { isExporting, exportHighlightedPhoto } = useHighlightExport()

const inputId = useId()
const photoFile = ref<File | null>(null)
const photoUrl = ref<string | null>(null)
const photoWidth = ref(0)
const photoHeight = ref(0)
const highlights = ref<HighlightBox[]>([])
const isLoadingPhoto = ref(false)
const isDragging = ref(false)
const errorMessage = ref('')
let dragDepth = 0

const maxMegabytes = Math.round(MAX_HIGHLIGHT_BYTES / 1024 / 1024)
const photoName = computed(() => photoFile.value?.name ?? 'Foto buku')
const isBusy = computed(() => isLoadingPhoto.value || isExporting.value)
const canDownload = computed(
  () => Boolean(photoFile.value) && highlights.value.length > 0 && !isBusy.value,
)

function validateFile(file: File) {
  if (!SUPPORTED_HIGHLIGHT_TYPES.has(file.type)) {
    if (file.type === 'image/heic') {
      return 'HEIC belum didukung. Simpan foto sebagai JPEG atau PNG terlebih dahulu.'
    }

    return 'Format tidak didukung. Gunakan JPEG, PNG, atau WebP.'
  }

  if (file.size > MAX_HIGHLIGHT_BYTES) {
    return `Ukuran file melebihi ${maxMegabytes} MB.`
  }

  return null
}

async function loadPhoto(file: File) {
  if (isBusy.value) {
    return
  }

  const problem = validateFile(file)

  if (problem) {
    errorMessage.value = problem
    return
  }

  errorMessage.value = ''
  isLoadingPhoto.value = true
  const nextUrl = URL.createObjectURL(file)

  try {
    const image = new Image()
    image.decoding = 'async'
    image.src = nextUrl
    await image.decode()

    if (!image.naturalWidth || !image.naturalHeight) {
      throw new Error('Image dimensions are empty')
    }

    const previousUrl = photoUrl.value
    photoFile.value = file
    photoUrl.value = nextUrl
    photoWidth.value = image.naturalWidth
    photoHeight.value = image.naturalHeight
    highlights.value = []

    if (previousUrl) {
      URL.revokeObjectURL(previousUrl)
    }
  } catch {
    URL.revokeObjectURL(nextUrl)
    errorMessage.value = 'Foto tidak bisa dibaca. Coba file JPEG, PNG, atau WebP lain.'
  } finally {
    isLoadingPhoto.value = false
  }
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''

  if (file) {
    void loadPhoto(file)
  }
}

function onDragEnter() {
  if (photoUrl.value || isBusy.value) {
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

  if (photoUrl.value || isBusy.value) {
    return
  }

  const file = event.dataTransfer?.files?.[0]

  if (file) {
    void loadPhoto(file)
  }
}

function addHighlight(box: HighlightBox) {
  highlights.value.push(box)
}

function undoHighlight() {
  highlights.value.pop()
}

function clearHighlights() {
  highlights.value = []
}

async function downloadPhoto() {
  const file = photoFile.value

  if (!file || !canDownload.value) {
    return
  }

  try {
    const { width, height } = await exportHighlightedPhoto(file, highlights.value)
    toast.add({
      title: 'Foto disorot diunduh',
      description: `PNG ${width} × ${height} px tersimpan dengan resolusi asli.`,
      icon: 'i-lucide-circle-check',
      color: 'success',
    })
  } catch {
    toast.add({
      title: 'Unduhan gagal',
      description: 'Foto tidak bisa dirender pada resolusi asli. Coba file lain.',
      icon: 'i-lucide-circle-x',
      color: 'error',
    })
  }
}

onBeforeUnmount(() => {
  if (photoUrl.value) {
    URL.revokeObjectURL(photoUrl.value)
  }
})
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <header class="max-w-2xl pb-10 pt-12 sm:pt-16">
      <h1 class="text-[clamp(2.6rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
        Tandai kutipan<span class="text-[var(--accent)]">.</span>
      </h1>
      <p class="mt-5 text-base leading-relaxed text-[var(--color-mist-500)] sm:text-lg">
        Unggah foto halaman buku, tarik kotak pada kalimat favorit, lalu unduh PNG pada resolusi
        asli foto.
      </p>
    </header>

    <div v-if="!photoUrl" class="mx-auto max-w-3xl pb-10">
      <section class="panel rounded-[28px] p-4 sm:p-6" aria-label="Unggah foto buku">
        <label
          :for="inputId"
          class="relative flex min-h-[320px] cursor-pointer flex-col items-center justify-center gap-5 rounded-2xl border border-dashed px-6 py-12 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)] sm:min-h-[380px]"
          :class="[
            isDragging
              ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
              : 'border-[var(--edge-strong)] bg-[var(--fill-subtle)] hover:border-[var(--edge-hover)] hover:bg-[var(--fill-soft)]',
            isLoadingPhoto ? 'cursor-wait opacity-70' : '',
          ]"
          @dragenter.prevent="onDragEnter"
          @dragover.prevent
          @dragleave.prevent="onDragLeave"
          @drop.prevent="onDrop"
        >
          <input
            :id="inputId"
            class="sr-only"
            type="file"
            :accept="HIGHLIGHT_ACCEPT"
            :disabled="isLoadingPhoto"
            @change="onFileChange"
          />

          <span
            class="flex size-14 items-center justify-center rounded-2xl border border-[var(--edge)] bg-[var(--fill-soft)] text-[var(--accent)]"
            aria-hidden="true"
          >
            <AppIcon name="i-lucide-highlighter" class="size-6" />
          </span>

          <span class="space-y-2">
            <span class="block text-lg font-bold tracking-[-0.02em] text-[var(--color-mist-100)]">
              {{ isLoadingPhoto ? 'Membaca foto...' : 'Tarik foto buku ke sini atau pilih file' }}
            </span>
            <span
              class="mx-auto block max-w-sm text-sm leading-relaxed text-[var(--color-mist-500)]"
            >
              JPEG, PNG, atau WebP sampai {{ maxMegabytes }} MB. Foto diproses di peramban ini dan
              tidak diunggah ke server.
            </span>
          </span>

          <span
            v-if="!isLoadingPhoto"
            class="btn-glass inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold"
            aria-hidden="true"
          >
            <AppIcon name="i-lucide-image-up" class="size-4 text-[var(--accent)]" />
            Pilih foto
          </span>
          <span
            v-else
            class="flex items-center gap-2 text-sm font-semibold text-[var(--color-mist-500)]"
            role="status"
            aria-live="polite"
          >
            <AppIcon name="i-lucide-loader-circle" class="size-4 animate-spin" />
            Menyiapkan pratinjau resolusi asli
          </span>
        </label>

        <p
          v-if="errorMessage"
          role="alert"
          class="mt-4 flex items-start gap-2 rounded-2xl border border-[var(--danger)]/30 bg-[var(--danger-fill-hover)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
        >
          <AppIcon name="i-lucide-circle-alert" class="mt-0.5 size-4 shrink-0" />
          {{ errorMessage }}
        </p>
      </section>

      <p
        class="mt-4 flex items-center justify-center gap-2 text-center text-xs text-[var(--color-mist-600)]"
      >
        <AppIcon
          name="i-lucide-shield-check"
          class="size-4 shrink-0 text-[var(--color-mist-500)]"
        />
        Tanpa akun. Foto dan sorotan hilang saat tab ditutup.
      </p>
    </div>

    <div v-else class="grid items-start gap-6 pb-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8">
      <section class="panel min-w-0 rounded-[28px] p-4 sm:p-6" aria-label="Editor foto">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div class="min-w-0">
            <p class="truncate text-sm font-semibold">{{ photoName }}</p>
            <p class="mt-1 text-xs tabular-nums text-[var(--color-mist-500)]">
              {{ photoWidth }} × {{ photoHeight }} px · resolusi asli
            </p>
          </div>

          <label
            :for="inputId"
            class="btn-glass inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 text-sm font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--focus)]"
            :class="isBusy ? 'pointer-events-none opacity-50' : ''"
          >
            <input
              :id="inputId"
              class="sr-only"
              type="file"
              :accept="HIGHLIGHT_ACCEPT"
              :disabled="isBusy"
              @change="onFileChange"
            />
            <AppIcon name="i-lucide-refresh-cw" class="size-4" />
            {{ isLoadingPhoto ? 'Membaca...' : 'Ganti foto' }}
          </label>
        </div>

        <div
          class="flex justify-center overflow-hidden rounded-2xl border border-[var(--edge)] bg-[var(--fill-subtle)] p-3 sm:p-5"
        >
          <HighlightCanvas
            :src="photoUrl"
            :width="photoWidth"
            :height="photoHeight"
            :highlights="highlights"
            :disabled="isBusy"
            @add="addHighlight"
          />
        </div>

        <p class="mt-4 text-xs leading-relaxed text-[var(--color-mist-500)]">
          Tarik pada foto untuk membuat kotak sorotan. Buat satu kotak untuk setiap baris kalimat
          yang ingin ditandai.
        </p>

        <p
          v-if="isLoadingPhoto"
          role="status"
          aria-live="polite"
          class="mt-3 flex items-center gap-2 text-xs font-medium text-[var(--color-mist-500)]"
        >
          <AppIcon name="i-lucide-loader-circle" class="size-4 animate-spin" />
          Membaca foto pengganti...
        </p>

        <p
          v-if="errorMessage"
          role="alert"
          class="mt-4 flex items-start gap-2 rounded-2xl border border-[var(--danger)]/30 bg-[var(--danger-fill-hover)] px-4 py-3 text-sm font-medium text-[var(--danger)]"
        >
          <AppIcon name="i-lucide-circle-alert" class="mt-0.5 size-4 shrink-0" />
          {{ errorMessage }}
        </p>
      </section>

      <aside class="min-w-0 space-y-4 lg:sticky lg:top-28" aria-label="Kontrol sorotan dan unduhan">
        <div class="panel rounded-[28px] p-6">
          <div class="flex items-center justify-between gap-3">
            <h2 class="text-lg font-bold tracking-[-0.02em]">Sorotan</h2>
            <span
              class="rounded-full border border-[var(--edge)] bg-[var(--fill-soft)] px-3 py-1 text-xs font-bold tabular-nums text-[var(--color-mist-300)]"
            >
              {{ highlights.length }}
            </span>
          </div>

          <p class="mt-2 text-sm leading-relaxed text-[var(--color-mist-500)]">
            {{
              highlights.length === 0
                ? 'Belum ada sorotan. Tarik kotak pada kalimat favorit di foto.'
                : 'Kotak sorotan mengikuti posisi dan ukuran relatif pada foto.'
            }}
          </p>

          <div class="mt-5 grid grid-cols-2 gap-2">
            <button
              type="button"
              class="btn-glass inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-3 text-sm font-semibold"
              :disabled="highlights.length === 0 || isBusy"
              @click="undoHighlight"
            >
              <AppIcon name="i-lucide-undo-2" class="size-4" />
              Batalkan
            </button>
            <button
              type="button"
              class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[var(--danger)]/30 bg-[var(--danger-fill-hover)] px-3 text-sm font-semibold text-[var(--danger)] transition-colors hover:border-[var(--danger)]/60 disabled:opacity-45"
              :disabled="highlights.length === 0 || isBusy"
              @click="clearHighlights"
            >
              <AppIcon name="i-lucide-trash-2" class="size-4" />
              Hapus semua
            </button>
          </div>
        </div>

        <div class="panel rounded-[28px] p-6">
          <h2 class="text-lg font-bold tracking-[-0.02em]">Unduh PNG</h2>
          <dl class="mt-3 space-y-2 text-sm">
            <div class="flex items-center justify-between gap-3">
              <dt class="text-[var(--color-mist-500)]">Dimensi</dt>
              <dd class="font-semibold tabular-nums">{{ photoWidth }} × {{ photoHeight }} px</dd>
            </div>
            <div class="flex items-center justify-between gap-3">
              <dt class="text-[var(--color-mist-500)]">Format</dt>
              <dd class="font-semibold">PNG resolusi asli</dd>
            </div>
          </dl>

          <button
            type="button"
            class="btn-primary mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold disabled:opacity-45"
            :disabled="!canDownload"
            :aria-busy="isExporting"
            @click="downloadPhoto"
          >
            <AppIcon
              :name="isExporting ? 'i-lucide-loader-circle' : 'i-lucide-download'"
              class="size-4"
              :class="isExporting ? 'animate-spin' : ''"
            />
            {{ isExporting ? 'Menyiapkan PNG...' : 'Unduh foto disorot' }}
          </button>

          <p
            class="mt-3 text-center text-xs text-[var(--color-mist-500)]"
            role="status"
            aria-live="polite"
          >
            {{
              highlights.length === 0
                ? 'Tandai minimal satu bagian pada foto untuk mengunduh.'
                : `${highlights.length} sorotan siap diunduh.`
            }}
          </p>
        </div>
      </aside>
    </div>
  </div>
</template>
