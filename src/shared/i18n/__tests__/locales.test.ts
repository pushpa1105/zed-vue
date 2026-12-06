import { describe, expect, it } from 'vitest'
import { SOURCE_LOCALE, SUPPORTED_LOCALES } from '../config'

/**
 * Guards translation completeness: every locale file must have exactly the same keys
 * as its source-locale counterpart. Types only cover the source locale, so this catches
 * missing/stale keys in the others.
 */
const files = import.meta.glob<Record<string, unknown>>(['/src/locales/*.json', '/src/features/*/locales/*.json'], { eager: true, import: 'default' })

function flatten(value: unknown, prefix = ''): string[] {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix
      ? `${prefix}.${key}`
      : key))
  }
  return [prefix]
}

const groups = new Map<string, Map<string, string[]>>()
for (const [path, messages] of Object.entries(files)) {
  const dir = path.slice(0, path.lastIndexOf('/'))
  const locale = path.slice(path.lastIndexOf('/') + 1, -'.json'.length)
  if (!groups.has(dir))
    groups.set(dir, new Map())
  groups.get(dir)!.set(locale, flatten(messages).toSorted())
}

describe.each([
  ...groups.entries(),
])('%s', (_dir, locales) => {
  const source = locales.get(SOURCE_LOCALE) ?? []

  it.each(SUPPORTED_LOCALES.map(l => l.code))('%s exists and matches the source keys', (locale) => {
    expect(locales.get(locale), `missing ${locale}.json`).toBeDefined()
    expect(locales.get(locale)).toEqual(source)
  })
})
