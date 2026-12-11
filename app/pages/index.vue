<script setup lang="ts">
import { content } from '~/content/id'
import { sampleBooks } from '~/content/sample'

useSeoMeta({
  title: 'ReadTrail · Kartu bacaan dan rekap tahunan',
  description: content.hero.subtitle,
})

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div class="space-y-24 py-12 md:py-20">
    <!-- Hero -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <span class="inline-flex items-center gap-2 rounded-full bg-[var(--color-purple-100)] px-3.5 py-1 text-xs font-medium text-[var(--color-purple-700)]">
          Privasi pertama · Peramban saja
        </span>
        <h1 class="mt-6 font-display text-5xl font-bold tracking-tight text-[var(--ui-text-highlighted)] sm:text-7xl">
          {{ content.hero.title1 }}
          <em class="italic text-[var(--color-purple-400)]">{{ content.hero.titleItalic }}</em>
          {{ content.hero.title2 }}
        </h1>
        <p class="mt-6 text-xl leading-relaxed text-[var(--ui-text-muted)]">
          {{ content.hero.subtitle }}
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          <NuxtLink
            to="/track"
            class="inline-flex min-h-12 items-center justify-center rounded-xl bg-[var(--ui-primary)] px-6 text-base font-semibold text-[var(--ui-bg)] transition-all hover:opacity-90"
          >
            {{ content.hero.ctaPrimary }}
          </NuxtLink>
          <NuxtLink
            to="/wrapped"
            class="inline-flex min-h-12 items-center justify-center rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-6 text-base font-semibold text-[var(--ui-text-highlighted)] transition-all hover:bg-[var(--ui-bg-muted)]"
          >
            {{ content.hero.ctaSecondary }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Track Read Section -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="rounded-3xl border border-[var(--ui-border)] bg-[var(--ui-bg-muted)] p-8 md:p-12">
        <div class="max-w-xl">
          <h2 class="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {{ content.trackSection.title }}
          </h2>
          <p class="mt-4 text-lg text-[var(--ui-text-muted)]">
            {{ content.trackSection.subtitle }}
          </p>
          <NuxtLink
            to="/track"
            class="mt-8 inline-flex items-center gap-2 font-semibold text-[var(--color-purple-600)] hover:underline"
          >
            Mulai buat kartu
            <AppIcon name="i-lucide-arrow-right" class="size-4" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Wrapped Section -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
        <div>
          <h2 class="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            {{ content.wrappedSection.title }}
          </h2>
          <p class="mt-3 text-lg text-[var(--ui-text-muted)]">
            {{ content.wrappedSection.subtitle }}
          </p>
        </div>
        <NuxtLink
          to="/wrapped"
          class="mt-4 md:mt-0 inline-flex items-center gap-2 font-semibold text-[var(--color-purple-600)] hover:underline"
        >
          Buat rekap tahunan
          <AppIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div
          v-for="book in sampleBooks"
          :key="book.id"
          class="group rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-bg)] p-4 transition-all hover:shadow-md"
        >
          <div class="aspect-[2/3] overflow-hidden rounded-lg bg-[var(--ui-bg-muted)]">
            <img
              :src="book.cover"
              :alt="`Sampul ${book.title}`"
              width="300"
              height="450"
              loading="lazy"
              class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div class="mt-4">
            <p class="font-display font-semibold truncate">{{ book.title }}</p>
            <p class="text-sm text-[var(--ui-text-muted)] truncate">{{ book.author }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="font-display text-3xl font-bold tracking-tight text-center mb-12 sm:text-4xl">
        {{ content.steps.title }}
      </h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="(step, index) in [content.steps.step1, content.steps.step2, content.steps.step3]"
          :key="step"
          class="rounded-2xl border border-[var(--ui-border)] p-6 bg-[var(--ui-bg)]"
        >
          <span class="font-display text-3xl font-bold text-[var(--color-purple-400)]">0{{ index + 1 }}</span>
          <p class="mt-4 text-base text-[var(--ui-text)] leading-relaxed">{{ step }}</p>
        </div>
      </div>
    </section>

    <!-- Privacy -->
    <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="rounded-3xl bg-[var(--color-purple-50)] border border-[var(--color-purple-200)] p-8 md:p-12 text-center max-w-4xl mx-auto">
        <h2 class="font-display text-3xl font-bold text-[var(--color-purple-900)]">
          {{ content.privacy.title }}
        </h2>
        <p class="mt-4 text-lg text-[var(--color-purple-700)] max-w-2xl mx-auto leading-relaxed">
          {{ content.privacy.text }}
        </p>
      </div>
    </section>
  </div>
</template>
