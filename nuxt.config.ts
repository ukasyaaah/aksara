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
      routes: ['/', '/track', '/highlight', '/wrapped'],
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
        name: 'Geist',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
        subsets: ['latin'],
      },
    ],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'AKSARA · Kartu bacaan dan rekap tahunan',
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'icon', href: '/favicon-32x32.png', type: 'image/png' },
      ],
      script: [
        {
          innerHTML:
            "(function(){try{var s=localStorage.getItem('aksara-theme');var d=s==='dark'||(s!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.style.colorScheme=d?'dark':'light';var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',d?'#050507':'#e8eef7')}catch(e){}})();",
        },
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        {
          name: 'description',
          content:
            'Catat sesi baca, unduh kartu statistik transparan, dan susun Reading Wrapped 1080 x 1920. Semua diproses di peramban.',
        },
        { property: 'og:url', content: 'https://aksara.ukasyaaah.my.id' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'AKSARA · Kartu bacaan dan rekap tahunan' },
        {
          property: 'og:description',
          content: 'Reading Wrapped dan kartu sesi baca, tanpa akun dan tanpa server.',
        },
        { property: 'og:image', content: 'https://aksara.ukasyaaah.my.id/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { property: 'twitter:domain', content: 'aksara.ukasyaaah.my.id' },
        { property: 'twitter:url', content: 'https://aksara.ukasyaaah.my.id' },
        { name: 'twitter:title', content: 'AKSARA · Kartu bacaan dan rekap tahunan' },
        {
          name: 'twitter:description',
          content: 'Reading Wrapped dan kartu sesi baca, tanpa akun dan tanpa server.',
        },
        { name: 'twitter:image', content: 'https://aksara.ukasyaaah.my.id/og-image.png' },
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
