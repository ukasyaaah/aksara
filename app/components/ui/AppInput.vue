<script setup lang="ts">
const model = defineModel<string | number>({ default: '' })
defineProps<{
  id?: string
  name?: string
  type?: string
  placeholder?: string
  disabled?: boolean
  required?: boolean
}>()
</script>

<template>
  <input
    :id="id"
    v-model="model"
    :name="name"
    :type="type ?? 'text'"
    :placeholder="placeholder"
    :disabled="disabled"
    :required="required"
    class="min-h-[44px] w-full rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-sm text-[var(--ui-text-highlighted)] placeholder-[var(--ui-text-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)] disabled:cursor-not-allowed disabled:opacity-60"
  />
</template>
