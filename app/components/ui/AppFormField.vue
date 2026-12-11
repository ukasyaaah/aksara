<script setup lang="ts">
defineProps<{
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
    <div v-if="label" class="flex items-center justify-between">
      <label :for="id" class="text-sm font-medium text-[var(--ui-text-highlighted)]">
        {{ label }}
        <span v-if="required" class="text-red-600">*</span>
      </label>
      <span v-if="hint" class="text-xs text-[var(--ui-text-muted)]">{{ hint }}</span>
    </div>
    <slot />
    <p v-if="error" class="text-xs text-red-600 font-medium">{{ error }}</p>
  </div>
</template>
