<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { slideLabel } from '~/utils/wrappedStats'
import { wrappedTheme } from '~/utils/wrappedTheme'

const props = defineProps<{
  slides: SlideDescriptor[]
  books: Book[]
  stats: WrappedStats
  year: number
}>()

const index = defineModel<number>('index', { default: 0 })
const frame = ref<HTMLElement | null>(null)
const scale = ref(0.33)
let observer: ResizeObserver | undefined

const currentSlide = computed(() => props.slides[index.value] ?? null)
const currentLabel = computed(() => (currentSlide.value ? slideLabel(currentSlide.value) : ''))
const previewHeight = computed(() => Math.round(1920 * scale.value))

function showPrevious() {
  if (index.value > 0) {
    index.value -= 1
  }
}

function showNext() {
  if (index.value < props.slides.length - 1) {
    index.value += 1
  }
}

watch(
  () => props.slides.length,
  (length) => {
    if (index.value > length - 1) {
      index.value = Math.max(0, length - 1)
    }
  },
)

watch(
  frame,
  (element) => {
    observer?.disconnect()

    if (!element) {
      return
    }

    const updateScale = () => {
      scale.value = Math.max(0.1, element.clientWidth / 1080)
    }

    updateScale()
    observer = new ResizeObserver(updateScale)
    observer.observe(element)
  },
  { flush: 'post' },
)

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <UCard>
    <template #header>
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-base font-semibold text-highlighted">Slides</h2>
        <p class="text-sm tabular-nums text-muted">
          {{ slides.length }} {{ slides.length === 1 ? 'slide' : 'slides' }}
        </p>
      </div>
    </template>

    <div
      v-if="slides.length === 0"
      class="flex min-h-64 flex-col items-center justify-center gap-3 px-6 text-center"
    >
      <span
        class="flex size-11 items-center justify-center rounded-full border border-default bg-elevated text-primary"
        aria-hidden="true"
      >
        <UIcon name="i-lucide-images" class="size-5" />
      </span>
      <p class="text-sm font-semibold text-highlighted">No slides yet</p>
      <p class="max-w-64 text-sm text-muted">
        Add a book cover to build your first slide. Titles unlock the download buttons.
      </p>
    </div>

    <div
      v-else
      class="space-y-4 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      role="region"
      aria-roledescription="carousel"
      aria-label="Wrapped slide preview"
      tabindex="0"
      @keydown.left.prevent="showPrevious"
      @keydown.right.prevent="showNext"
    >
      <div
        ref="frame"
        class="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-lg border border-default"
        :style="{ height: `${previewHeight}px`, backgroundColor: wrappedTheme.bg }"
      >
        <div
          v-if="currentSlide"
          class="absolute top-0 left-0 origin-top-left"
          :style="{ transform: `scale(${scale})` }"
        >
          <WrappedSlideCanvas
            :slide="currentSlide"
            :books="books"
            :stats="stats"
            :year="year"
            :index="index"
            :total="slides.length"
          />
        </div>
      </div>

      <div class="flex items-center justify-between gap-3">
        <UButton
          icon="i-lucide-chevron-left"
          color="neutral"
          variant="soft"
          square
          aria-label="Previous slide"
          :disabled="index === 0"
          @click="showPrevious"
        />
        <p class="min-w-0 text-center text-sm" aria-live="polite">
          <span class="font-medium text-highlighted">{{ currentLabel }}</span>
          <span class="ml-1 text-muted">{{ index + 1 }} / {{ slides.length }}</span>
        </p>
        <UButton
          icon="i-lucide-chevron-right"
          color="neutral"
          variant="soft"
          square
          aria-label="Next slide"
          :disabled="index === slides.length - 1"
          @click="showNext"
        />
      </div>

      <div class="flex flex-wrap items-center justify-center gap-0.5">
        <button
          v-for="(slide, slideIndex) in slides"
          :key="`${slide.type}-${slideIndex}`"
          type="button"
          class="flex size-11 items-center justify-center rounded-md"
          :aria-label="`Go to slide ${slideIndex + 1}: ${slideLabel(slide)}`"
          :aria-current="slideIndex === index ? 'true' : undefined"
          @click="index = slideIndex"
        >
          <span
            class="block size-2.5 rounded-full transition-colors"
            :class="slideIndex === index ? 'bg-primary' : 'bg-accented hover:bg-muted'"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </UCard>
</template>
