import type { ComponentMountingOptions } from '@vue/test-utils'
import type { Component } from 'vue'
import { PiniaColada } from '@pinia/colada'
import { createHead } from '@unhead/vue/client'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createMemoryHistory, createRouter } from 'vue-router'
import { routes } from 'vue-router/auto-routes'
import { i18n } from '@/shared/i18n'

/**
 * Mount a component with the same plugins the app uses (fresh Pinia, Colada, head, i18n, router).
 * Network calls hit the MSW handlers registered in vitest.setup.ts.
 */
export async function mountWithApp<T extends Component>(
  component: T,
  options: ComponentMountingOptions<T> & { route?: string } = {},
) {
  const pinia = createPinia()
  setActivePinia(pinia)

  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  await router.push(options.route ?? '/')
  await router.isReady()

  const wrapper = mount(component, {
    ...options,
    global: {
      ...options.global,
      plugins: [
        pinia,
        createHead(),
        [
          PiniaColada,
          {
            queryOptions: { staleTime: 0, gcTime: false },
          },
        ],
        i18n,
        router,
        ...(options.global?.plugins ?? []),
      ],
    },
  } as ComponentMountingOptions<T>)

  await flushPromises()
  return { wrapper, router, pinia }
}
