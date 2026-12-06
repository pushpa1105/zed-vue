import type { Component } from 'vue'
import type { RouteMeta } from 'vue-router'
import { defineAsyncComponent } from 'vue'
import DefaultLayout from './DefaultLayout.vue'

type LayoutName = NonNullable<RouteMeta['layout']>

/**
 * Pick a layout per page with `definePage({ meta: { layout: 'auth' } })`.
 * The default layout is bundled eagerly (most pages use it); others are lazy chunks.
 * Add a layout: create the .vue file, register it here, add its name to RouteMeta (src/types/router.d.ts).
 */
export const layouts: Record<LayoutName, Component> = {
  default: DefaultLayout,
  auth: defineAsyncComponent(() => import('./AuthLayout.vue')),
  blank: defineAsyncComponent(() => import('./BlankLayout.vue')),
}
