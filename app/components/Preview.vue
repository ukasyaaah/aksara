<script setup lang="ts">
const { downloadPNG, isGenerating } = useDownloadPng()
const store = useReadStore()
const toast = useToast()
const previewRef = ref<HTMLElement | null>(null)

const timeDisplay = computed(() => {
  const hour = store.time.hour ?? 0
  const minute = store.time.minute ?? 0
  if (hour > 0 && minute > 0) return `${hour}j ${minute}m`
  if (hour > 0) return `${hour}j`
  if (minute > 0) return `${minute}m`
  return '0m'
})

function downloadPNGSafe() {
  if (!previewRef.value) {
    toast.add({
      title: 'Preview tidak tersedia',
      color: 'error',
    })
    return
  }
  downloadPNG(previewRef.value)
}
</script>

<template>
  <div class="space-y-6">
    <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 sm:p-8 shadow-sm">
      <div class="mb-6">
        <h2 class="font-display text-xl font-bold text-[var(--ui-text-highlighted)]">
          Preview
        </h2>
        <p class="mt-1 text-sm text-[var(--ui-text-muted)]">
          Tampilan kartu siap unduh.
        </p>
      </div>

      <div class="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg-muted)] p-2">
      <!-- Horizontal Layout (Sejajar / Menyamping 3 Kolom) -->
      <div
        v-if="store.orientation === 'horizontal'"
        ref="previewRef"
        :class="['p-8 sm:p-10 text-center', store.textColor]"
      >
        <div class="grid grid-cols-3 gap-6 mb-8">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Halaman</p>
            <p class="font-display text-3xl font-bold tracking-tight">{{ store.pages ?? 0 }} <span class="text-sm font-normal">hal</span></p>
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Waktu</p>
            <p class="font-display text-3xl font-bold tracking-tight">{{ timeDisplay }}</p>
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Pace</p>
            <p class="font-display text-3xl font-bold tracking-tight text-[var(--color-purple-500)]">{{ store.pace }}<span class="text-sm font-normal">/hal</span></p>
          </div>
        </div>
        <div v-if="store.title" class="pt-6 border-t border-[var(--ui-border)] flex items-center justify-center gap-3">
          <span class="text-xl">📖</span>
          <p class="font-display text-lg font-semibold">{{ store.title }}</p>
        </div>
      </div>

      <!-- Vertical Layout (Bertumpuk ke bawah) -->
      <div
        v-else
        ref="previewRef"
        :class="['p-8 sm:p-10', store.textColor]"
      >
        <div class="space-y-6 text-center max-w-xs mx-auto">
          <div class="inline-flex size-14 items-center justify-center rounded-2xl bg-[var(--color-purple-100)] text-[var(--color-purple-600)]">
            <span class="text-2xl">📖</span>
          </div>
          <div v-if="store.title">
            <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Judul</p>
            <p class="font-display text-xl font-bold">{{ store.title }}</p>
          </div>
          <div class="space-y-6 pt-2">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Halaman</p>
              <p class="font-display text-3xl font-bold">{{ store.pages ?? 0 }} halaman</p>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Waktu</p>
              <p class="font-display text-3xl font-bold">{{ timeDisplay }}</p>
            </div>
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-[var(--ui-text-muted)] mb-1">Pace</p>
              <p class="font-display text-3xl font-bold text-[var(--color-purple-500)]">{{ store.pace }}/hal</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>

    <AppButton
      variant="solid"
      size="lg"
      class="w-full"
      :disabled="isGenerating"
      @click="downloadPNGSafe"
    >
      <span v-if="isGenerating">Memproses...</span>
      <span v-else>Download Kartu</span>
    </AppButton>
  </div>
</template>
