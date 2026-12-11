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
    class="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
    :class="[
      size === 'sm' ? 'min-h-9 px-3 py-1.5 text-xs' : size === 'lg' ? 'min-h-12 px-6 py-3 text-base' : '',
      variant === 'solid'
        ? 'bg-[var(--ui-primary)] text-[var(--ui-bg)] hover:opacity-90 focus-visible:outline-[var(--ui-primary)]'
        : variant === 'soft'
          ? 'bg-[var(--ui-bg-muted)] text-[var(--ui-text-highlighted)] hover:bg-[var(--ui-bg-accented)] focus-visible:outline-[var(--ui-primary)]'
          : 'border border-[var(--ui-border)] bg-[var(--ui-bg)] text-[var(--ui-text-highlighted)] hover:bg-[var(--ui-bg-muted)] focus-visible:outline-[var(--ui-primary)]',
    ]"
  >
    <slot />
  </button>
</template>
