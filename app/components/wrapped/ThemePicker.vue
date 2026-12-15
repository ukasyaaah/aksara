<script setup lang="ts">
import type { WrappedThemeId } from '~/utils/wrappedTheme'
import { WRAPPED_THEME_LIST } from '~/utils/wrappedTheme'

const props = defineProps<{
  modelValue: WrappedThemeId
}>()

const emit = defineEmits<{
  'update:modelValue': [value: WrappedThemeId]
}>()

const themeIcons: Record<WrappedThemeId, string> = {
  midnight: 'i-lucide-moon',
  horror: 'i-lucide-ghost',
  nature: 'i-lucide-trees',
  batik: 'i-lucide-crown',
}

function selectTheme(id: WrappedThemeId) {
  emit('update:modelValue', id)
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between gap-3">
      <label class="block text-sm font-medium text-[var(--color-mist-300)]">
        Tema visual slide
      </label>
      <span class="text-xs text-[var(--color-mist-500)]">
        Pilih suasana rekap
      </span>
    </div>

    <div
      class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      role="radiogroup"
      aria-label="Pilih tema visual slide Wrapped"
    >
      <button
        v-for="theme in WRAPPED_THEME_LIST"
        :key="theme.id"
        type="button"
        role="radio"
        :aria-checked="modelValue === theme.id"
        :class="[
          'relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-[border-color,background-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]',
          modelValue === theme.id
            ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_8px_24px_-8px_rgba(18,30,58,0.3)]'
            : 'border-[var(--edge)] bg-[var(--fill-subtle)] hover:border-[var(--edge-strong)] hover:bg-[var(--fill-hover)]',
        ]"
        @click="selectTheme(theme.id)"
      >
        <div class="flex items-center justify-between gap-2">
          <AppIcon :name="themeIcons[theme.id]" class="size-5 text-[var(--color-mist-100)]" />

          <div class="flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-2 py-1">
            <span
              v-for="(color, index) in theme.swatches"
              :key="index"
              class="size-2.5 rounded-full border border-white/20"
              :style="{ backgroundColor: color }"
            />
          </div>
        </div>

        <div class="mt-3 space-y-0.5">
          <div class="flex items-center justify-between gap-1.5">
            <p class="text-sm font-bold text-[var(--color-mist-100)]">
              {{ theme.name }}
            </p>
            <AppIcon
              v-if="modelValue === theme.id"
              name="i-lucide-check-circle-2"
              class="size-4 text-[var(--accent)]"
            />
          </div>
          <p class="text-xs leading-snug text-[var(--color-mist-500)]">
            {{ theme.subtitle }}
          </p>
        </div>
      </button>
    </div>
  </div>
</template>
