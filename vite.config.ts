import { fileURLToPath, URL } from 'node:url'
import VueI18n from '@intlify/unplugin-vue-i18n/vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { visualizer } from 'rollup-plugin-visualizer'
import Icons from 'unplugin-icons/vite'
import { defineConfig, loadEnv } from 'vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import VueRouter from 'vue-router/vite'

const srcDir = fileURLToPath(new URL('./src', import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const isAnalyze = mode === 'analyze'

  return {
    base: env.VITE_BASE_URL || '/',

    plugins: [
      // File-based routing. MUST be registered before `vue()`.
      // Pages live in `src/pages/**` (app-level) and `src/features/*/pages/**` (feature-owned).
      // See docs/guides/routing.md
      VueRouter({
        routesFolder: [
          { src: 'src/pages' },
          {
            src: 'src/features',
            filePatterns: ['*/pages/**/*'],
            // src/features/todos/pages/todos/[id].vue -> /todos/:id
            path: file => file.replace(/^.*src\/features\/[^/]+\/pages\//, ''),
          },
        ],
        exclude: ['**/components/**', '**/__tests__/**', '**/*.test.*'],
        dts: 'src/types/typed-router.d.ts',
      }),

      vue({
        features: {
          // Smaller bundles: the app is Composition-API only (see docs/adr/0003)
          optionsAPI: false,
        },
      }),

      // Pre-compiles all locale JSON at build time -> runtime-only vue-i18n (smaller, CSP-safe).
      VueI18n({
        include: [`${srcDir}/**/locales/*.json`],
        strictMessage: false,
        fullInstall: true,
        // All messages are precompiled, so ship without the runtime message compiler.
        dropMessageCompiler: true,
      }),

      // Icons compiled to inline SVG components at build time, zero runtime cost.
      // Usage: import IconSun from '~icons/lucide/sun'
      Icons({ compiler: 'vue3', scale: 1, defaultClass: 'icon' }),

      tailwindcss(),

      command === 'serve' && env.VITE_DEVTOOLS !== 'false' && vueDevTools(),

      isAnalyze && visualizer({
        filename: 'dist/stats.html',
        template: 'treemap',
        gzipSize: true,
        brotliSize: true,
        open: true,
      }),
    ],

    resolve: {
      alias: { '@': srcDir },
    },

    server: {
      port: 5173,
      strictPort: false,
      // Transform the hot path ahead of the first request -> faster cold start
      warmup: {
        clientFiles: ['./src/main.ts', './src/App.vue', './src/app/layouts/*.vue'],
      },
      proxy: env.VITE_API_PROXY_TARGET
        ? {
            '/api': {
              target: env.VITE_API_PROXY_TARGET,
              changeOrigin: true,
            },
          }
        : undefined,
    },

    preview: { port: 4173 },

    build: {
      target: 'baseline-widely-available',
      sourcemap: mode === 'staging'
        ? true
        : 'hidden',
      chunkSizeWarningLimit: 400,
      reportCompressedSize: false, // faster builds; use `pnpm analyze` for size details
      rolldownOptions: {
        output: {
          // Long-term-cacheable vendor chunks: framework code changes far less often than app code.
          codeSplitting: {
            groups: [
              { name: 'vendor-vue', test: /node_modules[\\/](@vue|vue|vue-router|pinia|@pinia)[\\/]/, priority: 30 },
              { name: 'vendor-i18n', test: /node_modules[\\/](@intlify|vue-i18n)[\\/]/, priority: 20 },
              { name: 'vendor-ui', test: /node_modules[\\/](reka-ui|@floating-ui|@internationalized|vue-sonner)[\\/]/, priority: 10 },
              { name: 'vendor-zod', test: /node_modules[\\/]zod[\\/]/, priority: 10 },
            ],
          },
        },
      },
    },
  }
})
