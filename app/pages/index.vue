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

const chartBars = [18, 26, 14, 34, 22, 40, 30, 48, 24, 36, 44, 20]
</script>

<template>
  <div class="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
    <section class="grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-28">
      <div class="lg:col-span-6">
        <p class="flex items-center gap-2 text-sm font-medium text-[var(--color-mist-500)]">
          <AppIcon name="i-lucide-shield-check" class="size-4 text-[var(--color-mist-300)]" />
          {{ content.hero.eyebrow }}
        </p>

        <h1
          class="mt-6 text-balance text-[clamp(2.65rem,6.4vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-[var(--color-mist-100)]"
        >
          {{ content.hero.title }}
          <span class="text-[var(--color-lens-cyan)]">{{ content.hero.titleAccent }}</span>
        </h1>

        <p class="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-mist-500)] sm:text-lg">
          {{ content.hero.subtitle }}
        </p>

        <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <NuxtLink
            to="/track"
            class="btn-primary inline-flex min-h-12 items-center justify-center rounded-2xl px-6 text-sm font-bold"
          >
            {{ content.hero.ctaPrimary }}
          </NuxtLink>
          <NuxtLink
            to="/wrapped"
            class="btn-glass inline-flex min-h-12 items-center justify-center rounded-2xl px-6 text-sm font-semibold"
          >
            {{ content.hero.ctaSecondary }}
          </NuxtLink>
        </div>

        <p class="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[var(--color-mist-600)]">
          <span v-for="fact in content.hero.facts" :key="fact" class="inline-flex items-center gap-1.5">
            <span class="size-1 rounded-full bg-[var(--color-mist-600)]" aria-hidden="true" />
            {{ fact }}
          </span>
        </p>
      </div>

      <div class="lg:col-span-6">
        <div class="relative mx-auto h-[430px] w-full max-w-[520px] sm:h-[500px]" aria-hidden="true">
          <div
            class="absolute left-0 top-10 w-[172px] -rotate-6 rounded-[26px] border border-white/15 p-4 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] sm:left-4 sm:w-[210px]"
            :style="{
              backgroundImage:
                'radial-gradient(120% 90% at 20% 0%, rgba(255,179,64,0.22), transparent 60%), linear-gradient(160deg, #181820, #0a0a10)',
            }"
          >
            <div class="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.16em] text-white/45">
              <span>ReadTrail</span>
              <span>2026</span>
            </div>
            <p class="mt-8 text-[54px] font-extrabold leading-none tracking-[-0.06em] text-white/90">
              2026
            </p>
            <div class="mt-8 flex h-20 items-end gap-1.5">
              <div
                v-for="(bar, index) in chartBars"
                :key="index"
                class="flex-1 rounded-t-[2px]"
                :class="index === 7 ? 'bg-[var(--color-lens-cyan)]' : 'bg-white/25'"
                :style="{ height: `${bar}px` }"
              />
            </div>
            <p class="mt-3 text-[10px] font-medium text-white/45">Buku per bulan</p>
          </div>

          <div
            class="absolute right-0 top-0 w-[190px] rotate-6 rounded-[26px] border border-white/15 p-3.5 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.95)] sm:right-4 sm:w-[228px]"
            :style="{
              backgroundImage:
                'radial-gradient(110% 80% at 80% 0%, rgba(10,132,255,0.35), transparent 62%), linear-gradient(160deg, #14141c, #08080d)',
            }"
          >
            <div class="mt-1 grid grid-cols-3 gap-1.5">
              <div
                v-for="book in sampleBooks"
                :key="book.id"
                class="aspect-[2/3] overflow-hidden rounded-md border border-white/10"
              >
                <img
                  :src="book.cover"
                  alt=""
                  width="300"
                  height="450"
                  class="h-full w-full object-cover"
                />
              </div>
            </div>
            <p class="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-lens-cyan)]">
              Reading Wrapped
            </p>
            <p class="mt-1 text-xl font-bold leading-tight text-white">The shelf</p>
            <p class="mt-6 text-[10px] font-medium text-white/40">3 dari 12 buku</p>
          </div>

          <div
            class="absolute inset-x-3 bottom-0 rounded-[28px] border border-white/70 bg-[#f4f4f7] p-5 text-[#08080c] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.95)] sm:inset-x-8 sm:p-6"
          >
            <div class="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-black/40">
              <span>Sesi baca</span>
              <span>Contoh</span>
            </div>
            <div class="mt-5 grid grid-cols-3 gap-2 text-center">
              <div>
                <p class="text-[10px] font-medium uppercase tracking-[0.12em] text-black/40">Halaman</p>
                <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]">42</p>
              </div>
              <div class="border-x border-black/10">
                <p class="text-[10px] font-medium uppercase tracking-[0.12em] text-black/40">Waktu</p>
                <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]">1j 10m</p>
              </div>
              <div>
                <p class="text-[10px] font-medium uppercase tracking-[0.12em] text-black/40">Pace</p>
                <p class="mt-1 text-3xl font-extrabold tabular-nums tracking-[-0.04em]">1:40</p>
              </div>
            </div>
            <div class="mt-5 flex items-center justify-between gap-4 border-t border-black/10 pt-3">
              <p class="truncate text-sm font-semibold">Laut Bercerita</p>
              <p class="shrink-0 text-[10px] font-medium text-black/40">per halaman</p>
            </div>
          </div>
        </div>
        <p class="mt-3 text-center text-xs text-[var(--color-mist-600)]">
          Contoh kartu dan slide. Hasil asli mengikuti data Anda.
        </p>
      </div>
    </section>

    <section class="grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
      <div class="lg:col-span-5">
        <p class="text-sm font-semibold text-[var(--color-lens-cyan)]">Track Read</p>
        <h2
          class="mt-4 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.04] tracking-[-0.04em]"
        >
          {{ content.trackSection.title }}
        </h2>
        <p class="mt-5 max-w-md text-base leading-relaxed text-[var(--color-mist-500)]">
          {{ content.trackSection.subtitle }}
        </p>
        <NuxtLink
          to="/track"
          class="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--color-mist-100)] transition-colors hover:text-[var(--color-lens-cyan)]"
        >
          {{ content.trackSection.link }}
          <AppIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </div>

      <div class="lg:col-span-7">
        <div class="panel relative mx-auto max-w-[540px] overflow-hidden rounded-[32px] p-5 sm:p-7" aria-hidden="true">
          <div
            class="pointer-events-none absolute inset-0"
            :style="{
              backgroundImage:
                'radial-gradient(90% 60% at 82% 0%, rgba(10,132,255,0.16), transparent 65%)',
            }"
          />
          <div class="relative">
            <div class="flex items-center justify-between">
              <p class="text-sm font-bold">Statistik sesi</p>
              <p class="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-mist-600)]">Contoh tampilan</p>
            </div>

            <div class="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p class="text-xs font-semibold text-[var(--color-mist-500)]">Halaman dibaca</p>
                <div class="control mt-2 flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold">42</div>
              </div>
              <div>
                <p class="text-xs font-semibold text-[var(--color-mist-500)]">Judul buku</p>
                <div class="control mt-2 flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold">Laut Bercerita</div>
              </div>
              <div>
                <p class="text-xs font-semibold text-[var(--color-mist-500)]">Jam</p>
                <div class="control mt-2 flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold tabular-nums">1</div>
              </div>
              <div>
                <p class="text-xs font-semibold text-[var(--color-mist-500)]">Menit</p>
                <div class="control mt-2 flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold tabular-nums">10</div>
              </div>
            </div>

            <div class="mt-7 rounded-[24px] border border-white/60 bg-[#f4f4f7] p-5 text-[#08080c]">
              <div class="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p class="text-[9px] font-bold uppercase tracking-[0.14em] text-black/40">Halaman</p>
                  <p class="mt-1 text-2xl font-extrabold tabular-nums tracking-[-0.04em]">42</p>
                </div>
                <div class="border-x border-black/10">
                  <p class="text-[9px] font-bold uppercase tracking-[0.14em] text-black/40">Waktu</p>
                  <p class="mt-1 text-2xl font-extrabold tabular-nums tracking-[-0.04em]">1j 10m</p>
                </div>
                <div>
                  <p class="text-[9px] font-bold uppercase tracking-[0.14em] text-black/40">Pace</p>
                  <p class="mt-1 text-2xl font-extrabold tabular-nums tracking-[-0.04em]">1:40</p>
                </div>
              </div>
              <p class="mt-4 border-t border-black/10 pt-3 text-center text-sm font-semibold">Laut Bercerita</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="grid items-center gap-12 py-20 lg:grid-cols-12 lg:py-28">
      <div class="order-2 lg:order-1 lg:col-span-7">
        <div class="relative mx-auto h-[360px] max-w-[560px] sm:h-[420px]" aria-hidden="true">
          <div
            class="absolute left-1/2 top-1 h-[320px] w-[180px] -translate-x-[86%] -rotate-12 rounded-[24px] border border-white/10 p-4 sm:h-[370px] sm:w-[208px]"
            :style="{
              backgroundImage:
                'radial-gradient(100% 70% at 20% 0%, rgba(191,90,242,0.22), transparent 65%), linear-gradient(160deg, #15151d, #08080d)',
            }"
          >
            <p class="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">Top rated</p>
            <div class="mt-4 space-y-3">
              <div v-for="book in sampleBooks.slice(0, 2)" :key="book.id" class="flex items-center gap-2">
                <img :src="book.cover" alt="" width="28" height="42" class="h-[42px] w-7 rounded-sm object-cover" />
                <div class="min-w-0">
                  <p class="truncate text-[9px] font-bold text-white/90">{{ book.title }}</p>
                  <p class="text-[8px] text-white/40">5 dari 5</p>
                </div>
              </div>
            </div>
          </div>

          <div
            class="absolute left-1/2 top-4 z-10 h-[320px] w-[184px] -translate-x-1/2 rotate-2 rounded-[24px] border border-white/15 p-4 shadow-[0_40px_100px_-30px_rgba(0,0,0,1)] sm:h-[380px] sm:w-[212px]"
            :style="{
              backgroundImage:
                'radial-gradient(120% 80% at 80% 0%, rgba(10,132,255,0.32), transparent 62%), linear-gradient(160deg, #14141c, #07070b)',
            }"
          >
            <div class="flex items-center justify-between text-[8px] font-semibold uppercase tracking-[0.16em] text-white/45">
              <span>ReadTrail</span>
              <span>2026</span>
            </div>
            <p class="mt-14 text-[46px] font-extrabold leading-none tracking-[-0.06em] text-white">2026</p>
            <p class="mt-2 text-[10px] font-semibold text-[var(--color-lens-cyan)]">Reading Wrapped</p>
            <div class="mt-10 h-px w-full bg-white/15" />
            <div class="mt-3 flex items-center justify-between text-[8px] font-medium text-white/40">
              <span>Your reading year</span>
              <span>01 / 08</span>
            </div>
          </div>

          <div
            class="absolute left-1/2 top-1 z-20 h-[320px] w-[180px] translate-x-[8%] rotate-12 rounded-[24px] border border-white/10 p-4 sm:h-[370px] sm:w-[208px]"
            :style="{
              backgroundImage:
                'radial-gradient(100% 70% at 80% 0%, rgba(255,179,64,0.2), transparent 65%), linear-gradient(160deg, #17171f, #09090d)',
            }"
          >
            <p class="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">The shelf</p>
            <div class="mt-4 grid grid-cols-2 gap-2">
              <div
                v-for="book in sampleBooks.slice(0, 4)"
                :key="book.id"
                class="aspect-[2/3] overflow-hidden rounded-md border border-white/10"
              >
                <img :src="book.cover" alt="" width="300" height="450" class="h-full w-full object-cover" />
              </div>
            </div>
            <p class="mt-4 text-[9px] font-medium text-white/40">3 buku</p>
          </div>
        </div>
      </div>

      <div class="order-1 lg:order-2 lg:col-span-5">
        <p class="text-sm font-semibold text-[var(--color-lens-cyan)]">Reading Wrapped</p>
        <h2
          class="mt-4 text-balance text-[clamp(1.9rem,3.4vw,2.9rem)] font-extrabold leading-[1.04] tracking-[-0.04em]"
        >
          {{ content.wrappedSection.title }}
        </h2>
        <p class="mt-5 max-w-md text-base leading-relaxed text-[var(--color-mist-500)]">
          {{ content.wrappedSection.subtitle }}
        </p>
        <NuxtLink
          to="/wrapped"
          class="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--color-mist-100)] transition-colors hover:text-[var(--color-lens-cyan)]"
        >
          {{ content.wrappedSection.link }}
          <AppIcon name="i-lucide-arrow-right" class="size-4" />
        </NuxtLink>
      </div>
    </section>

    <section class="py-10 sm:py-14">
      <div class="panel overflow-hidden rounded-[32px] p-8 sm:p-10">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-start">
          <span
            class="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/5 text-[var(--color-lens-cyan)]"
            aria-hidden="true"
          >
            <AppIcon name="i-lucide-lock" class="size-5" />
          </span>
          <div class="max-w-2xl">
            <h2 class="text-xl font-bold tracking-[-0.02em] sm:text-2xl">{{ content.privacy.title }}</h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--color-mist-500)] sm:text-base">
              {{ content.privacy.text }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 text-center sm:py-28">
      <h2 class="mx-auto max-w-2xl text-balance text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.05em]">
        {{ content.finalCta.title }}
      </h2>
      <p class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-mist-500)]">
        {{ content.finalCta.subtitle }}
      </p>
      <div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
        <NuxtLink
          to="/track"
          class="btn-primary inline-flex min-h-12 items-center justify-center rounded-2xl px-6 text-sm font-bold"
        >
          {{ content.hero.ctaPrimary }}
        </NuxtLink>
        <NuxtLink
          to="/wrapped"
          class="btn-glass inline-flex min-h-12 items-center justify-center rounded-2xl px-6 text-sm font-semibold"
        >
          {{ content.hero.ctaSecondary }}
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
