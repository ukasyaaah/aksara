# readtrail

Turn your reading session into a shareable stat card, built with Nuxt 4 and Nuxt UI.

## Requirements

- Node.js 22.22.3+, 24.15+, or 26+
- npm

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

Generated files are written to `.output/public`.

### Preview the static build

```sh
npm run preview
```

## Project structure

```text
app/
  assets/css/       Global Tailwind and Nuxt UI styles
  components/       Vue components, auto-imported
  composables/      App composables, auto-imported
  pages/            File-based routes
  stores/           Pinia stores
  app.config.ts     Nuxt UI runtime theme
  app.vue           Root component
public/             Static files served from the site root
nuxt.config.ts      Nuxt, fonts, metadata, and security configuration
```

## Security

- This is a static site. It has no server API, authentication, database, or analytics.
- Reading stats stay in the browser. The only stored value is the color-mode preference.
- Fonts are downloaded at build time and served from the same origin. The production site does not load Google Fonts at runtime.
- External links use `rel="noopener noreferrer"`.
- Production builds include a Content Security Policy meta tag that restricts scripts, styles, fonts, images, and network requests to the site origin.
- `npm run audit` runs in CI. The `overrides` in `package.json` keep the build-only `tar` and `minimatch` dependencies on patched releases.
- Dependabot checks npm and GitHub Actions dependencies weekly.

GitHub Pages cannot set custom HTTP response headers. If the project moves to a host with header support, add CSP, HSTS, COOP, CORP, and frame-ancestors as response headers instead of relying on the meta tag.

Report security issues through the repository's private GitHub security advisory form.

## Deploy

Pushes to `main` are checked, built with `npm run generate`, and deployed to GitHub Pages by `.github/workflows/deploy.yml`.

## IDE

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar).
