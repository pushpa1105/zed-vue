// @ts-check
import { antfu } from '@antfu/eslint-config'
import oxlint from 'eslint-plugin-oxlint'

/**
 * Linting is two-tier:
 *  1. `oxlint` (Rust, ~50-100x faster) runs first and covers the generic JS/TS rules.
 *  2. ESLint covers what oxlint can't: Vue templates, formatting (stylistic), import order
 *     and the architecture boundary rules below. Rules already handled by oxlint are disabled
 *     via `eslint-plugin-oxlint` so the work is never done twice.
 */
export default antfu(
  {
    vue: true,
    typescript: true,
    formatters: false,
    stylistic: { indent: 2, quotes: 'single', semi: false },
    ignores: [
      'src/types/typed-router.d.ts',
      'public/mockServiceWorker.js',
      'docs/**/*.md',
      '**/*.md',
    ],
  },

  // ── Architecture boundaries ──────────────────────────────────────────────────
  // See docs/ARCHITECTURE.md#dependency-rules
  {
    name: 'project/boundaries/features',
    files: ['src/features/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/*'],
              message: 'Import other features only through their public API: `@/features/<name>` (index.ts).',
            },
            {
              group: ['@/app/*', '@/app'],
              message: 'Features must not depend on the app shell. Move shared code to `@/shared`.',
            },
          ],
        },
      ],
    },
  },
  {
    name: 'project/boundaries/shared',
    files: ['src/shared/**/*.{ts,vue}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@/features/*',
                '@/features',
                '@/app/*',
                '@/app',
                '@/pages/*',
              ],
              message: '`shared` is the lowest layer and must not import from features, pages or app.',
            },
          ],
        },
      ],
    },
  },

  // ── Vue conventions ──────────────────────────────────────────────────────────
  {
    name: 'project/vue',
    files: ['**/*.vue'],
    rules: {
      'vue/block-order': [
        'error',
        {
          order: ['script', 'template', 'style'],
        },
      ],
      'vue/component-api-style': [
        'error',
        ['script-setup'],
      ],
      'vue/define-macros-order': [
        'error',
        {
          order: [
            'definePage',
            'defineOptions',
            'defineProps',
            'defineEmits',
            'defineSlots',
            'defineModel',
          ],
        },
      ],
      'vue/no-unused-refs': 'error',
      'vue/no-useless-v-bind': 'error',
      'vue/prefer-true-attribute-shorthand': 'error',
      'vue/require-macro-variable-name': 'error',
      'vue/multi-word-component-names': 'off', // file-based pages are named `index.vue`, `[id].vue`, ...
    },
  },
  {
    name: 'project/scripts',
    files: ['scripts/**'],
    rules: { 'no-console': 'off' },
  },
  {
    name: 'project/overrides',
    rules: {
      'no-console': [
        'warn',
        {
          allow: ['warn', 'error'],
        },
      ],
      'node/prefer-global/process': 'off',
    },
  },
).append(
  // Must be last: turns off every ESLint rule that oxlint already enforces.
  ...oxlint.buildFromOxlintConfigFile('./.oxlintrc.json'),
)
