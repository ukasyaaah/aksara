<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { slideFileName } from '~/utils/wrappedStats'
import { WrappedExportError } from '~/composables/useWrappedExport'

const props = defineProps<{
  slide: SlideDescriptor | undefined
  slides: SlideDescriptor[]
  slideIndex: number
  books: Book[]
  stats: WrappedStats
  year: number
  missingTitles: number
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
    return 'Add a book cover to start.'
  }

  if (props.missingTitles > 0) {
    return 'Downloads unlock when every book has a title.'
  }

  return 'PNG at 1080 x 1920 px.'
})

async function renderStage(slide: SlideDescriptor, index: number) {
  exportSlide.value = slide
  exportIndex.value = index
  await nextTick()
  await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))

  const element = stage.value?.querySelector<HTMLElement>('[data-wrapped-slide]')

  if (!element) {
    throw new Error('The slide stage did not render')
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
      title: 'Slide downloaded',
      description: fileName,
      icon: 'i-lucide-circle-check',
      color: 'success',
    })
  } catch {
    toast.add({
      title: 'Download failed',
      description: 'This slide could not be rendered. Please try again.',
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
      title: 'ZIP downloaded',
      description: `${props.slides.length} slides, one PNG per file.`,
      icon: 'i-lucide-circle-check',
      color: 'success',
    })
  } catch (error) {
    const failedSlide = error instanceof WrappedExportError ? error.slideNumber : undefined
    toast.add({
      title: 'ZIP export failed',
      description: failedSlide
        ? `Slide ${failedSlide} could not be rendered. No ZIP was downloaded.`
        : 'The ZIP could not be created. No file was downloaded.',
      icon: 'i-lucide-circle-x',
      color: 'error',
    })
  } finally {
    exportSlide.value = null
  }
}
</script>

<template>
  <div class="space-y-3">
    <div class="grid gap-2">
      <AppButton
        variant="solid"
        :disabled="isBlocked || isExporting"
        @click="handleDownloadSlide"
      >
        <AppIcon v-if="!isSingleExporting" name="i-lucide-download" class="size-4" />
        <AppIcon v-else name="i-lucide-loader-2" class="size-4 animate-spin" />
        {{ isSingleExporting ? 'Downloading...' : 'Download slide' }}
      </AppButton>
      <AppButton
        variant="outline"
        :disabled="isBlocked || isExporting"
        @click="handleDownloadAll"
      >
        <AppIcon v-if="!isZipExporting" name="i-lucide-archive" class="size-4" />
        <AppIcon v-else name="i-lucide-loader-2" class="size-4 animate-spin" />
        {{ isZipExporting ? 'Generating ZIP...' : 'Download all (ZIP)' }}
      </AppButton>
    </div>

    <div v-if="isZipExporting" class="space-y-2" role="status" aria-live="polite">
      <div class="flex justify-between gap-3 text-sm">
        <span class="font-medium text-[var(--ui-text-highlighted)]">Rendering slides</span>
        <span class="tabular-nums text-[var(--ui-text-muted)]"> {{ progress.current }} / {{ progress.total }} </span>
      </div>
      <AppProgress :model-value="progress.current" :max="progress.total" />
    </div>

    <button
      v-if="missingTitles > 0"
      type="button"
      class="w-full rounded-md text-left text-sm leading-relaxed font-medium text-[var(--ui-primary)] underline decoration-[var(--ui-primary)]/40 underline-offset-4 hover:decoration-[var(--ui-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)]"
      @click="emit('focus-empty')"
    >
      {{ missingTitles }} buku belum berjudul
    </button>
    <p v-else class="text-xs leading-relaxed text-[var(--ui-text-muted)]">{{ exportHint }}</p>

    <div
      ref="stage"
      class="pointer-events-none fixed top-0 left-[-20000px]"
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
      />
    </div>
  </div>
</template>
