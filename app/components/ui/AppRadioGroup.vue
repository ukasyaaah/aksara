<script setup lang="ts">
defineProps<{
  modelValue: string | number
  options: Array<{ label: string; value: string | number }>
  name?: string
  legend?: string
}>()

defineEmits<{
  'update:modelValue': [value: string | number]
}>()
</script>

<template>
  <fieldset class="space-y-2 border-0 p-0 m-0">
    <legend v-if="legend" class="text-sm font-medium text-[var(--ui-text-highlighted)]">{{ legend }}</legend>
    <div class="flex flex-wrap gap-3">
      <label
        v-for="opt in options"
        :key="String(opt.value)"
        class="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center gap-2 rounded-md border border-[var(--ui-border)] bg-[var(--ui-bg)] px-3 py-2 text-sm font-medium text-[var(--ui-text-highlighted)] hover:bg-[var(--ui-bg-muted)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--ui-primary)]"
      >
        <input
          type="radio"
          :name="name"
          :value="opt.value"
          :checked="modelValue === opt.value"
          class="accent-[var(--ui-primary)] size-4"
          @change="$emit('update:modelValue', opt.value)"
        />
        <span>{{ opt.label }}</span>
      </label>
    </div>
  </fieldset>
</template>
