<script setup lang="ts">
import type { BookPatch } from '~/utils/wrappedStats'
import { useWrappedExport } from '~/composables/useWrappedExport'

useSeoMeta({
  title: 'Reading Wrapped · AKSARA',
  description:
    'Ubah setahun membaca menjadi slide 1080 x 1920 siap bagikan. Semuanya diproses secara privat di peramban Anda.',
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
        title: `${result.added} ${result.added === 1 ? 'sampul' : 'sampul'} ditambahkan`,
        description: 'Lengkapi judul setiap buku untuk membuka unduhan.',
        icon: 'i-lucide-circle-check',
        color: 'success',
      })
    }

    if (result.skippedForLimit > 0) {
      toast.add({
        title: `${result.skippedForLimit} file dilewati`,
        description: 'Satu wrapped menampung maksimal 50 buku.',
        icon: 'i-lucide-circle-alert',
        color: 'warning',
      })
    }

    for (const rejected of result.rejected) {
      toast.add({
        title: `${rejected.name} tidak ditambahkan`,
        description: rejected.reason,
        icon: 'i-lucide-circle-x',
        color: 'error',
      })
    }
  } catch {
    toast.add({
      title: 'Sampul tidak bisa diproses',
      description: 'Coba lagi dengan jumlah file yang lebih sedikit.',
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
    title: 'Semua buku dihapus',
    description: 'Sampul dan detail buku dilepas dari sesi ini.',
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
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <header class="max-w-2xl pb-10 pt-12 sm:pt-16">
      <h1 class="text-[clamp(2.6rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
        Reading Wrapped<span class="text-[var(--accent)]">.</span>
      </h1>
      <p class="mt-5 text-base leading-relaxed text-[var(--color-mist-500)] sm:text-lg">
        Unggah sampul buku, lengkapi detailnya, dan unduh slide 1080 × 1920. Semuanya diproses secara privat di peramban Anda.
      </p>
    </header>

    <div class="grid items-start gap-6 pb-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
      <fieldset :disabled="isExporting" class="m-0 min-w-0 space-y-6 border-0 p-0 disabled:opacity-70">
        <div class="panel space-y-6 rounded-[28px] p-6 sm:p-8">
          <div class="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
            <div>
              <label for="wrapped-year" class="block text-sm font-medium text-[var(--color-mist-300)]">
                Tahun wrapped
              </label>
              <AppSelect
                id="wrapped-year"
                :model-value="store.year"
                :options="yearItems"
                class="mt-2 w-32"
                @update:model-value="onYearChange"
              />
            </div>
            <button
              type="button"
              class="inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-semibold border border-[var(--danger)]/30 bg-[var(--danger-fill-hover)] text-[var(--danger)] transition-colors hover:bg-[var(--danger-fill-hover)]/80 hover:border-[var(--danger)]/60"
              :disabled="store.books.length === 0 || store.isProcessing || isExporting"
              @click="clearOpen = true"
            >
              <AppIcon name="i-lucide-trash-2" class="size-4" />
              Hapus semua
            </button>
          </div>

          <div class="border-t border-[var(--edge)] pt-6">
            <WrappedThemePicker :model-value="store.themeId" @update:model-value="store.setTheme" />
          </div>

          <p class="flex items-start gap-2.5 rounded-2xl border border-[var(--edge)] bg-[var(--fill-subtle)] p-4 text-xs leading-relaxed text-[var(--color-mist-500)] sm:text-sm">
            <AppIcon name="i-lucide-shield-check" class="mt-0.5 size-4 shrink-0 text-[var(--accent)]" />
            Sampul dan detail buku disimpan di memori tab ini. Tidak ada yang diunggah, dan semuanya bersih saat tab ditutup.
          </p>
        </div>

        <div class="panel rounded-[28px] p-6 sm:p-8">
          <WrappedBookUploader
            :book-count="store.books.length"
            :processing="store.isProcessing"
            :processed-count="store.processedCount"
            :processing-total="store.processingTotal"
            @files="onFiles"
          />

          <div
            v-if="store.books.length === 0"
            class="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--edge)] bg-[var(--fill-subtle)] px-6 py-14 text-center"
          >
            <AppIcon
              name="i-lucide-book-open"
              class="size-8 text-[var(--color-mist-500)]"
              aria-hidden="true"
            />
            <p class="mt-5 text-base font-bold">Belum ada buku</p>
            <p class="mt-2 max-w-xs text-sm leading-relaxed text-[var(--color-mist-500)]">
              Unggah sampul untuk memulai. Setiap sampul menjadi satu baris buku dan satu bagian slide.
            </p>
          </div>

          <ul v-else class="mt-8 space-y-4">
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

      <aside class="space-y-4 lg:sticky lg:top-28" aria-label="Pratinjau dan unduhan">
        <WrappedSlideCarousel
          v-model:index="slideIndex"
          :slides="store.slides"
          :books="store.books"
          :stats="store.stats"
          :year="store.year"
          :theme="store.theme"
        />
        <div class="panel rounded-[28px] p-6">
          <WrappedExportBar
            :slide="store.slides[slideIndex]"
            :slides="store.slides"
            :slide-index="slideIndex"
            :books="store.books"
            :stats="store.stats"
            :year="store.year"
            :missing-titles="store.untitledCount"
            :theme="store.theme"
            @focus-empty="focusBookTitle(firstUntitledId)"
          />
        </div>
      </aside>
    </div>
  </div>

  <AppDialog :open="clearOpen" title="Hapus semua buku?" @close="clearOpen = false">
    <p class="text-sm leading-relaxed text-[var(--color-mist-500)]">
      Sampul dan detail buku akan hilang dari sesi ini. Tindakan ini tidak bisa dibatalkan.
    </p>
    <div class="mt-7 flex w-full justify-end gap-3">
      <button type="button" class="btn-glass min-h-11 rounded-xl px-4 text-sm font-semibold" @click="clearOpen = false">
        Batal
      </button>
      <button
        type="button"
        class="inline-flex min-h-11 items-center rounded-xl border border-[var(--danger)] bg-[var(--danger)] px-4 text-sm font-semibold text-[var(--danger-text)] transition-colors hover:bg-[var(--danger-hover)]"
        @click="confirmClear"
      >
        Hapus semua
      </button>
    </div>
  </AppDialog>
</template>
