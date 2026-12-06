import { createRouter, createWebHistory } from 'vue-router'
import { handleHotUpdate, routes } from 'vue-router/auto-routes'
import { installGuards } from './guards'

/**
 * Routes are generated from the file system (see vite.config.ts -> VueRouter()):
 *   src/pages/**                   -> app-level pages (home, 404)
 *   src/features/<name>/pages/**   -> pages owned by a feature
 * Every page is lazy-loaded into its own chunk automatically.
 */
export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition)
      return savedPosition
    if (to.hash)
      return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

installGuards(router)

if (import.meta.hot)
  handleHotUpdate(router)
