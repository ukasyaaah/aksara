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
      aria-label="Notifikasi"
      class="pointer-events-none fixed inset-x-0 bottom-4 z-50 mx-auto flex w-full max-w-sm flex-col gap-2 px-4"
      role="region"
    >
      <div
        v-for="t in toasts"
        :key="t.id"
        class="glass-strong pointer-events-auto flex items-start gap-3 rounded-2xl p-4"
        role="status"
        aria-live="polite"
      >
        <AppIcon
          v-if="t.icon"
          :name="t.icon"
          class="mt-0.5 size-5 shrink-0"
          :class="
            t.color === 'error'
              ? 'text-[#ff9f9f]'
              : t.color === 'warning'
                ? 'text-[var(--color-lens-amber)]'
                : t.color === 'success'
                  ? 'text-[var(--color-lens-green)]'
                  : 'text-[var(--color-lens-cyan)]'
          "
        />
        <div class="flex-1 space-y-1">
          <p class="text-sm font-semibold text-[var(--color-mist-100)]">{{ t.title }}</p>
          <p v-if="t.description" class="text-xs leading-relaxed text-[var(--color-mist-500)]">
            {{ t.description }}
          </p>
        </div>
        <button
          type="button"
          class="flex size-8 items-center justify-center rounded-lg text-[var(--color-mist-500)] transition-colors hover:bg-white/10 hover:text-[var(--color-mist-100)]"
          aria-label="Tutup notifikasi"
          @click="remove(t.id)"
        >
          <AppIcon name="i-lucide-x" class="size-4" />
        </button>
      </div>
    </aside>
  </div>
</template>
