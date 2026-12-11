# readtrail

Turn your reading into shareable images, built with Nuxt 4 and Nuxt UI.

- `/` builds a stat card for one reading session.
- `/wrapped` builds an annual reading recap from book covers and exports 9:16 PNG slides or a ZIP.

## Requirements

- Node.js 22.22.3+, 24.15+, or 26+
- npm
- Network access at build time for the Google-hosted Manrope font. Fonts are served from the site origin at runtime.

## Setup

```sh
npm install
```

### Development

```sh
npm run dev
```

### Type-check

```sh
npm run typecheck
```

### Static build

```sh
npm run generate
```

Generated files are written to `.output/public`. The annual recap is prerendered at `.output/public/wrapped/index.html`.

### Preview the static build

```sh
npm run preview
```

## Reading Wrapped

`/wrapped` is a client-side annual recap builder:

- Upload up to 50 JPEG, PNG, or WebP covers (10 MB each). Covers are oriented, resized to a maximum 800 px edge, and encoded as JPEG data URLs in memory.
- Add a required title, optional author, rating (1–5), finish month, and page count for each book.
- Preview the generated slides in a 9:16 carousel: intro, totals, covers, top rated, longest read, busiest month, and outro.
- Download the active slide as a 1080 × 1920 PNG, or render every slide in order and download a ZIP.
- Clear every book from the page or close the tab; a browser `beforeunload` prompt appears while books exist.

Photos and book data are never uploaded, fetched, or persisted. There is no account, backend, database, `localStorage`, IndexedDB, analytics, OCR, or metadata lookup. Refreshing the page clears all covers and details. The only stored preference in the app is the Nuxt UI color mode.

## Project structure

```text
app/
  assets/css/       Global Tailwind and Nuxt UI styles
  components/       Vue components, auto-imported
    wrapped/        Annual recap uploader, rows, slides, preview, export
  composables/      App composables, auto-imported
  pages/            File-based routes
  stores/           Pinia stores
  utils/            Pure recap statistics, image, theme, and limit helpers
  app.config.ts     Nuxt UI runtime theme
  app.vue           Root component
public/             Static files served from the site root
nuxt.config.ts      Nuxt, fonts, prerender, metadata, and security configuration
```

## Security

- This is a static site. It has no server API, authentication, database, or analytics.
- Reading stats stay in the browser. The only stored value is the color-mode preference.
- Wrapped covers and book details live only in memory. They are not written to browser storage or the console.
- Covers are re-encoded through canvas, so EXIF metadata such as GPS location is removed.
- Fonts are downloaded at build time and served from the same origin. The production site does not load Google Fonts at runtime.
- External links use `rel="noopener noreferrer"`.
- Production builds include a Content Security Policy meta tag that restricts scripts, styles, fonts, images, and network requests to the site origin. Wrapped uses data URLs and a non-worker ZIP path so export works under this policy.
- `npm run audit` runs in CI. The `overrides` in `package.json` keep the build-only `tar` and `minimatch` dependencies on patched releases.
- Dependabot checks npm and GitHub Actions dependencies weekly.

Report security issues through the repository's private GitHub security advisory form.

## Deploy

### Cloudflare Pages

Create a Cloudflare Pages project with Git integration and use these settings:

| Setting                | Value                                          |
| ---------------------- | ---------------------------------------------- |
| Production branch      | `main`                                         |
| Build command          | `npm run generate`                             |
| Build output directory | `.output/public`                               |
| Node.js version        | Environment variable `NODE_VERSION=24.15.0`    |
| Custom domain          | Add the production domain in the Pages project |

Notes:

- Do not use the Nuxt preset's default `npm run build`; that produces a server build. This project is static.
- Do not use `dist` unless the build actually creates it. Nuxt writes to `.output/public`.
- Add `NODE_VERSION=24.15.0` in the Pages build environment. Versions such as `lts/*` are not accepted.
- After the first deploy, open `/wrapped` directly and confirm HTTP 200 and that `.output/public/wrapped/index.html` exists in the build log artifact.
- Cloudflare Pages does not depend on an SPA fallback here. Nuxt generates `404.html`; keep direct links prerendered.
- If the custom domain changes, update `og:url`, `og:image`, `twitter:url`, `twitter:image`, and the outro URL in the code.
- The current GitHub Pages workflow stays in place until the Cloudflare project and custom domain have been verified. After that, remove `.github/workflows/deploy.yml` and keep audit and type-check in CI or the Pages build command.

### GitHub Pages (current fallback)

Pushes to `main` are checked, built with `npm run generate`, and deployed to GitHub Pages by `.github/workflows/deploy.yml`. GitHub Pages cannot set custom HTTP response headers, so the production CSP is delivered through the meta tag in `nuxt.config.ts`.

## IDE

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar).
