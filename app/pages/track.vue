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
  <div class="space-y-6">
    <div class="text-center space-y-4">
      <h1 class="text-4xl font-bold font-display text-[var(--color-cocoa-900)]">Track Read</h1>
      <p class="text-base text-[var(--ui-text-muted)] max-w-xl mx-auto">
        Tag
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://instagram.com/ukasyaaah"
          class="text-[var(--color-aqua-800)] font-semibold hover:opacity-70 transition-opacity"
          >@ukasyaaah</a
        >
        on social when you share, and bookmark this page so you can come back after every session.
      </p>
      <div class="flex flex-wrap gap-3 justify-center">
        <a
          href="https://github.com/ukasyaaah/readtrail"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--color-aqua-800)] px-4 py-2 text-sm font-semibold text-[var(--color-cocoa-50)] hover:opacity-90 transition-opacity"
        >
          <AppIcon name="i-lucide-github" class="size-4" />
          Star on GitHub
        </a>
      </div>
    </div>

    <div class="flex flex-wrap justify-center gap-3">
      <ReadStatForm />
      <Preview />
    </div>
  </div>
</template>
