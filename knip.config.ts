import type { KnipConfig } from 'knip'

/**
 * Finds unused files, exports and dependencies: `pnpm knip`.
 * Public APIs (`features/<name>/index.ts`, `shared/<module>/index.ts`) are treated as entry points:
 * they're a deliberate library surface, so unused members there are not reported.
 */
const config: KnipConfig = {
  entry: [
    'src/pages/**/*.vue',
    'src/features/*/pages/**/*.vue',
    'src/features/*/index.ts',
    'src/features/*/mocks/*.handlers.ts',
    'src/shared/*/index.ts',
    'scripts/*.mjs',
  ],
  project: ['src/**/*.{ts,vue,css}', 'scripts/**/*.mjs', 'e2e/**/*.ts'],
  ignoreDependencies: ['@iconify-json/lucide'], // consumed by unplugin-icons at build time
}

export default config
