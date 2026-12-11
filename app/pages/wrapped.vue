<script setup lang="ts">
import type { BookPatch } from '~/utils/wrappedStats'
import { useWrappedExport } from '~/composables/useWrappedExport'

useSeoMeta({
  title: 'Reading Wrapped · Read Trail',
  description:
    'Turn your year of reading into story-ready slides. Upload book covers, add titles, and download 1080 x 1920 PNGs. Everything stays in your browser.',
})

definePageMeta({
  layout: 'default',
})

const store = useWrappedStore()
const toast = useToast()
const { isExporting } = useWrappedExport()

const currentYear = new Date().getFullYear()
const yearItems = Array.from({ length: currentYear - 1999 }, (_, index) => {
  const year = currentYear - index
  return { label: String(year), value: year }
})

const clearOpen = ref(false)
const slideIndex = ref(0)

const firstUntitledId = computed(
  () => store.books.find((book) => book.title.trim().length === 0)?.id,
)

function onYearChange(value: string | number) {
  const year = Number(value)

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
  <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
    <header class="max-w-3xl mb-12">
      <p class="flex items-center gap-2 text-sm font-semibold text-[var(--color-purple-600)]">
        <AppIcon name="i-lucide-sparkles" class="size-4" aria-hidden="true" />
        Rekap tahunan
      </p>
      <h1 class="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Reading <em class="italic text-[var(--color-purple-400)]">Wrapped</em>
      </h1>
      <p class="mt-4 text-lg text-[var(--ui-text-muted)] leading-relaxed">
        Unggah sampul buku yang telah selesai dibaca, lengkapi detailnya, lalu unduh slide siap story. Semua proses berjalan langsung di peramban.
      </p>
    </header>

    <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px] items-start">
      <fieldset :disabled="isExporting" class="m-0 min-w-0 border-0 p-0 disabled:opacity-70 space-y-8">
        <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 sm:p-8 shadow-sm space-y-6">
          <div class="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <label for="wrapped-year" class="text-sm font-medium text-[var(--ui-text-highlighted)]">Tahun Wrapped</label>
              <p class="mt-1 text-sm text-[var(--ui-text-muted)]">Tahun yang tampil di slide pembuka dan penutup.</p>
              <AppSelect id="wrapped-year" :model-value="store.year" :options="yearItems" class="mt-3 w-32" @update:model-value="onYearChange" />
            </div>
            <AppButton variant="outline" class="border-red-200 text-red-600 hover:bg-red-50" :disabled="store.books.length === 0 || store.isProcessing || isExporting" @click="clearOpen = true">
              <AppIcon name="i-lucide-trash-2" class="size-4" />
              Hapus Semua
            </AppButton>
          </div>

          <div class="flex gap-3 rounded-xl bg-[var(--color-purple-50)] border border-[var(--color-purple-200)] p-4">
            <AppIcon name="i-lucide-shield-check" class="mt-0.5 size-5 shrink-0 text-[var(--color-purple-600)]" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-[var(--color-purple-800)]">
              Foto sampul dan data bacaan Anda tidak pernah dikirim ke server. Segarkan halaman untuk menghapus semuanya.
            </p>
          </div>
        </div>

        <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 sm:p-8 shadow-sm">
          <div class="flex items-start justify-between gap-4 mb-6">
            <div>
              <h2 class="text-lg font-semibold">Daftar Buku</h2>
              <p class="mt-1 text-sm text-[var(--ui-text-muted)]">Satu sampul untuk satu buku.</p>
            </div>
            <span class="text-sm tabular-nums text-[var(--ui-text-muted)] bg-[var(--ui-bg-muted)] px-2.5 py-1 rounded-full font-medium">
              {{ store.books.length }} / 50
            </span>
          </div>

          <WrappedBookUploader
            :book-count="store.books.length"
            :processing="store.isProcessing"
            :processed-count="store.processedCount"
            :processing-total="store.processingTotal"
            @files="onFiles"
          />

          <div v-if="store.books.length === 0" class="mt-8 flex flex-col items-center rounded-xl border border-dashed border-[var(--ui-border)] bg-[var(--ui-bg-muted)] py-12 px-6 text-center">
            <AppIcon name="i-lucide-book-open" class="size-8 text-[var(--ui-text-muted)]" aria-hidden="true" />
            <p class="mt-4 font-medium text-[var(--ui-text-highlighted)]">Belum ada buku</p>
            <p class="mt-1 text-sm text-[var(--ui-text-muted)] max-w-sm">Unggah sampul buku yang Anda ingat, lalu isi judul dan detailnya.</p>
          </div>

          <ul v-else class="mt-6 divide-y divide-[var(--ui-border)]">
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
        </div>
      </fieldset>

      <aside class="space-y-6 lg:sticky lg:top-24" aria-label="Preview and download">
        <WrappedSlideCarousel v-model:index="slideIndex" :slides="store.slides" :books="store.books" :stats="store.stats" :year="store.year" />
        <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 shadow-sm">
          <h2 class="text-lg font-semibold mb-4">Ekspor</h2>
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
        </div>
      </aside>
    </div>
  </div>

  <AppDialog :open="clearOpen" title="Hapus semua buku?" @close="clearOpen = false">
    <p class="text-sm text-[var(--ui-text-muted)]">Semua cover dan detail buku di tab ini akan dihapus dan tidak dapat dikembalikan.</p>
    <div class="flex w-full justify-end gap-2 mt-6">
      <AppButton variant="outline" @click="clearOpen = false">Batal</AppButton>
      <AppButton variant="solid" style="background-color: #dc2626" @click="confirmClear">Hapus Semua</AppButton>
    </div>
  </AppDialog>
</template>
