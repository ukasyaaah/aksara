<script setup lang="ts">
const { toasts, add, remove } = useToast()
provide('toast', { add, remove })
</script>

<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <aside
      aria-label="Notifications"
      class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 pointer-events-none"
      role="region"
    >
      <div
        v-for="t in toasts"
        :key="t.id"
        class="pointer-events-auto flex items-start gap-3 rounded-lg border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4 shadow-lg text-[var(--ui-text-highlighted)]"
        role="status"
        aria-live="polite"
      >
        <AppIcon v-if="t.icon" :name="t.icon" class="size-5 shrink-0" />
        <div class="flex-1 space-y-1">
          <p class="text-sm font-semibold">{{ t.title }}</p>
          <p v-if="t.description" class="text-xs text-[var(--ui-text-muted)]">{{ t.description }}</p>
        </div>
        <button
          type="button"
          class="text-[var(--ui-text-muted)] hover:text-[var(--ui-text-highlighted)] min-h-[32px] min-w-[32px] flex items-center justify-center"
          aria-label="Close notification"
          @click="remove(t.id)"
        >
          ×
        </button>
      </div>
    </aside>
  </div>
</template>
