<script setup lang="ts">
export type ToastItem = {
  id: string
  title: string
  description?: string
  color?: 'success' | 'warning' | 'error' | 'info'
}

const toasts = useState<ToastItem[]>('app-toasts', () => []
)

function add(toast: Omit<ToastItem, 'id'>) {
  const id = Math.random().toString(36).substring(2, 9)
  toasts.value.push({ id, ...toast })
  setTimeout(() => {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }, 5000)
}

function remove(id: string) {
  toasts.value = toasts.value.filter((t) => t.id !== id)
}

provide('toast', { add, remove })
</script>

<template>
  <div>
    <slot />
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
