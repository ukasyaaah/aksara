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
  <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 shadow-sm">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-base font-black uppercase tracking-wider text-[var(--ui-text-muted)]">Slide</h2>
      <p class="text-sm font-black tabular-nums text-[var(--ui-text-muted)]">
        {{ slides.length }} {{ slides.length === 1 ? 'slide' : 'slides' }}
      </p>
    </div>

    <div
      v-if="slides.length === 0"
      class="mt-6 flex min-h-72 flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <span
        class="flex size-12 items-center justify-center rounded-full bg-[var(--color-purple-100)] text-[var(--color-purple-600)]"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-images" class="size-6 text-[var(--color-paper-900)]" />
      </span>
      <p class="font-display text-lg font-black text-[var(--ui-text-highlighted)]">Belum ada slide</p>
      <p class="max-w-xs text-sm font-semibold text-[var(--ui-text-muted)]">
        Tambahkan sampul buku untuk membuat slide pertama. Judul membuka tombol download.
      </p>
    </div>

    <div
      v-else
      class="mt-6 space-y-5 rounded-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--ui-primary)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Wrapped slide preview"
      tabindex="0"
      @keydown.left.prevent="showPrevious"
      @keydown.right.prevent="showNext"
    >
      <div
        ref="frame"
        class="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-xl border border-[var(--ui-border)]"
        :style="{ height: `${previewHeight}px`, backgroundColor: wrappedTheme.bg }"
      >
        <div
          v-if="currentSlide"
          class="absolute left-0 top-0 origin-top-left"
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
        <AppButton
          variant="soft"
          size="sm"
          aria-label="Previous slide"
          :disabled="index === 0"
          @click="showPrevious"
        >
          <AppIcon name="i-lucide-chevron-left" class="size-5" />
        </AppButton>
        <p class="min-w-0 text-center text-sm font-bold" aria-live="polite">
          <span class="text-[var(--ui-text-highlighted)]">{{ currentLabel }}</span>
          <span class="ml-1 text-[var(--ui-text-muted)]">{{ index + 1 }} / {{ slides.length }}</span>
        </p>
        <AppButton
          variant="soft"
          size="sm"
          aria-label="Next slide"
          :disabled="index === slides.length - 1"
          @click="showNext"
        >
          <AppIcon name="i-lucide-chevron-right" class="size-5" />
        </AppButton>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-1">
        <button
          v-for="(slide, slideIndex) in slides"
          :key="`${slide.type}-${slideIndex}`"
          type="button"
          class="flex size-11 items-center justify-center rounded-xl"
          :aria-label="`Go to slide ${slideIndex + 1}: ${slideLabel(slide)}`"
          :aria-current="slideIndex === index ? 'true' : undefined"
          @click="index = slideIndex"
        >
          <span
            class="block size-3 rounded-full transition-all"
            :class="slideIndex === index ? 'bg-[var(--color-purple-400)] scale-125' : 'bg-[var(--ui-bg-accented)] hover:bg-[var(--ui-text-muted)]'"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </div>
</template>
