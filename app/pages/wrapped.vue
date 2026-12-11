<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
import type { BookPatch } from '~/utils/wrappedStats'
import { useWrappedExport } from '~/composables/useWrappedExport'

useSeoMeta({
  title: 'Reading Wrapped · Read Trail',
  description:
    'Turn your year of reading into story-ready slides. Upload book covers, add titles, and download 1080 x 1920 PNGs. Everything stays in your browser.',
})

const store = useWrappedStore()
const toast = useToast()
const { isExporting } = useWrappedExport()

const currentYear = new Date().getFullYear()
const yearItems: SelectItem[] = Array.from({ length: currentYear - 1999 }, (_, index) => {
  const year = currentYear - index
  return { label: String(year), value: year }
})

const clearOpen = ref(false)
const slideIndex = ref(0)

const firstUntitledId = computed(
  () => store.books.find((book) => book.title.trim().length === 0)?.id,
)

function onYearChange(value: unknown) {
  const year = typeof value === 'number' ? value : Number(value)

  if (Number.isInteger(year) && year >= 2000 && year <= currentYear) {
    store.setYear(year)
  }
}

async function onFiles(files: File[]) {
  try {
    const result = await store.addFiles(files)

    if (result.added > 0) {
      toast.add({
        title: `${result.added} ${result.added === 1 ? 'cover' : 'covers'} added`,
        description: 'Add a title to each book to unlock downloads.',
        icon: 'i-lucide-circle-check',
        color: 'success',
      })
    }

    if (result.skippedForLimit > 0) {
      toast.add({
        title: `${result.skippedForLimit} ${result.skippedForLimit === 1 ? 'file' : 'files'} not added`,
        description: 'A wrapped can hold up to 50 books.',
        icon: 'i-lucide-circle-alert',
        color: 'warning',
      })
    }

    for (const rejected of result.rejected) {
      toast.add({
        title: `${rejected.name} was not added`,
        description: rejected.reason,
        icon: 'i-lucide-circle-x',
        color: 'error',
      })
    }
  } catch {
    toast.add({
      title: 'Covers could not be processed',
      description: 'Please try again with fewer files.',
      icon: 'i-lucide-circle-x',
      color: 'error',
    })
  }
}

function focusBookTitle(id: string | undefined) {
  if (!id) {
    return
  }

  const element = document.getElementById(`wrapped-book-${id}`)

  if (!element) {
    return
  }

  element.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'center',
  })

  nextTick(() => {
    element.querySelector<HTMLInputElement>('input[data-wrapped-title]')?.focus({
      preventScroll: true,
    })
  })
}

function focusNextTitle(index: number) {
  const next = store.books[index + 1]

  if (next) {
    focusBookTitle(next.id)
  }
}

function removeBook(id: string) {
  store.removeBook(id)

  if (slideIndex.value >= store.slides.length) {
    slideIndex.value = Math.max(0, store.slides.length - 1)
  }
}

function confirmClear() {
  store.clearAll()
  slideIndex.value = 0
  clearOpen.value = false
  toast.add({
    title: 'All books cleared',
    description: 'Covers and details have been released from this tab.',
    icon: 'i-lucide-trash-2',
    color: 'success',
  })
}

function handleBeforeUnload(event: BeforeUnloadEvent) {
  if (store.books.length === 0) {
    return
  }

  event.preventDefault()
  event.returnValue = ''
}

onMounted(() => {
  window.addEventListener('beforeunload', handleBeforeUnload)
})

onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', handleBeforeUnload)
})
</script>

<template>
  <UContainer class="py-6 sm:py-10">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <UButton
        to="/"
        color="neutral"
        variant="ghost"
        icon="i-lucide-arrow-left"
        label="Stat card"
      />
      <UColorModeSelect />
    </div>

    <header class="mt-8 max-w-3xl sm:mt-12">
      <p class="flex items-center gap-2 text-sm font-semibold text-primary">
        <UIcon name="i-lucide-sparkles" class="size-4" aria-hidden="true" />
        Annual reading recap
      </p>
      <h1
        class="mt-3 text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-highlighted sm:text-6xl"
      >
        Reading Wrapped
      </h1>
      <p class="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        Upload the covers you finished this year, type each title, and download story-ready slides.
        No account and no upload queue.
      </p>
    </header>

    <div class="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start">
      <fieldset
        :disabled="isExporting"
        class="m-0 min-w-0 space-y-6 border-0 p-0 disabled:opacity-70"
      >
        <UCard>
          <div class="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <label for="wrapped-year" class="text-sm font-semibold text-highlighted">
                Wrapped year
              </label>
              <p class="mt-1 text-sm text-muted">Shown on the intro, outro, and file names.</p>
              <USelect
                id="wrapped-year"
                :model-value="store.year"
                :items="yearItems"
                class="mt-3 w-32"
                @update:model-value="onYearChange"
              />
            </div>

            <UButton
              color="error"
              variant="outline"
              icon="i-lucide-trash-2"
              label="Clear all"
              class="text-red-700 dark:text-red-400"
              :disabled="store.books.length === 0 || store.isProcessing || isExporting"
              @click="clearOpen = true"
            />
          </div>

          <div class="mt-6 flex gap-3 rounded-md border border-default bg-elevated/60 p-4">
            <UIcon
              name="i-lucide-shield-check"
              class="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />
            <p class="text-sm leading-relaxed text-default">
              Photos and data are never uploaded or saved. Refreshing the page clears everything.
            </p>
          </div>
        </UCard>

        <UCard>
          <template #header>
            <div class="flex items-start justify-between gap-4">
              <div>
                <h2 class="text-base font-semibold text-highlighted">Your books</h2>
                <p class="mt-1 text-sm text-muted">
                  One cover becomes one book. Order follows the upload.
                </p>
              </div>
              <p class="shrink-0 text-sm tabular-nums text-muted" aria-live="polite">
                {{ store.books.length }} / 50
              </p>
            </div>
          </template>

          <WrappedBookUploader
            :book-count="store.books.length"
            :processing="store.isProcessing"
            :processed-count="store.processedCount"
            :processing-total="store.processingTotal"
            @files="onFiles"
          />

          <div
            v-if="store.books.length === 0"
            class="mt-6 flex flex-col items-center justify-center rounded-md border border-dashed border-default px-6 py-12 text-center"
          >
            <UIcon name="i-lucide-book-open" class="size-7 text-muted" aria-hidden="true" />
            <p class="mt-3 text-sm font-semibold text-highlighted">No books yet</p>
            <p class="mt-1 max-w-sm text-sm text-muted">
              Start with the covers you remember. You can fill in titles and details after they
              load.
            </p>
          </div>

          <ul v-else class="mt-4 divide-y divide-default">
            <WrappedBookRow
              v-for="(book, index) in store.books"
              :key="book.id"
              :book="book"
              :index="index"
              @update="(patch) => store.updateBook(book.id, patch as BookPatch)"
              @remove="removeBook(book.id)"
              @focus-next="focusNextTitle(index)"
            />
          </ul>
        </UCard>
      </fieldset>

      <aside class="space-y-6 lg:sticky lg:top-6" aria-label="Preview and download">
        <WrappedSlideCarousel
          v-model:index="slideIndex"
          :slides="store.slides"
          :books="store.books"
          :stats="store.stats"
          :year="store.year"
        />

        <UCard>
          <template #header>
            <h2 class="text-base font-semibold text-highlighted">Export</h2>
          </template>

          <WrappedExportBar
            :slide="store.slides[slideIndex]"
            :slides="store.slides"
            :slide-index="slideIndex"
            :books="store.books"
            :stats="store.stats"
            :year="store.year"
            :missing-titles="store.untitledCount"
            @focus-empty="focusBookTitle(firstUntitledId)"
          />
        </UCard>
      </aside>
    </div>
  </UContainer>

  <UModal
    v-model:open="clearOpen"
    title="Clear all books?"
    description="Every cover and book detail in this tab will be removed. This cannot be undone."
  >
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="ghost" label="Cancel" @click="clearOpen = false" />
        <UButton
          color="error"
          label="Clear all"
          class="bg-red-700 text-white hover:bg-red-800 active:bg-red-800"
          @click="confirmClear"
        />
      </div>
    </template>
  </UModal>
</template>
