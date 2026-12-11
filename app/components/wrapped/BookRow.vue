<script setup lang="ts">
import type { Book, BookPatch } from '~/utils/wrappedStats'

const props = defineProps<{
  book: Book
  index: number
}>()

const emit = defineEmits<{
  update: [patch: BookPatch]
  remove: []
  'focus-next': []
}>()

const titleTouched = ref(false)
const pagesTouched = ref(false)
const ratingValues = [1, 2, 3, 4, 5] as const

const MONTH_NAMES_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const

const monthItems = [
  { label: 'Belum diisi', value: 0 },
  ...MONTH_NAMES_ID.map((label, index) => ({ label, value: index + 1 })),
]

const titleId = useId()
const authorId = useId()
const monthId = useId()
const pagesId = useId()

const titleError = computed(() => {
  if (!titleTouched.value) {
    return undefined
  }

  if (props.book.title.trim().length === 0) {
    return 'Judul wajib diisi'
  }

  return undefined
})

const pagesError = computed(() => {
  if (!pagesTouched.value || props.book.pages === undefined) {
    return undefined
  }

  if (!Number.isInteger(props.book.pages) || props.book.pages < 1 || props.book.pages > 9999) {
    return 'Gunakan angka bulat dari 1 sampai 9999'
  }

  return undefined
})

const coverAlt = computed(() => {
  const title = props.book.title.trim()
  return title ? `Sampul ${title}` : `Sampul buku ${props.index + 1}`
})

function updateTitle(value: string | number) {
  emit('update', { title: String(value) })
}

function onTitleBlur() {
  titleTouched.value = true
  const title = props.book.title.trim()

  if (title !== props.book.title) {
    emit('update', { title })
  }
}

function onAuthorInput(value: string | number) {
  emit('update', { author: value === '' ? undefined : String(value) })
}

function onAuthorBlur() {
  const author = props.book.author?.trim() ?? ''
  emit('update', { author: author || undefined })
}

function setRating(value: 1 | 2 | 3 | 4 | 5) {
  emit('update', { rating: props.book.rating === value ? undefined : value })
}

function onMonthChange(value: string | number) {
  const month = Number(value)
  emit('update', { month: month === 0 ? undefined : month })
}

function onPagesChange(value: number | null) {
  emit('update', { pages: value ?? undefined })
}

function onPagesBlur() {
  pagesTouched.value = true

  if (props.book.pages !== undefined && Number.isInteger(props.book.pages)) {
    emit('update', {
      pages: Math.min(9999, Math.max(1, props.book.pages)),
    })
  }
}
</script>

<template>
  <li
    :id="`wrapped-book-${book.id}`"
    class="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
  >
    <div class="grid grid-cols-[68px_minmax(0,1fr)] gap-4 sm:grid-cols-[88px_minmax(0,1fr)]">
      <div>
        <img
          :src="book.cover"
          :alt="coverAlt"
          width="88"
          height="132"
          loading="lazy"
          decoding="async"
          class="aspect-[2/3] w-full rounded-lg border border-white/12 object-cover"
        />
      </div>

      <div class="min-w-0 space-y-3">
        <div class="flex min-h-8 items-center justify-between gap-3">
          <p class="text-xs font-semibold text-[var(--color-mist-500)]">Buku {{ index + 1 }}</p>
          <button
            type="button"
            class="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#ff9f9f] transition-colors hover:border-[#ff6b6b]/40 hover:bg-[#c92a2a]/20"
            :aria-label="`Hapus ${book.title.trim() || `buku ${index + 1}`}`"
            @click="emit('remove')"
          >
            <AppIcon name="i-lucide-trash-2" class="size-4" />
          </button>
        </div>

        <AppFormField :id="titleId" label="Judul" :error="titleError" required>
          <AppInput
            :id="titleId"
            :model-value="book.title"
            maxlength="120"
            placeholder="Judul buku"
            data-wrapped-title
            @update:model-value="updateTitle"
            @blur="onTitleBlur"
            @keydown.enter.prevent="emit('focus-next')"
          />
        </AppFormField>

        <AppFormField :id="authorId" label="Penulis" hint="Opsional">
          <AppInput
            :id="authorId"
            :model-value="book.author ?? ''"
            maxlength="80"
            placeholder="Nama penulis"
            @update:model-value="onAuthorInput"
            @blur="onAuthorBlur"
          />
        </AppFormField>
      </div>
    </div>

    <div
      class="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,0.8fr)] sm:pl-[104px]"
    >
      <div role="group" aria-label="Rating">
        <p class="mb-1.5 text-sm font-medium text-[var(--color-mist-100)]">
          Rating
          <span class="font-normal text-[var(--color-mist-600)]">Opsional</span>
        </p>
        <div class="flex">
          <button
            v-for="value in ratingValues"
            :key="value"
            type="button"
            class="flex size-11 items-center justify-center rounded-xl transition-colors hover:bg-white/[0.06] hover:text-[var(--color-mist-100)]"
            :class="
              book.rating && value <= book.rating
                ? 'text-[var(--color-lens-cyan)]'
                : 'text-[var(--color-mist-600)]'
            "
            :aria-label="`Beri ${value} bintang`"
            :aria-pressed="book.rating === value"
            @click="setRating(value)"
          >
            <WrappedStarIcon
              :filled="Boolean(book.rating && value <= book.rating)"
              size-class="size-5"
            />
          </button>
        </div>
        <p class="mt-1 text-xs text-[var(--color-mist-600)]">
          {{ book.rating ? `${book.rating} dari 5` : 'Belum dinilai' }}
        </p>
      </div>

      <AppFormField :id="monthId" label="Selesai" hint="Opsional">
        <AppSelect
          :id="monthId"
          :model-value="book.month ?? 0"
          :options="monthItems"
          @update:model-value="onMonthChange"
        />
      </AppFormField>

      <AppFormField :id="pagesId" label="Halaman" hint="Opsional" :error="pagesError">
        <AppNumberInput
          :id="pagesId"
          :model-value="book.pages"
          :min="1"
          :max="9999"
          placeholder="Halaman"
          @update:model-value="onPagesChange"
          @blur="onPagesBlur"
        />
      </AppFormField>
    </div>
  </li>
</template>
