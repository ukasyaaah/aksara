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
    aria-valuemin="0"
    :aria-valuemax="max ?? 100"
    class="h-1.5 w-full overflow-hidden rounded-full bg-white/10"
  >
    <div
      class="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--color-lens-blue)] to-[var(--color-lens-cyan)] transition-transform duration-300"
      :style="{ transform: `scaleX(${Math.min(1, Math.max(0, modelValue / (max ?? 100)))})` }"
    />
  </div>
</template>
