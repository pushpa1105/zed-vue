import type { Locale } from './config'

type Messages = Record<string, unknown>

/**
 * Locale files are colocated with the code that uses them:
 *   src/locales/<locale>.json                    -> global keys        (t('common.save'))
 *   src/features/<feature>/locales/<locale>.json -> namespaced keys    (t('todos.title'))
 *
 * They are discovered automatically. The source locale is bundled eagerly; every other
 * locale is split into its own lazy chunk and fetched on first use.
 */
const eagerSource = import.meta.glob<Messages>(['/src/locales/en.json', '/src/features/*/locales/en.json'], { eager: true, import: 'default' })
const lazyAll = import.meta.glob<Messages>(['/src/locales/*.json', '/src/features/*/locales/*.json', '!**/en.json'], { import: 'default' })

const FEATURE_RE = /\/features\/([^/]+)\/locales\//

function localeOf(path: string) {
  return path.slice(path.lastIndexOf('/') + 1, -'.json'.length)
}

function merge(entries: [path: string, messages: Messages][]): Messages {
  const result: Messages = {}
  for (const [path, messages] of entries) {
    const feature = FEATURE_RE.exec(path)?.[1]
    if (feature)
      result[feature] = messages
    else
      Object.assign(result, messages)
  }
  return result
}

export const sourceMessages = merge(Object.entries(eagerSource))

export async function loadLocaleMessages(locale: Locale): Promise<Messages> {
  const loaders = Object.entries(lazyAll).filter(([path]) => localeOf(path) === locale)
  const loaded = await Promise.all(loaders.map(async ([path, load]) => [path, await load()] as [string, Messages]))
  return merge(loaded)
}
