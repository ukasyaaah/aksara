<script setup lang="ts">
import type { SelectItem } from '@nuxt/ui'
import type { Book, BookPatch } from '~/utils/wrappedStats'
import { MONTH_NAMES } from '~/utils/wrappedStats'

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

const monthItems: SelectItem[] = [
  { label: 'Not set', value: 0 },
  ...MONTH_NAMES.map((label, index) => ({ label, value: index + 1 })),
]

const titleError = computed(() => {
  if (!titleTouched.value) {
    return undefined
  }

  if (props.book.title.trim().length === 0) {
    return 'Title is required'
  }

  return undefined
})

const pagesError = computed(() => {
  if (!pagesTouched.value || props.book.pages === undefined) {
    return undefined
  }

  if (!Number.isInteger(props.book.pages) || props.book.pages < 1 || props.book.pages > 9999) {
    return 'Use a whole number from 1 to 9999'
  }

  return undefined
})

const coverAlt = computed(() => {
  const title = props.book.title.trim()
  return title ? `Cover of ${title}` : `Cover ${props.index + 1}`
})

function updateTitle(value: string) {
  emit('update', { title: value })
}

function onTitleBlur() {
  titleTouched.value = true
  const title = props.book.title.trim()

  if (title !== props.book.title) {
    emit('update', { title })
  }
}

function onAuthorInput(value: string | number | null) {
  emit('update', { author: value === null || value === '' ? undefined : String(value) })
}

function onAuthorBlur() {
  const author = props.book.author?.trim() ?? ''
  emit('update', { author: author || undefined })
}

function setRating(value: 1 | 2 | 3 | 4 | 5) {
  emit('update', { rating: props.book.rating === value ? undefined : value })
}

function onMonthChange(value: unknown) {
  const month = typeof value === 'number' ? value : 0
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
  <li :id="`wrapped-book-${book.id}`" class="py-5">
    <div class="grid grid-cols-[68px_minmax(0,1fr)] gap-4 sm:grid-cols-[88px_minmax(0,1fr)]">
      <div class="space-y-2">
        <img
          :src="book.cover"
          :alt="coverAlt"
          width="88"
          height="132"
          loading="lazy"
          decoding="async"
          class="aspect-[2/3] w-full rounded border border-default object-cover"
        />
      </div>

      <div class="min-w-0 space-y-3">
        <div class="flex min-h-8 items-center justify-between gap-3">
          <p class="text-xs font-semibold text-muted">Book {{ index + 1 }}</p>
          <UButton
            color="error"
            variant="ghost"
            size="sm"
            icon="i-lucide-trash-2"
            :aria-label="`Remove ${book.title.trim() || `book ${index + 1}`}`"
            @click="emit('remove')"
          />
        </div>

        <UFormField label="Title" :error="titleError" required>
          <UInput
            :model-value="book.title"
            maxlength="120"
            placeholder="Book title"
            class="w-full"
            data-wrapped-title
            @update:model-value="updateTitle"
            @blur="onTitleBlur"
            @keydown.enter.prevent="emit('focus-next')"
          />
        </UFormField>

        <UFormField label="Author" hint="Optional">
          <UInput
            :model-value="book.author ?? ''"
            maxlength="80"
            placeholder="Author name"
            class="w-full"
            @update:model-value="onAuthorInput"
            @blur="onAuthorBlur"
          />
        </UFormField>
      </div>
    </div>

    <div
      class="mt-4 grid gap-3 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)_minmax(0,0.85fr)] sm:pl-[104px]"
    >
      <div role="group" aria-label="Rating">
        <p class="mb-1.5 text-sm font-medium text-default">
          Rating
          <span class="font-normal text-muted">Optional</span>
        </p>
        <div class="flex">
          <button
            v-for="value in ratingValues"
            :key="value"
            type="button"
            class="flex size-11 items-center justify-center rounded-md transition-colors hover:bg-elevated hover:text-highlighted active:bg-elevated"
            :class="book.rating && value <= book.rating ? 'text-primary' : 'text-muted'"
            :aria-label="`Rate ${value} ${value === 1 ? 'star' : 'stars'}`"
            :aria-pressed="book.rating === value"
            @click="setRating(value)"
          >
            <WrappedStarIcon
              :filled="Boolean(book.rating && value <= book.rating)"
              size-class="size-5"
            />
          </button>
        </div>
        <p class="mt-1 text-xs text-muted">
          {{ book.rating ? `${book.rating} of 5` : 'Not rated' }}
        </p>
      </div>

      <UFormField label="Finished" hint="Optional">
        <USelect
          :model-value="book.month ?? 0"
          :items="monthItems"
          class="w-full"
          placeholder="Month"
          @update:model-value="onMonthChange"
        />
      </UFormField>

      <UFormField label="Pages" hint="Optional" :error="pagesError">
        <UInputNumber
          :model-value="book.pages"
          :min="1"
          :max="9999"
          :step="1"
          step-snapping
          :format-options="{ maximumFractionDigits: 0 }"
          placeholder="Pages"
          class="w-full"
          @update:model-value="onPagesChange"
          @blur="onPagesBlur"
        />
      </UFormField>
    </div>
  </li>
</template>
