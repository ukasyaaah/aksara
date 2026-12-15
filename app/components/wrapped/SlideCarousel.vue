<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { slideLabel } from '~/utils/wrappedStats'
import type { WrappedTheme } from '~/utils/wrappedTheme'

const props = defineProps<{
  slides: SlideDescriptor[]
  books: Book[]
  stats: WrappedStats
  year: number
  theme: WrappedTheme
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
  <div class="panel rounded-[28px] p-6">
    <div class="flex items-center justify-between gap-3">
      <h2 class="text-base font-bold tracking-[-0.02em]">Pratinjau slide</h2>
      <p class="text-xs font-semibold tabular-nums text-[var(--color-mist-500)]">
        {{ slides.length }} {{ slides.length === 1 ? 'slide' : 'slide' }}
      </p>
    </div>

    <div
      v-if="slides.length === 0"
      class="mt-6 flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-6 text-center"
    >
      <span
        class="flex size-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[var(--color-mist-500)]"
        aria-hidden="true"
      >
        <AppIcon name="i-lucide-images" class="size-5" />
      </span>
      <p class="text-base font-bold">Belum ada slide</p>
      <p class="max-w-xs text-sm leading-relaxed text-[var(--color-mist-500)]">
        Unggah sampul buku untuk melihat slide pertama. Judul membuka tombol unduh.
      </p>
    </div>

    <div
      v-else
      class="mt-5 space-y-5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-lens-cyan)]"
      role="region"
      aria-roledescription="carousel"
      aria-label="Pratinjau slide wrapped"
      tabindex="0"
      @keydown.left.prevent="showPrevious"
      @keydown.right.prevent="showNext"
    >
      <div
        ref="frame"
        class="relative mx-auto w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.95)]"
        :style="{ height: `${previewHeight}px`, backgroundColor: theme.bg }"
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
            :theme="theme"
          />
        </div>
      </div>

      <div class="flex items-center justify-between gap-3">
        <AppButton
          variant="soft"
          size="sm"
          aria-label="Slide sebelumnya"
          :disabled="index === 0"
          @click="showPrevious"
        >
          <AppIcon name="i-lucide-chevron-left" class="size-5" />
        </AppButton>
        <p class="min-w-0 text-center text-sm font-semibold" aria-live="polite">
          <span class="text-[var(--color-mist-100)]">{{ currentLabel }}</span>
          <span class="ml-1.5 tabular-nums text-[var(--color-mist-500)]">{{ index + 1 }} / {{ slides.length }}</span>
        </p>
        <AppButton
          variant="soft"
          size="sm"
          aria-label="Slide berikutnya"
          :disabled="index === slides.length - 1"
          @click="showNext"
        >
          <AppIcon name="i-lucide-chevron-right" class="size-5" />
        </AppButton>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-0.5">
        <button
          v-for="(slide, slideIndex) in slides"
          :key="`${slide.type}-${slideIndex}`"
          type="button"
          class="flex size-11 items-center justify-center rounded-xl"
          :aria-label="`Buka slide ${slideIndex + 1}: ${slideLabel(slide)}`"
          :aria-current="slideIndex === index ? 'true' : undefined"
          @click="index = slideIndex"
        >
          <span
            class="block size-2 rounded-full transition-all"
            :class="
              slideIndex === index
                ? 'scale-125 bg-[var(--color-lens-cyan)]'
                : 'bg-white/25 hover:bg-white/50'
            "
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </div>
</template>
