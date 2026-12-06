# Performance

What's already done, and how to keep it that way.

## Build

| Technique | Where |
| --- | --- |
| Rolldown bundler (Vite 8) — Rust, much faster builds | default |
| Per-page lazy chunks | automatic via file-based routing |
| Lazy non-default layouts | `src/app/layouts/index.ts` |
| Long-term-cacheable vendor chunks (`vendor-vue`, `vendor-i18n`, `vendor-ui`, `vendor-zod`) | `build.rolldownOptions.output.codeSplitting` |
| Options API compiled out (`__VUE_OPTIONS_API__: false`) | `vue({ features: { optionsAPI: false } })` |
| Precompiled i18n, message compiler dropped | `VueI18n({ dropMessageCompiler: true })` |
| Non-default locales lazy-loaded | `src/shared/i18n/messages.ts` |
| Icons inlined as SVG components, tree-shaken | `unplugin-icons` |
| Tailwind 4 (Oxide engine), only used classes emitted | `@tailwindcss/vite` |
| Mocks excluded from prod | static env check in `main.ts` |
| Modern target (`baseline-widely-available`) — no legacy polyfills | `build.target` |
| Hidden source maps (generated for error tracking, not referenced) | `build.sourcemap: 'hidden'` |

### Inspect the bundle

```bash
pnpm analyze      # opens dist/stats.html (treemap with gzip/brotli sizes)
```

Baseline for this starter: ~160 kB brotli for all JS+CSS; initial load ~130 kB.

## Dev server

- `server.warmup` pre-transforms `main.ts`, `App.vue` and layouts so the first page load is fast.
- Rolldown-based dependency optimisation.
- Vue DevTools plugin can be disabled with `VITE_DEVTOOLS=false` if you need maximum HMR speed.

## Tooling speed

- **oxlint** runs before ESLint and covers generic rules ~50–100× faster; ESLint rules duplicated by oxlint are turned off (`eslint-plugin-oxlint`).
- ESLint runs with `--cache`; `vue-tsc --build` is incremental (`.tsbuildinfo`).
- Vitest uses happy-dom (faster than jsdom).

## Runtime

- Pinia Colada dedupes concurrent requests and serves cached data instantly (`staleTime: 30s`).
- Optimistic updates for instant feedback.
- `NavigationProgress` only shows after 150 ms, avoiding flicker on fast navigations.
- `prefers-reduced-motion` respected globally.

## Guidelines

- Import icons individually (`~icons/lucide/x`), never whole sets.
- Lazy-load heavy, rarely used components: `defineAsyncComponent(() => import('./Chart.vue'))`.
- Use `shallowRef` for large immutable data; `v-memo`/`v-once` for expensive static lists.
- Virtualise long lists (e.g. `useVirtualList` from VueUse).
- Images: set `width`/`height`, use `loading="lazy"` below the fold, serve modern formats.
- Keep an eye on `vendor-*` growth in PRs — `pnpm analyze` before adding a dependency.
- If bundle size is critical, consider `zod/mini` for a smaller validation footprint.
