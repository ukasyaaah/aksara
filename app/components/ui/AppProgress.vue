<script setup lang="ts">
defineProps<{
  modelValue: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div
    role="progressbar"
    :aria-valuenow="modelValue"
    :aria-valuemax="max ?? 100"
    class="w-full bg-[var(--ui-bg-accented)] rounded-full overflow-hidden h-2"
  >
    <div
      class="bg-[var(--ui-primary)] h-full transition-all duration-300 rounded-full"
      :style="{ width: `${Math.min(100, Math.max(0, (modelValue / (max ?? 100)) * 100))}%` }"
    />
  </div>
</template>
