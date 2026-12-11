<script setup lang="ts">
defineProps<{
  modelValue: string | number
  options: Array<{ label: string; value: string | number }>
  id?: string
  name?: string
  disabled?: boolean
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <select
    :id="id"
    :name="name"
    :disabled="disabled"
    :value="modelValue"
    class="control min-h-11 w-full cursor-pointer rounded-xl px-3.5 py-2 text-sm font-medium text-[var(--color-mist-100)] disabled:opacity-50"
    @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-if="placeholder" value="" disabled selected class="bg-[var(--color-ink-800)]">
      {{ placeholder }}
    </option>
    <option
      v-for="opt in options"
      :key="String(opt.value)"
      :value="opt.value"
      class="bg-[var(--color-ink-800)] text-[var(--color-mist-100)]"
    >
      {{ opt.label }}
    </option>
  </select>
</template>
