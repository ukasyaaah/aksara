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
    :min="min"
    :max="max"
    :placeholder="placeholder"
    :disabled="disabled"
    class="min-h-[44px] w-full rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-sm text-[var(--ui-text-highlighted)] placeholder-[var(--ui-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)] disabled:cursor-not-allowed disabled:opacity-60 tabular-nums"
  />
</template>
