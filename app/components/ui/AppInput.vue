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
    :aria-label="placeholder"
    class="control min-h-11 w-full rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--color-mist-100)] placeholder:text-[var(--color-mist-600)] disabled:opacity-50"
  />
</template>
