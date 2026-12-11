<script setup lang="ts">
const store = useReadStore()
</script>

<template>
  <div class="panel rounded-[28px] p-6 sm:p-8">
    <div class="mb-7 flex items-start justify-between gap-4">
      <div>
        <h2 class="text-lg font-bold tracking-[-0.02em]">Statistik sesi</h2>
        <p class="mt-1 text-sm text-[var(--color-mist-500)]">Isi detail sesi baca terakhir Anda.</p>
      </div>
      <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-mist-500)]">
        Langkah 1
      </span>
    </div>

    <div class="space-y-5">
      <div class="space-y-2">
        <label for="pages" class="block text-sm font-medium text-[var(--color-mist-300)]">
          Halaman dibaca
        </label>
        <AppNumberInput id="pages" v-model="store.pages" placeholder="Contoh: 42" :min="0" required />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="space-y-2">
          <label for="hour" class="block text-sm font-medium text-[var(--color-mist-300)]">Jam</label>
          <AppNumberInput id="hour" v-model="store.time.hour" placeholder="0" :min="0" />
        </div>
        <div class="space-y-2">
          <label for="minute" class="block text-sm font-medium text-[var(--color-mist-300)]">Menit</label>
          <AppNumberInput id="minute" v-model="store.time.minute" placeholder="45" :min="0" />
        </div>
      </div>

      <div class="space-y-2">
        <label for="title" class="block text-sm font-medium text-[var(--color-mist-300)]">
          Judul buku <span class="font-normal text-[var(--color-mist-600)]">(opsional)</span>
        </label>
        <AppInput id="title" v-model="store.title" placeholder="Contoh: Laut Bercerita" />
      </div>
    </div>

    <div class="mt-8 space-y-5 border-t border-white/10 pt-6">
      <AppRadioGroup
        :model-value="store.textColor"
        :options="[
          { label: 'Teks putih', value: 'text-white' },
          { label: 'Teks hitam', value: 'text-black' },
        ]"
        legend="Warna teks"
        @update:model-value="(value: string | number) => store.setTextColor(value as 'text-black' | 'text-white')"
      />
      <AppRadioGroup
        v-model="store.orientation"
        :options="[
          { label: 'Horizontal', value: 'horizontal' },
          { label: 'Vertikal', value: 'vertical' },
        ]"
        legend="Orientasi kartu"
      />
    </div>
  </div>
</template>
