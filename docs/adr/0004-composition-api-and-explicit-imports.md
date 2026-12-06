# 0004 — Composition API only, explicit imports

**Status:** Accepted

## Context

Supporting both the Options and Composition APIs doubles the patterns reviewers must know and keeps Options API code in the bundle. Auto-import plugins (`unplugin-auto-import`, `unplugin-vue-components`) save keystrokes but hide where symbols come from, complicate refactoring and search, and require generated globals.

## Decision

- `<script setup lang="ts">` only (lint-enforced). The Options API is compiled out (`optionsAPI: false`).
- No auto-imports: every component, composable and API is imported explicitly. Editors insert imports automatically anyway.

## Consequences

- ✅ Smaller bundle; one way to write components; greppable, refactor-safe code.
- ⚠️ Third-party libraries that rely on the Options API won't work. Re-enable `optionsAPI` in `vite.config.ts` if one is required.
