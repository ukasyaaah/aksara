<script setup lang="ts">
const props = defineProps<{
  label?: string
  name?: string
  hint?: string
  error?: string
  required?: boolean
  id?: string
}>()
</script>

<template>
  <div class="space-y-1.5">
    <div v-if="label" class="flex items-center justify-between gap-3">
      <label :for="id" class="text-sm font-medium text-[var(--color-mist-100)]">
        {{ label }}
        <span v-if="required" class="text-[var(--danger)]">*</span>
      </label>
      <span v-if="hint" class="text-xs text-[var(--color-mist-600)]">{{ hint }}</span>
    </div>
    <slot />
    <p v-if="error" class="flex items-center gap-1.5 text-xs font-medium text-[var(--danger)]">
      <AppIcon name="i-lucide-circle-alert" class="size-3.5 shrink-0" />
      {{ error }}
    </p>
  </div>
</template>
