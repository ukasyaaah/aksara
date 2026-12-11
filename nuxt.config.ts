import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-10',
  devtools: { enabled: true },
  modules: ['@nuxt/icon', '@nuxt/fonts', '@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  components: [
    { path: '~/components/ui', prefix: 'App' },
    { path: '~/components/wrapped', prefix: 'Wrapped' },
    { path: '~/components', prefix: '' },
  ],
  nitro: {
    prerender: {
      routes: ['/', '/track', '/wrapped'],
    },
  },
  icon: {
    clientBundle: {
      scan: true,
    },
    fetchTimeout: 5000,
  },
  fonts: {
    families: [
      {
        name: 'Manrope',
        provider: 'google',
        weights: [300, 400, 500, 600, 700, 800],
        subsets: ['latin'],
      },
      {
        name: 'Fraunces',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        styles: ['normal', 'italic'],
        subsets: ['latin'],
      },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Read Trail',
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png' },
      ],
      meta: [
        { name: 'theme-color', content: '#FAF9F6' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        {
          name: 'description',
          content:
            'Log your reading sessions like a workout. Get a clean, shareable stat card with your pages, time, and pace.',
        },
        { property: 'og:url', content: 'https://readtrail.ukasyaaah.my.id' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'Read Trail' },
        {
          property: 'og:description',
          content: 'Turn your reading session into shareable stat cards.',
        },
        { property: 'og:image', content: 'https://readtrail.ukasyaaah.my.id/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { property: 'twitter:domain', content: 'readtrail.ukasyaaah.my.id' },
        { property: 'twitter:url', content: 'https://readtrail.ukasyaaah.my.id' },
        { name: 'twitter:title', content: 'Read Trail' },
        {
          name: 'twitter:description',
          content: 'Turn your reading session into shareable stat cards.',
        },
        { name: 'twitter:image', content: 'https://readtrail.ukasyaaah.my.id/og-image.png' },
        ...(process.env.NODE_ENV === 'production'
          ? [
              {
                'http-equiv': 'Content-Security-Policy',
                content:
                  "default-src 'self'; base-uri 'self'; object-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; form-action 'self'; upgrade-insecure-requests",
              },
            ]
          : []),
      ],
    },
  },
})
