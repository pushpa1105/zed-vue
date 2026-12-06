/**
 * Runs on `git commit` (via simple-git-hooks) against staged files only.
 * @type {import('lint-staged').Configuration}
 */
export default {
  '*.{js,mjs,ts,vue}': ['oxlint --fix', 'eslint --cache --fix'],
  '*.{json,jsonc,md,yml,yaml}': 'eslint --cache --fix',
  // Type errors can surface in files that weren't touched, so check the whole project (incremental).
  '*.{ts,vue}': () => 'vue-tsc --build',
}
