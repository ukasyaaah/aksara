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
  <div class="space-y-12 md:space-y-16 lg:space-y-20">
    <!-- Hero -->
    <section class="relative overflow-hidden">
      <div class="absolute inset-0 z-0 flex">
        <div
          v-for="i in 8"
          :key="i"
          class="flex-1"
          :style="{
            backgroundColor: i % 2 === 1 ? 'var(--color-aqua-400)' : 'transparent',
          }"
        />
      </div>
      <div class="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-16 lg:py-24">
        <div class="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <h1 class="text-6xl md:text-8xl lg:text-[10rem] font-bold font-display leading-[0.9] tracking-tight">
              {{ content.hero.title1 }}
              <em class="italic">{{ content.hero.titleItalic }}</em>
              {{ content.hero.title2 }}
            </h1>
            <p class="mt-6 text-lg text-[var(--ui-text-muted)] max-w-xl">
              {{ content.hero.subtitle }}
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink
                to="/track"
                class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[var(--color-aqua-800)] px-6 py-3 text-base font-semibold text-[var(--color-cocoa-50)] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-aqua-800)]"
              >
                {{ content.hero.ctaPrimary }}
              </NuxtLink>
              <NuxtLink
                to="/wrapped"
                class="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-[var(--color-aqua-800)] bg-transparent px-6 py-3 text-base font-semibold text-[var(--color-aqua-800)] hover:bg-[var(--color-aqua-800)] hover:text-[var(--color-cocoa-50)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-aqua-800)]"
              >
                {{ content.hero.ctaSecondary }}
              </NuxtLink>
            </div>
          </div>
          <div class="hidden md:block relative">
            <!-- Slide stack placeholder -->
            <div class="relative">
              <div class="absolute -top-8 -left-8 w-full h-full bg-[var(--color-aqua-400)] rounded-lg -rotate-6" />
              <div class="absolute top-4 left-4 w-full h-full bg-[var(--color-cocoa-200)] rounded-lg rotate-3" />
              <div class="relative bg-[var(--color-cocoa-50)] rounded-lg border border-[var(--color-cocoa-200)] p-4">
                <div class="aspect-[9/16] flex items-center justify-center text-[var(--color-cocoa-400)] font-display text-xl">
                  Slide stack preview
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Track Read -->
    <section class="max-w-6xl mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold font-display text-[var(--color-cocoa-900)] text-center mb-4">
        {{ content.trackSection.title }}
      </h2>
      <p class="text-center text-[var(--ui-text-muted)] max-w-2xl mx-auto mb-8">
        {{ content.trackSection.subtitle }}
      </p>
      <div class="bg-[var(--color-cocoa-50)] rounded-xl border border-[var(--color-cocoa-200)] p-6 md:p-8">
        <ReadStatForm />
      </div>
    </section>

    <!-- Wrapped -->
    <section class="max-w-6xl mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold font-display text-[var(--color-cocoa-900)] text-center mb-4">
        {{ content.wrappedSection.title }}
      </h2>
      <p class="text-center text-[var(--ui-text-muted)] max-w-2xl mx-auto mb-8">
        {{ content.wrappedSection.subtitle }}
      </p>
      <!-- Horizontal scroll -->
      <div class="overflow-x-auto snap-x snap-mandatory flex gap-6 py-4 px-2">
        <div
          v-for="book in sampleBooks"
          :key="book.id"
          class="flex-shrink-0 w-64 snap-center"
        >
          <img
            :src="book.cover"
            :alt="`Sampul ${book.title}`"
            width="256"
            height="384"
            loading="lazy"
            class="aspect-[2/3] w-full rounded-md border border-[var(--color-cocoa-300)] object-cover"
          />
          <p class="mt-3 font-medium text-[var(--color-cocoa-900)] truncate">{{ book.title }}</p>
          <p class="text-sm text-[var(--ui-text-muted)]">{{ book.author }}</p>
        </div>
      </div>
    </section>

    <!-- Steps -->
    <section class="max-w-6xl mx-auto px-4">
      <h2 class="text-4xl md:text-5xl font-bold font-display text-[var(--color-cocoa-900)] text-center mb-8">
        {{ content.steps.title }}
      </h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div v-for="(step, index) in [content.steps.step1, content.steps.step2, content.steps.step3]" :key="step">
          <div class="text-4xl font-bold font-display text-[var(--color-aqua-800)] mb-2">0{{ index + 1 }}</div>
          <p class="text-[var(--ui-text-muted)]">{{ step }}</p>
        </div>
      </div>
    </section>

    <!-- Privacy -->
    <section class="bg-[var(--color-cocoa-900)] text-[var(--color-cocoa-50)] py-12">
      <div class="max-w-6xl mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-4xl font-bold font-display mb-4">{{ content.privacy.title }}</h2>
        <p class="max-w-2xl mx-auto text-lg">{{ content.privacy.text }}</p>
      </div>
    </section>
  </div>
</template>
