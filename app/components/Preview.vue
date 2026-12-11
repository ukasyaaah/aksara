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

const paceAccent = computed(() =>
  store.textColor === 'text-black' ? 'text-[#0066cc]' : 'text-[var(--color-lens-cyan)]',
)

const previewSurface = computed(() =>
  store.textColor === 'text-black' ? 'bg-[#e9e9ee]' : 'bg-[#0d0d12]',
)

function downloadPNGSafe() {
  if (!previewRef.value) {
    toast.add({
      title: 'Pratinjau belum siap',
      description: 'Coba lagi setelah kartu tampil.',
      icon: 'i-lucide-circle-alert',
      color: 'error',
    })
    return
  }

  downloadPNG(previewRef.value)
}
</script>

<template>
  <div class="space-y-4">
    <div class="panel rounded-[28px] p-6">
      <div class="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 class="text-lg font-bold tracking-[-0.02em]">Pratinjau kartu</h2>
          <p class="mt-1 text-sm text-[var(--color-mist-500)]">Latar transparan saat diunduh.</p>
        </div>
        <span class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-mist-500)]">
          <AppIcon name="i-lucide-check" class="size-3" />
          PNG
        </span>
      </div>

      <div class="overflow-hidden rounded-2xl border border-white/10 p-3" :class="previewSurface">
        <div class="checkerboard rounded-xl" :class="previewSurface">
          <div
            v-if="store.orientation === 'horizontal'"
            ref="previewRef"
            :class="['rounded-xl px-4 py-7 text-center sm:px-6', store.textColor]"
          >
            <div class="grid grid-cols-3 gap-2">
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Halaman</p>
                <p class="mt-2 text-2xl font-extrabold tabular-nums tracking-[-0.04em] sm:text-3xl">
                  {{ store.pages ?? 0 }}
                </p>
              </div>
              <div class="border-x border-current/15">
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Waktu</p>
                <p class="mt-2 text-2xl font-extrabold tabular-nums tracking-[-0.04em] sm:text-3xl">
                  {{ timeDisplay }}
                </p>
              </div>
              <div>
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Pace</p>
                <p class="mt-2 text-2xl font-extrabold tabular-nums tracking-[-0.04em] sm:text-3xl" :class="paceAccent">
                  {{ store.pace }}
                </p>
              </div>
            </div>
            <div v-if="store.title" class="mt-5 border-t border-current/15 pt-4">
              <p class="truncate text-sm font-semibold">{{ store.title }}</p>
            </div>
          </div>

          <div
            v-else
            ref="previewRef"
            :class="['rounded-xl px-6 py-8 text-center', store.textColor]"
          >
            <div class="mx-auto max-w-[220px] space-y-7">
              <div v-if="store.title">
                <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Buku</p>
                <p class="mt-2 text-base font-bold leading-snug">{{ store.title }}</p>
              </div>
              <div class="space-y-5">
                <div>
                  <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Halaman</p>
                  <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]">{{ store.pages ?? 0 }}</p>
                </div>
                <div>
                  <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Waktu</p>
                  <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]">{{ timeDisplay }}</p>
                </div>
                <div>
                  <p class="text-[10px] font-semibold uppercase tracking-[0.12em] opacity-50">Pace</p>
                  <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]" :class="paceAccent">{{ store.pace }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p class="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[var(--color-mist-600)]">
        <AppIcon name="i-lucide-info" class="mt-0.5 size-3.5 shrink-0" />
        Kartu mengikuti warna teks dan orientasi yang Anda pilih. Unduhan berukuran 2x untuk hasil tajam di layar retina.
      </p>
    </div>

    <button
      type="button"
      class="btn-primary inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold disabled:opacity-45"
      :disabled="isGenerating"
      @click="downloadPNGSafe"
    >
      <AppIcon :name="isGenerating ? 'i-lucide-loader-circle' : 'i-lucide-download'" :class="['size-4', isGenerating ? 'animate-spin' : '']" />
      {{ isGenerating ? 'Membuat PNG...' : 'Unduh kartu PNG' }}
    </button>
  </div>
</template>
