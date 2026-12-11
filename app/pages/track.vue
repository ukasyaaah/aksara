<script setup lang="ts">
useSeoMeta({
  title: 'Track Read · ReadTrail',
  description:
    'Catat sesi baca, hitung pace per halaman, dan unduh kartu statistik transparan langsung dari peramban.',
})

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <header class="max-w-2xl pb-10 pt-12 sm:pt-16">
      <h1 class="text-[clamp(2.6rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
        Track Read<span class="text-[var(--color-lens-cyan)]">.</span>
      </h1>
      <p class="mt-5 text-base leading-relaxed text-[var(--color-mist-500)] sm:text-lg">
        Satu sesi baca, satu kartu. Isi halaman dan durasi, lalu unduh PNG transparan yang siap ditempel ke story.
      </p>
    </header>

    <div class="grid items-start gap-6 pb-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-8">
      <ReadStatForm />

      <div class="space-y-4 lg:sticky lg:top-28">
        <Preview />
      </div>
    </div>
  </div>
</template>
