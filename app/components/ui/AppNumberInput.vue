<script setup lang="ts">
const model = defineModel<number | null>({ default: null })
defineProps<{
  id?: string
  name?: string
  min?: number
  max?: number
  placeholder?: string
  disabled?: boolean
}>()
</script>

<template>
  <input
    :id="id"
    v-model.number="model"
    type="number"
    inputmode="numeric"
    :min="min"
    :max="max"
    :placeholder="placeholder"
    :disabled="disabled"
    :aria-label="placeholder"
    class="control min-h-11 w-full rounded-xl px-3.5 py-2 text-sm font-medium tabular-nums text-[var(--color-mist-100)] placeholder:text-[var(--color-mist-600)] disabled:opacity-50"
  />
</template>
