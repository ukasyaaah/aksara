<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { MONTH_NAMES, slideLabel } from '~/utils/wrappedStats'
import type { WrappedTheme } from '~/utils/wrappedTheme'

const props = defineProps<{
  slide: SlideDescriptor
  books: Book[]
  stats: WrappedStats
  year: number
  index: number
  total: number
  theme: WrappedTheme
}>()

const bookById = computed(() => new Map(props.books.map((book) => [book.id, book])))

const coverBooks = computed(() => {
  if (props.slide.type !== 'covers') {
    return []
  }

  return props.slide.bookIds
    .map((id) => bookById.value.get(id))
    .filter((book): book is Book => Boolean(book))
})

const ratedBooks = computed(() => {
  if (props.slide.type !== 'topRated') {
    return []
  }

  return props.slide.bookIds
    .map((id) => bookById.value.get(id))
    .filter((book): book is Book => Boolean(book))
})

const longestBook = computed(() => {
  if (props.slide.type !== 'longest') {
    return undefined
  }

  return bookById.value.get(props.slide.bookId)
})

const yearLabel = computed(() => String(props.year))
const nextYear = computed(() => String(props.year + 1))
const position = computed(
  () => `${String(props.index + 1).padStart(2, '0')} / ${String(props.total).padStart(2, '0')}`,
)
const footerLabel = computed(() => slideLabel(props.slide))

const monthChart = computed(() => {
  if (props.slide.type !== 'busiestMonth') {
    return { max: 1, bars: [] as Array<{ month: string; count: number; height: number }> }
  }

  const max = Math.max(1, ...props.slide.counts)
  const bars = props.slide.counts.map((count, index) => ({
    month: MONTH_NAMES[index] ?? '',
    count,
    height: Math.max(8, Math.round((count / max) * 236)),
  }))

  return { max, bars }
})

const busiestMonthName = computed(() => {
  if (props.slide.type !== 'busiestMonth') {
    return ''
  }

  return MONTH_NAMES[props.slide.month - 1] ?? ''
})

const chartLabel = computed(() => {
  if (props.slide.type !== 'busiestMonth') {
    return ''
  }

  return props.slide.counts.map((count, index) => `${MONTH_NAMES[index]}: ${count}`).join(', ')
})

const pagesNote = computed(() => {
  if (props.stats.totalPages === 0) {
    return ''
  }

  if (props.stats.booksWithPages === props.stats.totalBooks) {
    return `across ${props.stats.totalBooks} ${props.stats.totalBooks === 1 ? 'book' : 'books'}`
  }

  return `across ${props.stats.booksWithPages} of ${props.stats.totalBooks} books with page data`
})

const canvasBackground = computed(() => ({
  backgroundColor: props.theme.bg,
  color: props.theme.text,
  backgroundImage: props.theme.backgroundImage,
}))

const patternStyle = computed(() => {
  if (!props.theme.patternOverlay) {
    return null
  }
  return {
    backgroundImage: `url("${props.theme.patternOverlay}")`,
    backgroundSize: props.theme.patternSize || '140px 140px',
    backgroundRepeat: 'repeat',
  }
})

const cardStyle = computed(() => ({
  backgroundColor: props.theme.surface,
  borderColor: props.theme.border,
  boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.12)',
}))

const badgeStyle = computed(() => ({
  backgroundColor: props.theme.badgeBg,
  borderColor: props.theme.badgeBorder,
  color: props.theme.badgeText,
}))
</script>

<template>
  <div
    data-wrapped-slide
    class="relative h-[1920px] w-[1080px] overflow-hidden font-sans"
    :style="[canvasBackground, { backgroundColor: theme.bg }]"
  >
    <div
      v-if="patternStyle"
      class="pointer-events-none absolute inset-0 z-0"
      :style="patternStyle"
    />
    <div class="relative z-10 flex h-full flex-col px-[140px] pb-[250px] pt-[250px]">
      <header class="flex items-center justify-between text-[26px] font-semibold">
        <span>AKSARA</span>
        <span
          class="rounded-full border px-5 py-1.5 text-[22px] tabular-nums"
          :style="badgeStyle"
        >
          {{ yearLabel }}
        </span>
      </header>

      <div class="flex flex-1 flex-col justify-center">
        <template v-if="slide.type === 'intro'">
          <div class="space-y-9">
            <p class="text-[40px] font-medium" :style="{ color: theme.muted }">
              Your reading year
            </p>
            <p class="text-[310px] font-extrabold leading-[0.8] tracking-[-0.07em] tabular-nums">
              {{ yearLabel }}
            </p>
            <div
              class="h-[7px] w-[200px] rounded-full"
              :style="{
                backgroundImage: theme.progressGradient,
              }"
            />
            <h2 class="max-w-[740px] text-[104px] font-bold leading-[0.96] tracking-[-0.045em]">
              Reading Wrapped
            </h2>
          </div>
        </template>

        <template v-else-if="slide.type === 'totals'">
          <div class="space-y-8">
            <p class="text-[40px] font-medium" :style="{ color: theme.muted }">
              Books finished
            </p>
            <p class="text-[330px] font-extrabold leading-[0.78] tracking-[-0.07em] tabular-nums">
              {{ stats.totalBooks }}
            </p>
            <p class="text-[72px] font-bold leading-[1.08] tracking-[-0.03em]">
              {{ stats.totalBooks === 1 ? 'book' : 'books' }} in {{ yearLabel }}
            </p>
            <div
              v-if="stats.totalPages > 0"
              class="mt-4 space-y-2 rounded-[28px] border p-8"
              :style="cardStyle"
            >
              <p class="text-[62px] font-extrabold leading-none tracking-[-0.03em] tabular-nums" :style="{ color: theme.accentSoft }">
                {{ stats.totalPages.toLocaleString('en-US') }} pages
              </p>
              <p class="text-[30px] leading-snug" :style="{ color: theme.muted }">{{ pagesNote }}</p>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'covers'">
          <div class="space-y-8">
            <div class="flex items-end justify-between gap-6">
              <h2 class="text-[64px] font-bold leading-none tracking-[-0.035em]">The shelf</h2>
              <p
                v-if="slide.pageCount > 1"
                class="pb-1 text-[28px] font-medium tabular-nums"
                :style="{ color: theme.muted }"
              >
                {{ slide.page }}/{{ slide.pageCount }}
              </p>
            </div>
            <div class="rounded-[28px] border p-7" :style="cardStyle">
              <div class="grid grid-cols-3 gap-6">
                <div
                  v-for="(book, bookIndex) in coverBooks"
                  :key="book.id"
                  class="aspect-[2/3] overflow-hidden rounded-[8px] border"
                  :style="{ borderColor: theme.border }"
                >
                  <img
                    :src="book.cover"
                    :alt="book.title.trim() || `Book cover ${bookIndex + 1}`"
                    width="225"
                    height="337"
                    class="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'topRated'">
          <div class="space-y-9">
            <h2 class="text-[64px] font-bold leading-none tracking-[-0.035em]">Top rated</h2>
            <div class="space-y-5">
              <div
                v-for="(book, bookIndex) in ratedBooks"
                :key="book.id"
                class="flex items-center gap-7 rounded-[24px] border p-6"
                :style="cardStyle"
              >
                <img
                  :src="book.cover"
                  :alt="book.title.trim() || `Book cover ${bookIndex + 1}`"
                  width="124"
                  height="186"
                  class="aspect-[2/3] w-[124px] shrink-0 rounded-[8px] object-cover"
                />
                <div class="min-w-0 flex-1 space-y-2.5">
                  <p class="line-clamp-2 break-words text-[40px] font-bold leading-[1.08]">
                    {{ book.title }}
                  </p>
                  <p
                    v-if="book.author?.trim()"
                    class="line-clamp-1 text-[26px] leading-snug"
                    :style="{ color: theme.muted }"
                  >
                    {{ book.author }}
                  </p>
                  <WrappedRatingStars
                    :rating="book.rating"
                    :color="theme.starColor"
                    icon-class="size-7"
                  />
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'longest' && longestBook">
          <div class="space-y-9">
            <h2 class="text-[64px] font-bold leading-none tracking-[-0.035em]">Longest read</h2>
            <div class="flex items-center gap-9 rounded-[28px] border p-8" :style="cardStyle">
              <img
                :src="longestBook.cover"
                :alt="longestBook.title.trim() || 'Longest book cover'"
                width="300"
                height="450"
                class="aspect-[2/3] w-[300px] shrink-0 rounded-[12px] object-cover"
              />
              <div class="min-w-0 flex-1 space-y-4">
                <p class="line-clamp-3 break-words text-[48px] font-bold leading-[1.06]">
                  {{ longestBook.title }}
                </p>
                <p
                  v-if="longestBook.author?.trim()"
                  class="line-clamp-1 text-[28px]"
                  :style="{ color: theme.muted }"
                >
                  {{ longestBook.author }}
                </p>
                <p
                  class="pt-2 text-[68px] font-extrabold leading-none tracking-[-0.04em] tabular-nums"
                  :style="{ color: theme.accentSoft }"
                >
                  {{ longestBook.pages?.toLocaleString('en-US') }} pages
                </p>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'busiestMonth'">
          <div class="space-y-8">
            <p class="text-[40px] font-medium" :style="{ color: theme.muted }">
              Busiest month
            </p>
            <div class="flex items-end justify-between gap-6">
              <p class="text-[112px] font-extrabold leading-[0.88] tracking-[-0.05em]">
                {{ busiestMonthName }}
              </p>
              <p
                class="pb-2 text-[58px] font-bold leading-none tabular-nums"
                :style="{ color: theme.accentSoft }"
              >
                {{ slide.count }} {{ slide.count === 1 ? 'book' : 'books' }}
              </p>
            </div>
            <div
              class="flex h-[310px] items-end gap-3 rounded-[28px] border p-8"
              :style="cardStyle"
              role="img"
              :aria-label="`Books per month. ${chartLabel}`"
            >
              <div
                v-for="(bar, barIndex) in monthChart.bars"
                :key="bar.month"
                class="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  class="w-full rounded-t-[6px]"
                  :style="{
                    height: `${bar.height}px`,
                    backgroundImage:
                      barIndex + 1 === slide.month
                        ? `linear-gradient(180deg, ${theme.accentSoft}, ${theme.accent})`
                        : undefined,
                    backgroundColor: barIndex + 1 === slide.month ? undefined : 'rgba(255, 255, 255, 0.18)',
                  }"
                />
                <span
                  class="text-[22px] font-medium leading-none"
                  :style="{ color: barIndex + 1 === slide.month ? theme.text : theme.muted }"
                >
                  {{ bar.month.slice(0, 1) }}
                </span>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'outro'">
          <div class="space-y-9">
            <p class="text-[40px] font-medium" :style="{ color: theme.muted }">
              The next chapter
            </p>
            <p class="max-w-[680px] text-[100px] font-bold leading-[0.98] tracking-[-0.045em]">
              Keep reading in
            </p>
            <p class="text-[300px] font-extrabold leading-[0.8] tracking-[-0.07em] tabular-nums">
              {{ nextYear }}
            </p>
            <div
              class="inline-flex items-center rounded-full border px-7 py-3 text-[28px] font-semibold"
              :style="cardStyle"
            >
              aksara.ukasyaaah.my.id
            </div>
          </div>
        </template>
      </div>

      <footer class="space-y-4 text-[24px] font-medium" :style="{ color: theme.muted }">
        <div class="h-px w-full" :style="{ backgroundColor: theme.dividerColor }" />
        <div class="flex items-center justify-between">
          <span>{{ footerLabel }}</span>
          <span class="tabular-nums">{{ position }}</span>
        </div>
      </footer>
    </div>
  </div>
</template>
