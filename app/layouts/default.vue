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
  <div class="flex flex-col min-h-screen bg-[var(--color-cocoa-50)] text-[var(--color-cocoa-900)]">
    <!-- Header -->
    <header class="sticky top-0 z-40 border-b border-[var(--ui-border)] bg-[var(--color-cocoa-50)]">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink
          to="/"
          class="text-xl font-bold font-display text-[var(--color-cocoa-900)] hover:opacity-80 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)]"
        >
          {{ BRAND_NAME }}
        </NuxtLink>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-6">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="text-sm font-semibold text-[var(--color-cocoa-900)] hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)]"
            :aria-current="route.path === item.to ? 'page' : undefined"
          >
            {{ item.label }}
          </NuxtLink>
          <button
            type="button"
            class="p-2 rounded-lg bg-[var(--ui-bg-muted)] hover:bg-[var(--ui-bg-accented)] transition-colors"
            aria-label="Toggle theme"
            @click="toggleTheme"
          >
            <AppIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-5" />
          </button>
        </nav>

        <!-- Mobile Controls -->
        <div class="flex items-center gap-2 md:hidden">
          <button
            type="button"
            class="p-2 rounded-lg bg-[var(--ui-bg-muted)] hover:bg-[var(--ui-bg-accented)] transition-colors"
            aria-label="Toggle theme"
            @click="toggleTheme"
          >
            <AppIcon :name="isDark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-5" />
          </button>
          <button
            type="button"
            class="min-h-[44px] min-w-[44px] flex items-center justify-center text-[var(--color-cocoa-900)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)]"
            aria-label="Toggle menu"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <svg v-if="!mobileMenuOpen" class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg v-else class="size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <div
        v-if="mobileMenuOpen"
        class="md:hidden border-t border-[var(--ui-border)] bg-[var(--color-cocoa-50)]"
      >
        <nav class="flex flex-col px-4 py-4 gap-3">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="text-sm font-semibold text-[var(--color-cocoa-900)] hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)] px-3 py-2"
            :aria-current="route.path === item.to ? 'page' : undefined"
            @click="closeMobileMenu"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-[var(--ui-border)] bg-[var(--color-cocoa-50)] mt-12">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 text-center text-sm text-[var(--ui-text-muted)]">
        <p class="mb-2">
          Made by
          <a
            href="https://github.com/ukasyaaah/readtrail"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--color-aqua-800)] hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ui-primary)]"
          >
            @ukasyaaah
          </a>
        </p>
        <p>Photos and data stay in your browser. Never uploaded, never saved.</p>
      </div>
    </footer>
  </div>
</template>
