<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { slideFileName } from '~/utils/wrappedStats'
import { WrappedExportError } from '~/composables/useWrappedExport'
import type { WrappedTheme } from '~/utils/wrappedTheme'

const props = defineProps<{
  slide: SlideDescriptor | undefined
  slides: SlideDescriptor[]
  slideIndex: number
  books: Book[]
  stats: WrappedStats
  year: number
  missingTitles: number
  theme: WrappedTheme
}>()

const emit = defineEmits<{
  'focus-empty': []
}>()

const toast = useToast()
const { isExporting, progress, downloadSlide, downloadAllZip } = useWrappedExport()
const stage = ref<HTMLElement | null>(null)
const exportSlide = ref<SlideDescriptor | null>(null)
const exportIndex = ref(0)

const isBlocked = computed(() => props.slides.length === 0 || props.missingTitles > 0)
const isZipExporting = computed(() => isExporting.value && progress.value.total > 0)
const isSingleExporting = computed(() => isExporting.value && progress.value.total === 0)
const exportHint = computed(() => {
  if (props.slides.length === 0) {
    return 'Tambahkan sampul buku untuk memulai.'
  }

  if (props.missingTitles > 0) {
    return 'Tombol unduh terbuka setelah semua buku punya judul.'
  }

  return 'PNG 1080 × 1920 px.'
})

async function renderStage(slide: SlideDescriptor, index: number) {
  exportSlide.value = slide
  exportIndex.value = index
  await nextTick()
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

  const element = stage.value?.querySelector<HTMLElement>('[data-wrapped-slide]')

  if (!element) {
    throw new Error('Stage slide gagal dirender')
  }

  const images = Array.from(element.querySelectorAll('img'))
  await Promise.all(
    images.map((image) =>
      image.decode ? image.decode().catch(() => undefined) : Promise.resolve(),
    ),
  )

  return element
}

async function handleDownloadSlide() {
  const slide = props.slide

  if (!slide || isBlocked.value || isExporting.value) {
    return
  }

  try {
    const element = await renderStage(slide, props.slideIndex)
    const fileName = slideFileName(slide, props.slideIndex, props.year)
    await downloadSlide(element, fileName)
    toast.add({
      title: 'Slide diunduh',
      description: fileName,
      icon: 'i-lucide-circle-check',
      color: 'success',
    })
  } catch {
    toast.add({
      title: 'Unduhan gagal',
      description: 'Slide ini tidak bisa dirender. Coba lagi.',
      icon: 'i-lucide-circle-x',
      color: 'error',
    })
  } finally {
    exportSlide.value = null
  }
}

async function handleDownloadAll() {
  if (isBlocked.value || isExporting.value) {
    return
  }

  try {
    await downloadAllZip(props.slides, props.year, renderStage)
    toast.add({
      title: 'ZIP diunduh',
      description: `${props.slides.length} slide, satu PNG per file.`,
      icon: 'i-lucide-circle-check',
      color: 'success',
    })
  } catch (error) {
    const failedSlide = error instanceof WrappedExportError ? error.slideNumber : undefined
    toast.add({
      title: 'Ekspor ZIP gagal',
      description: failedSlide
        ? `Slide ${failedSlide} tidak bisa dirender. ZIP tidak diunduh.`
        : 'ZIP tidak bisa dibuat. File tidak diunduh.',
      icon: 'i-lucide-circle-x',
      color: 'error',
    })
  } finally {
    exportSlide.value = null
  }
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-bold tracking-[-0.02em]">Unduh & ekspor</h2>

    <div class="grid gap-2.5">
      <button
        type="button"
        class="btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-bold disabled:opacity-45"
        :disabled="isBlocked || isExporting"
        @click="handleDownloadSlide"
      >
        <AppIcon
          :name="isSingleExporting ? 'i-lucide-loader-circle' : 'i-lucide-download'"
          :class="['size-4', isSingleExporting ? 'animate-spin' : '']"
        />
        {{ isSingleExporting ? 'Mengunduh...' : 'Unduh slide ini' }}
      </button>

      <button
        type="button"
        class="btn-glass inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-semibold disabled:opacity-45"
        :disabled="isBlocked || isExporting"
        @click="handleDownloadAll"
      >
        <AppIcon
          :name="isZipExporting ? 'i-lucide-loader-circle' : 'i-lucide-archive'"
          :class="['size-4', isZipExporting ? 'animate-spin' : '']"
        />
        {{ isZipExporting ? 'Membuat ZIP...' : 'Unduh semua (ZIP)' }}
      </button>
    </div>

    <div v-if="isZipExporting" class="space-y-2" role="status" aria-live="polite">
      <div class="flex justify-between gap-3 text-sm">
        <span class="font-semibold">Merender slide</span>
        <span class="font-semibold tabular-nums text-[var(--color-mist-500)]">
          {{ progress.current }} / {{ progress.total }}
        </span>
      </div>
      <AppProgress :model-value="progress.current" :max="progress.total" />
    </div>

    <button
      v-if="missingTitles > 0"
      type="button"
      class="w-full rounded-xl px-1 py-1.5 text-left text-sm font-semibold text-[var(--color-lens-cyan)] underline decoration-2 underline-offset-4 hover:opacity-85"
      @click="emit('focus-empty')"
    >
      {{ missingTitles }} buku belum diberi judul
    </button>
    <p v-else class="text-xs leading-relaxed text-[var(--color-mist-600)]">{{ exportHint }}</p>

    <div
      ref="stage"
      class="pointer-events-none fixed left-[-20000px] top-0"
      aria-hidden="true"
      inert
    >
      <WrappedSlideCanvas
        v-if="exportSlide"
        :slide="exportSlide"
        :books="books"
        :stats="stats"
        :year="year"
        :index="exportIndex"
        :total="slides.length"
        :theme="theme"
      />
    </div>
  </div>
</template>
