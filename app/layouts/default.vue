<script setup lang="ts">
import { BRAND_NAME } from '~/content/brand'

const route = useRoute()
const mobileMenuOpen = ref(false)
const { isDark, toggleTheme } = useTheme()

const navItems = [
  { label: 'Track Read', to: '/track' },
  { label: 'Wrapped', to: '/wrapped' },
]

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

function isActive(to: string) {
  return route.path === to
}

onMounted(() => {
  const closeOnEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && mobileMenuOpen.value) {
      mobileMenuOpen.value = false
    }
  }
  window.addEventListener('keydown', closeOnEscape)
  onBeforeUnmount(() => window.removeEventListener('keydown', closeOnEscape))
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-[var(--ui-bg)] text-[var(--ui-text-highlighted)]">
    <header class="sticky top-0 z-40 border-b border-[var(--ui-border)] bg-[var(--ui-bg)]/90 backdrop-blur-md">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NuxtLink
          to="/"
          class="font-display text-2xl font-bold tracking-tight text-[var(--ui-text-highlighted)]"
          aria-label="ReadTrail home"
        >
          {{ BRAND_NAME }}
        </NuxtLink>

        <nav class="hidden items-center gap-8 md:flex" aria-label="Primary">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="text-sm font-semibold transition-colors"
            :class="
              isActive(item.to)
                ? 'text-[var(--color-purple-600)]'
                : 'text-[var(--ui-text)] hover:text-[var(--ui-text-highlighted)]'
            "
            :aria-current="isActive(item.to) ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>

          <NuxtLink
            to="/wrapped"
            class="inline-flex min-h-10 items-center justify-center rounded-lg bg-[var(--ui-primary)] px-4 text-sm font-semibold text-[var(--ui-bg)] transition-opacity hover:opacity-90"
          >
            Buat Wrapped
          </NuxtLink>

          <button
            type="button"
            class="flex size-10 items-center justify-center rounded-lg bg-[var(--ui-bg-muted)] text-[var(--ui-text)] transition-colors hover:bg-[var(--ui-bg-accented)]"
            aria-label="Toggle theme"
            @click="toggleTheme"
          >
            <AppIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-4" />
          </button>
        </nav>

        <div class="flex items-center gap-2 md:hidden">
          <button
            type="button"
            class="flex size-10 items-center justify-center rounded-lg bg-[var(--ui-bg-muted)] text-[var(--ui-text)]"
            aria-label="Toggle theme"
            @click="toggleTheme"
          >
            <AppIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-4" />
          </button>
          <button
            type="button"
            class="flex size-10 items-center justify-center rounded-lg bg-[var(--ui-bg-muted)] text-[var(--ui-text-highlighted)]"
            aria-label="Toggle menu"
            :aria-expanded="mobileMenuOpen"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg v-if="!mobileMenuOpen" class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <div v-if="mobileMenuOpen" class="border-t border-[var(--ui-border)] bg-[var(--ui-bg)] md:hidden">
        <nav class="flex flex-col gap-2 px-4 py-4" aria-label="Mobile">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="rounded-lg px-3 py-2 text-base font-semibold"
            :class="isActive(item.to) ? 'bg-[var(--color-purple-100)] text-[var(--color-purple-700)]' : 'text-[var(--ui-text)]'"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </NuxtLink>
          <NuxtLink
            to="/wrapped"
            class="mt-2 inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--ui-primary)] px-4 text-sm font-semibold text-[var(--ui-bg)]"
            @click="closeMobileMenu"
          >
            Buat Wrapped
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-[var(--ui-border)] bg-[var(--ui-bg)]">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p class="font-display text-xl font-bold">{{ BRAND_NAME }}</p>
            <p class="mt-1 text-sm text-[var(--ui-text-muted)]">
              Data bacaan dan sampul tersimpan aman di peramban. Tanpa pelacakan, tanpa server.
            </p>
          </div>

          <div class="flex items-center gap-6 text-sm font-medium text-[var(--ui-text)]">
            <NuxtLink to="/track" class="hover:text-[var(--color-purple-600)]">Track Read</NuxtLink>
            <NuxtLink to="/wrapped" class="hover:text-[var(--color-purple-600)]">Wrapped</NuxtLink>
            <a
              href="https://github.com/ukasyaaah/readtrail"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-[var(--color-purple-600)]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
