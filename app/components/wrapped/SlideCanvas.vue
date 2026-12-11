<script setup lang="ts">
import type { Book, SlideDescriptor, WrappedStats } from '~/utils/wrappedStats'
import { MONTH_NAMES, slideLabel } from '~/utils/wrappedStats'
import { wrappedTheme } from '~/utils/wrappedTheme'

const props = defineProps<{
  slide: SlideDescriptor
  books: Book[]
  stats: WrappedStats
  year: number
  index: number
  total: number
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
    height: Math.max(6, Math.round((count / max) * 236)),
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
</script>

<template>
  <div
    data-wrapped-slide
    class="relative h-[1920px] w-[1080px] overflow-hidden font-sans"
    :style="{ backgroundColor: wrappedTheme.bg, color: wrappedTheme.text }"
  >
    <div class="flex h-full flex-col px-[150px] pt-[250px] pb-[250px]">
      <header class="flex items-center justify-between text-[27px] font-semibold">
        <span>Read Trail</span>
        <span class="tabular-nums">{{ yearLabel }}</span>
      </header>

      <div class="flex flex-1 flex-col justify-center">
        <template v-if="slide.type === 'intro'">
          <div class="relative space-y-8">
            <div
              class="absolute -left-[150px] top-0 bottom-0 w-[780px] flex"
              aria-hidden="true"
            >
              <div
                v-for="i in 6"
                :key="i"
                class="flex-1"
                :style="{
                  backgroundColor: i % 2 === 1 ? wrappedTheme.accent : 'transparent',
                }"
              />
            </div>
            <div class="relative">
              <p class="text-[42px] font-medium">Your reading year</p>
              <div
                class="mt-8 inline-block rounded-[12px] px-9 py-6"
                :style="{ backgroundColor: wrappedTheme.accent }"
              >
                <p
                  class="text-[300px] leading-[0.82] font-extrabold tracking-[-0.07em] tabular-nums"
                  :style="{ color: wrappedTheme.text }"
                >
                  {{ yearLabel }}
                </p>
              </div>
              <div class="mt-8 h-[7px] w-[190px]" :style="{ backgroundColor: wrappedTheme.text }" />
              <h2 class="mt-8 max-w-[720px] text-[104px] leading-[0.98] font-bold tracking-[-0.04em]">
                Reading Wrapped
              </h2>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'totals'">
          <div class="space-y-8">
            <p class="text-[42px] font-medium">Books finished</p>
            <div
              class="inline-block rounded-[12px] px-9 py-6"
              :style="{ backgroundColor: wrappedTheme.accent }"
            >
              <p
                class="text-[330px] leading-[0.78] font-extrabold tracking-[-0.07em] tabular-nums"
                :style="{ color: wrappedTheme.text }"
              >
                {{ stats.totalBooks }}
              </p>
            </div>
            <p class="text-[74px] leading-[1.1] font-bold">
              {{ stats.totalBooks === 1 ? 'book' : 'books' }} in {{ yearLabel }}
            </p>
            <div
              v-if="stats.totalPages > 0"
              class="space-y-2 border-t pt-6"
              :style="{ borderColor: `${wrappedTheme.text}33` }"
            >
              <p class="text-[64px] leading-none font-bold tabular-nums">
                {{ stats.totalPages.toLocaleString('en-US') }} pages
              </p>
              <p class="text-[32px] leading-snug">{{ pagesNote }}</p>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'covers'">
          <div class="space-y-9">
            <div class="flex items-end justify-between gap-6">
              <h2 class="text-[64px] leading-none font-bold tracking-[-0.03em]">The shelf</h2>
              <p v-if="slide.pageCount > 1" class="pb-1 text-[30px] font-medium tabular-nums">
                {{ slide.page }}/{{ slide.pageCount }}
              </p>
            </div>
            <div class="grid grid-cols-3 gap-x-6 gap-y-6">
              <div
                v-for="(book, bookIndex) in coverBooks"
                :key="book.id"
                class="aspect-[2/3] overflow-hidden rounded-[4px] border"
                :style="{ borderColor: `${wrappedTheme.text}24` }"
              >
                <img
                  :src="book.cover"
                  :alt="book.title.trim() || `Book cover ${bookIndex + 1}`"
                  width="244"
                  height="366"
                  class="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'topRated'">
          <div class="space-y-9">
            <h2 class="text-[64px] leading-none font-bold tracking-[-0.03em]">Top rated</h2>
            <div class="space-y-7">
              <div
                v-for="(book, bookIndex) in ratedBooks"
                :key="book.id"
                class="flex items-center gap-7 border-t pt-7"
                :style="{ borderColor: `${wrappedTheme.text}24` }"
              >
                <img
                  :src="book.cover"
                  :alt="book.title.trim() || `Book cover ${bookIndex + 1}`"
                  width="150"
                  height="225"
                  class="aspect-[2/3] w-[150px] shrink-0 rounded-[4px] object-cover"
                />
                <div class="min-w-0 flex-1 space-y-3">
                  <p class="line-clamp-3 text-[44px] leading-[1.08] font-bold break-words">
                    {{ book.title }}
                  </p>
                  <p v-if="book.author?.trim()" class="line-clamp-1 text-[28px] leading-snug">
                    {{ book.author }}
                  </p>
                  <WrappedRatingStars
                    :rating="book.rating"
                    :color="wrappedTheme.text"
                    icon-class="size-8"
                  />
                </div>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'longest' && longestBook">
          <div class="space-y-9">
            <h2 class="text-[64px] leading-none font-bold tracking-[-0.03em]">Longest read</h2>
            <div class="flex items-center gap-9">
              <img
                :src="longestBook.cover"
                :alt="longestBook.title.trim() || 'Longest book cover'"
                width="360"
                height="540"
                class="aspect-[2/3] w-[360px] shrink-0 rounded-[4px] object-cover"
              />
              <div class="min-w-0 flex-1 space-y-5">
                <p class="line-clamp-3 text-[54px] leading-[1.06] font-bold break-words">
                  {{ longestBook.title }}
                </p>
                <p v-if="longestBook.author?.trim()" class="line-clamp-1 text-[30px]">
                  {{ longestBook.author }}
                </p>
                <p
                  class="text-[76px] leading-none font-extrabold tracking-[-0.04em] tabular-nums"
                  :style="{ color: wrappedTheme.text }"
                >
                  {{ longestBook.pages?.toLocaleString('en-US') }} pages
                </p>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'busiestMonth'">
          <div class="space-y-8">
            <p class="text-[42px] font-medium">Busiest month</p>
            <div class="flex items-end justify-between gap-8">
              <p class="text-[126px] leading-[0.86] font-extrabold tracking-[-0.05em]">
                {{ busiestMonthName }}
              </p>
              <p
                class="pb-2 text-[64px] leading-none font-bold tabular-nums"
                :style="{ color: wrappedTheme.text }"
              >
                {{ slide.count }} {{ slide.count === 1 ? 'book' : 'books' }}
              </p>
            </div>
            <div
              class="flex h-[310px] items-end gap-3 border-t pt-8"
              :style="{ borderColor: `${wrappedTheme.text}24` }"
              role="img"
              :aria-label="`Books per month. ${chartLabel}`"
            >
              <div
                v-for="(bar, barIndex) in monthChart.bars"
                :key="bar.month"
                class="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-3"
              >
                <div
                  class="w-full rounded-t-[3px]"
                  :style="{
                    height: `${bar.height}px`,
                    backgroundColor:
                      barIndex + 1 === slide.month ? wrappedTheme.text : wrappedTheme.accent,
                  }"
                />
                <span class="text-[24px] leading-none font-medium">{{
                  bar.month.slice(0, 1)
                }}</span>
              </div>
            </div>
          </div>
        </template>

        <template v-else-if="slide.type === 'outro'">
          <div class="relative space-y-8">
            <div
              class="absolute -left-[150px] top-0 bottom-0 w-[780px] flex"
              aria-hidden="true"
            >
              <div
                v-for="i in 6"
                :key="i"
                class="flex-1"
                :style="{
                  backgroundColor: i % 2 === 1 ? wrappedTheme.accent : 'transparent',
                }"
              />
            </div>
            <div class="relative">
              <p class="text-[42px] font-medium">The next chapter</p>
              <p class="mt-8 max-w-[680px] text-[104px] leading-[0.98] font-bold tracking-[-0.04em]">
                Keep reading in
              </p>
              <div
                class="mt-8 inline-block rounded-[12px] px-9 py-6"
                :style="{ backgroundColor: wrappedTheme.accent }"
              >
                <p
                  class="text-[300px] leading-[0.82] font-extrabold tracking-[-0.07em] tabular-nums"
                  :style="{ color: wrappedTheme.text }"
                >
                  {{ nextYear }}
                </p>
              </div>
              <p class="mt-8 text-[34px] font-semibold">readtrail.ukasyaaah.my.id</p>
            </div>
          </div>
        </template>
      </div>

      <footer class="space-y-4 text-[26px] font-medium">
        <div class="h-px w-full" :style="{ backgroundColor: wrappedTheme.text, opacity: 0.18 }" />
        <div class="flex items-center justify-between">
          <span>{{ footerLabel }}</span>
          <span class="tabular-nums">{{ position }}</span>
        </div>
      </footer>
    </div>
  </div>
</template>
