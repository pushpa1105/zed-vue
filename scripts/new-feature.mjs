#!/usr/bin/env node
/**
 * Scaffold a new feature with the standard folder layout.
 *
 *   pnpm new:feature invoices
 *   pnpm new:feature user-profile --no-page
 *
 * See docs/guides/adding-a-feature.md
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const [name, ...flags] = process.argv.slice(2)
const withPage = !flags.includes('--no-page')

if (!name || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
  console.error('Usage: pnpm new:feature <kebab-case-name> [--no-page]')
  process.exit(1)
}

const featureDir = join(root, 'src', 'features', name)
if (existsSync(featureDir)) {
  console.error(`Feature "${name}" already exists at ${relative(root, featureDir)}`)
  process.exit(1)
}

const camel = name.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase())
const Pascal = camel[0].toUpperCase() + camel.slice(1)
const title = name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')
const locales = readdirSync(join(root, 'src', 'locales')).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5))

/** @type {Record<string, string>} */
const files = {
  'index.ts': `/**
 * Public API of the \`${name}\` feature. Other features and the app shell may ONLY import from here.
 */
export { ${camel}ListQuery } from './queries/${name}.queries'
export type { ${Pascal} } from './schemas/${name}.schema'
`,

  [`schemas/${name}.schema.ts`]: `import { z } from 'zod'

export const ${Pascal}Schema = z.object({
  id: z.string(),
  name: z.string(),
})
export type ${Pascal} = z.infer<typeof ${Pascal}Schema>

export const ${Pascal}ListSchema = z.array(${Pascal}Schema)
`,

  [`api/${name}.api.ts`]: `import { request } from '@/shared/api'
import { ${Pascal}ListSchema, ${Pascal}Schema } from '../schemas/${name}.schema'

export const ${camel}Api = {
  list: () => request(${Pascal}ListSchema, '/${name}'),
  get: (id: string) => request(${Pascal}Schema, \`/${name}/\${encodeURIComponent(id)}\`),
}
`,

  [`queries/${name}.queries.ts`]: `import { defineQueryOptions } from '@pinia/colada'
import { ${camel}Api } from '../api/${name}.api'

export const ${camel}Keys = {
  root: ['${name}'] as const,
  list: ['${name}', 'list'] as const,
  detail: (id: string) => ['${name}', 'detail', id] as const,
}

/** \`useQuery(${camel}ListQuery)\` */
export const ${camel}ListQuery = defineQueryOptions({
  key: ${camel}Keys.list,
  query: ${camel}Api.list,
})

/** \`useQuery(() => ${camel}DetailQuery(id))\` */
export const ${camel}DetailQuery = defineQueryOptions((id: string) => ({
  key: ${camel}Keys.detail(id),
  query: () => ${camel}Api.get(id),
}))
`,

  [`mocks/${name}.handlers.ts`]: `import { delay, http, HttpResponse } from 'msw'
import { apiPath } from '@/mocks/utils'

const items = [
  { id: '1', name: 'First ${title.toLowerCase()} item' },
  { id: '2', name: 'Second ${title.toLowerCase()} item' },
]

export default [
  http.get(apiPath('/${name}'), async () => {
    await delay()
    return HttpResponse.json(items)
  }),
  http.get(apiPath('/${name}/:id'), async ({ params }) => {
    await delay()
    const item = items.find(i => i.id === params.id)
    return item
      ? HttpResponse.json(item)
      : HttpResponse.json({ message: 'Not found' }, { status: 404 })
  }),
]
`,

  'i18n.d.ts': `import type messages from './locales/en.json'

declare module 'vue-i18n' {
  export interface DefineLocaleMessage {
    ${camel}: typeof messages
  }
}
`,

  [`__tests__/${name}.api.test.ts`]: `import { describe, expect, it } from 'vitest'
import { ${camel}Api } from '../api/${name}.api'

describe('${name} api', () => {
  it('lists items (served by MSW)', async () => {
    const items = await ${camel}Api.list()
    expect(items.length).toBeGreaterThan(0)
  })
})
`,
}

for (const locale of locales) {
  files[`locales/${locale}.json`] = `${JSON.stringify({ title, empty: 'Nothing here yet.' }, null, 2)}\n`
}

if (withPage) {
  files[`pages/${name}/index.vue`] = `<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { useI18n } from 'vue-i18n'
import { Card, CardContent, Skeleton } from '@/shared/ui'
import { ${camel}ListQuery } from '../../queries/${name}.queries'

definePage({
  meta: { requiresAuth: true, titleKey: '${camel}.title' },
})

const { t } = useI18n()
const { data: items, isPending, error } = useQuery(${camel}ListQuery)
</script>

<template>
  <div class="grid gap-6">
    <h1 class="text-3xl font-bold tracking-tight">
      {{ t('${camel}.title') }}
    </h1>
    <Card>
      <CardContent class="pt-6">
        <Skeleton v-if="isPending" class="h-10" />
        <p v-else-if="error" class="text-destructive" role="alert">
          {{ error.message }}
        </p>
        <p v-else-if="!items?.length" class="text-muted-foreground">
          {{ t('${camel}.empty') }}
        </p>
        <ul v-else class="divide-y">
          <li v-for="item in items" :key="item.id" class="py-2">
            {{ item.name }}
          </li>
        </ul>
      </CardContent>
    </Card>
  </div>
</template>
`
}

for (const [file, content] of Object.entries(files)) {
  const target = join(featureDir, file)
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, content)
}
mkdirSync(join(featureDir, 'components'), { recursive: true })
writeFileSync(join(featureDir, 'components', '.gitkeep'), '')

console.log(`\n✔ Created feature "${name}" at ${relative(root, featureDir)}\n`)
for (const file of [
  ...Object.keys(files),
  'components/',
].toSorted())
  console.log(`  ${file}`)
console.log(`\nNext steps:
  1. Replace the schema + mock data with your real contract.
  2. ${withPage
    ? `Visit /${name} (route generated automatically).`
    : 'Add a page under pages/ when needed.'}
  3. Translate locales/*.json.
  4. Export only what other features need from index.ts.\n`)
