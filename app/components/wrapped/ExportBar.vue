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
      <UButton
        icon="i-lucide-download"
        color="primary"
        size="lg"
        :disabled="isBlocked || isExporting"
        :loading="isSingleExporting"
        @click="handleDownloadSlide"
      >
        Download slide
      </UButton>
      <UButton
        icon="i-lucide-archive"
        color="neutral"
        variant="outline"
        size="lg"
        :disabled="isBlocked || isExporting"
        :loading="isZipExporting"
        @click="handleDownloadAll"
      >
        Download all (ZIP)
      </UButton>
    </div>

    <div v-if="isZipExporting" class="space-y-2" role="status" aria-live="polite">
      <div class="flex justify-between gap-3 text-sm">
        <span class="font-medium text-highlighted">Rendering slides</span>
        <span class="tabular-nums text-muted"> {{ progress.current }} / {{ progress.total }} </span>
      </div>
      <UProgress :model-value="progress.current" :max="progress.total" size="sm" />
    </div>

    <button
      v-if="missingTitles > 0"
      type="button"
      class="w-full rounded-md text-left text-sm leading-relaxed font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      @click="emit('focus-empty')"
    >
      {{ missingTitles }} buku belum berjudul
    </button>
    <p v-else class="text-xs leading-relaxed text-muted">{{ exportHint }}</p>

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
