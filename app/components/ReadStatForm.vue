<script setup lang="ts">
const store = useReadStore()
</script>

<template>
  <div class="rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-6 sm:p-8 shadow-sm">
    <div class="mb-6">
      <h2 class="font-display text-xl font-bold text-[var(--ui-text-highlighted)]">
        Statistik Baca
      </h2>
      <p class="mt-1 text-sm text-[var(--ui-text-muted)]">
        Isi data sesi baca Anda.
      </p>
    </div>

    <div class="space-y-5">
      <div class="space-y-2">
        <label for="pages" class="block text-sm font-medium text-[var(--ui-text-highlighted)]">
          Halaman Dibaca
        </label>
        <AppNumberInput
          id="pages"
          v-model="store.pages"
          placeholder="Contoh: 120"
          :min="0"
          required
          class="w-full"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div class="space-y-2">
          <label for="hour" class="block text-sm font-medium text-[var(--ui-text-highlighted)]">
            Jam
          </label>
          <AppNumberInput
            id="hour"
            v-model="store.time.hour"
            placeholder="0"
            :min="0"
            class="w-full"
          />
        </div>
        <div class="space-y-2">
          <label for="minute" class="block text-sm font-medium text-[var(--ui-text-highlighted)]">
            Menit
          </label>
          <AppNumberInput
            id="minute"
            v-model="store.time.minute"
            placeholder="45"
            :min="0"
            class="w-full"
          />
        </div>
      </div>

      <div class="space-y-2">
        <label for="title" class="block text-sm font-medium text-[var(--ui-text-highlighted)]">
          Judul Buku (opsional)
        </label>
        <AppInput
          id="title"
          v-model="store.title"
          placeholder="Contoh: Laut Bercerita"
          class="w-full"
        />
      </div>
    </div>

    <hr class="my-6 border-[var(--ui-border)]">

    <div class="space-y-5">
      <AppRadioGroup
        :model-value="store.textColor"
        :options="[
          { label: 'Teks putih', value: 'text-white' },
          { label: 'Teks hitam', value: 'text-black' },
        ]"
        legend="Warna teks"
        @update:model-value="(val: string | number) => store.setTextColor(val as 'text-black' | 'text-white')"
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
