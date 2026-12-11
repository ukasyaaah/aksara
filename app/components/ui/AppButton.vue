<script setup lang="ts">
defineProps<{
  type?: 'button' | 'submit' | 'reset'
  variant?: 'solid' | 'outline' | 'soft'
  size?: 'sm' | 'md' | 'lg'
  color?: 'primary' | 'neutral' | 'error'
  disabled?: boolean
}>()
</script>

<template>
  <button
    :type="type ?? 'button'"
    :disabled="disabled"
    class="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-45"
    :class="[
      size === 'sm' ? 'px-3.5 text-xs' : size === 'lg' ? 'min-h-12 px-6 text-base' : '',
      variant === 'solid'
        ? 'btn-primary'
        : variant === 'soft'
          ? 'btn-glass'
          : 'border border-white/12 bg-transparent text-[var(--color-mist-100)] hover:border-white/25 hover:bg-white/[0.06]',
    ]"
  >
    <slot />
  </button>
</template>
