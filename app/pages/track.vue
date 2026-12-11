<script setup lang="ts">
useSeoMeta({
  title: 'Track Read · ReadTrail',
  description: 'Catat sesi baca. Masukkan halaman, waktu, dan buku yang selesai untuk menghasilkan kartu bacaan bersih.',
})

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
    <header class="text-center max-w-2xl mx-auto">
      <h1 class="font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Track <em class="italic text-[var(--color-purple-400)]">Read</em>
      </h1>
      <p class="mt-4 text-lg text-[var(--ui-text-muted)]">
        Catat sesi baca secara instan. Tanpa perlu daftar, langsung jadi kartu siap bagikan.
      </p>
    </header>

    <div class="grid lg:grid-cols-2 gap-8 items-start">
      <ReadStatForm />
      <Preview />
    </div>

    <div class="text-center pt-10 border-t border-[var(--ui-border)] text-sm text-[var(--ui-text-muted)]">
      Sudah membaca sesuatu yang seru?
      <a href="https://instagram.com/ukasyaaah" target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--color-purple-600)] hover:underline">
        Tag @ukasyaaah
      </a>
      atau berikan
      <a href="https://github.com/ukasyaaah/readtrail" target="_blank" rel="noopener noreferrer" class="font-medium text-[var(--color-purple-600)] hover:underline">
        bintang di GitHub
      </a>.
    </div>
  </div>
</template>
