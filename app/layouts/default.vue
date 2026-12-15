<script setup lang="ts">
import { BRAND_EXPANSION, BRAND_NAME } from '~/content/brand'

const route = useRoute()
const { isDark, toggleTheme } = useTheme()
const mobileMenuOpen = ref(false)

useHead({
  meta: [
    {
      name: 'theme-color',
      content: () => (isDark.value ? '#050507' : '#e8eef7'),
    },
  ],
})
const menuButton = ref<HTMLButtonElement | null>(null)

const navItems = [
  { label: 'Track Read', to: '/track' },
  { label: 'Highlight', to: '/highlight' },
  { label: 'Wrapped', to: '/wrapped' },
]

function isActive(to: string) {
  return route.path === to
}

function closeMobileMenu(returnFocus = false) {
  mobileMenuOpen.value = false

  if (returnFocus) {
    nextTick(() => menuButton.value?.focus())
  }
}

watch(
  () => route.path,
  () => closeMobileMenu(),
)

onMounted(() => {
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && mobileMenuOpen.value) {
      closeMobileMenu(true)
    }
  }

  window.addEventListener('keydown', closeOnEscape)
  onBeforeUnmount(() => window.removeEventListener('keydown', closeOnEscape))
})
</script>

<template>
  <div class="relative isolate flex min-h-screen flex-col overflow-x-clip">
    <div class="ambient" aria-hidden="true" />

    <a
      href="#konten"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:bg-[var(--color-mist-100)] focus:px-4 focus:py-1.5 focus:text-sm focus:font-semibold focus:text-[var(--color-ink-950)]"
    >
      Lewati ke konten
    </a>

    <header class="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-3">
        <NuxtLink
          to="/"
          class="rounded-lg px-1 py-1 text-[1.35rem] font-extrabold leading-none tracking-[-0.04em] text-[var(--color-mist-100)] transition-opacity hover:opacity-80"
          aria-label="AKSARA, kembali ke beranda"
        >
          {{ BRAND_NAME }}<span class="text-[var(--accent)]">.</span>
        </NuxtLink>

        <nav
          class="glass hidden items-center gap-1 rounded-full p-1.5 md:flex"
          aria-label="Navigasi utama"
        >
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors"
            :class="
              isActive(item.to)
                ? 'bg-[var(--fill-active)] text-[var(--color-mist-100)] shadow-[inset_0_1px_0_var(--specular-inset)]'
                : 'text-[var(--color-mist-500)] hover:bg-[var(--fill-hover)] hover:text-[var(--color-mist-100)]'
            "
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2">
          <p
            class="hidden items-center gap-2 text-xs font-medium text-[var(--color-mist-500)] lg:flex"
          >
            <AppIcon name="i-lucide-shield-check" class="size-4 text-[var(--color-mist-300)]" />
            Data tetap di peramban
          </p>

          <button
            type="button"
            class="glass flex size-11 items-center justify-center rounded-full text-[var(--color-mist-100)] transition-colors hover:text-[var(--accent)]"
            :aria-label="isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'"
            :title="isDark ? 'Mode terang' : 'Mode gelap'"
            @click="toggleTheme"
          >
            <AppIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-5" />
          </button>

          <button
            ref="menuButton"
            type="button"
            class="glass flex size-11 items-center justify-center rounded-full text-[var(--color-mist-100)] md:hidden"
            aria-label="Buka menu navigasi"
            :aria-expanded="mobileMenuOpen"
            aria-controls="menu-mobile"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <AppIcon :name="mobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'" class="size-5" />
          </button>
        </div>
      </div>

      <div
        v-if="mobileMenuOpen"
        id="menu-mobile"
        class="glass-strong mx-auto mt-2 w-full max-w-6xl rounded-3xl p-3 md:hidden"
      >
        <nav class="flex flex-col gap-1" aria-label="Navigasi seluler">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="flex min-h-12 items-center justify-between rounded-2xl px-4 text-base font-semibold"
            :class="
              isActive(item.to)
                ? 'bg-[var(--fill-active)] text-[var(--color-mist-100)]'
                : 'text-[var(--color-mist-500)] hover:bg-[var(--fill-hover)] hover:text-[var(--color-mist-100)]'
            "
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeMobileMenu()"
          >
            {{ item.label }}
            <AppIcon name="i-lucide-chevron-right" class="size-4" />
          </NuxtLink>
        </nav>
        <p
          class="mt-3 flex items-center gap-2 border-t border-[var(--edge)] px-4 pt-3 text-xs text-[var(--color-mist-500)]"
        >
          <AppIcon name="i-lucide-shield-check" class="size-4 shrink-0" />
          Tanpa akun, tanpa server. Data bersih saat tab ditutup.
        </p>
      </div>
    </header>

    <main id="konten" class="flex-1">
      <slot />
    </main>

    <footer class="mt-24 px-4 pb-8 sm:px-6">
      <div class="mx-auto w-full max-w-6xl border-t border-[var(--edge)] pt-8">
        <div class="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div class="max-w-sm">
            <p class="text-lg font-extrabold tracking-[-0.03em]">
              {{ BRAND_NAME }}<span class="text-[var(--accent)]">.</span>
            </p>
            <p
              class="mt-1 text-[10px] font-medium leading-snug tracking-[0.06em] text-[var(--color-mist-600)]"
            >
              {{ BRAND_EXPANSION }}
            </p>
            <p class="mt-2 text-sm leading-relaxed text-[var(--color-mist-500)]">
              Kartu sesi baca dan Reading Wrapped dibuat di peramban Anda. Tidak ada data yang
              dikirim atau disimpan di server.
            </p>
          </div>

          <nav
            class="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm font-semibold text-[var(--color-mist-300)]"
            aria-label="Navigasi footer"
          >
            <NuxtLink to="/track" class="transition-colors hover:text-[var(--color-mist-100)]"
              >Track Read</NuxtLink
            >
            <NuxtLink to="/highlight" class="transition-colors hover:text-[var(--color-mist-100)]"
              >Highlight</NuxtLink
            >
            <NuxtLink to="/wrapped" class="transition-colors hover:text-[var(--color-mist-100)]"
              >Wrapped</NuxtLink
            >
            <a
              href="https://github.com/ukasyaaah/aksara"
              target="_blank"
              rel="noopener noreferrer"
              class="transition-colors hover:text-[var(--color-mist-100)]"
            >
              GitHub
            </a>
          </nav>
        </div>

        <p class="mt-8 text-xs text-[var(--color-mist-600)]">
          AKSARA {{ new Date().getFullYear() }}. Dibuat untuk pembaca yang suka menutup tahun dengan
          rapi.
        </p>
      </div>
    </footer>
  </div>
</template>
