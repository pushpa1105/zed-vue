import 'vue-router'

declare module 'vue-router' {
  /**
   * Typed route meta. Set it per page with `definePage({ meta: { ... } })`.
   * See docs/guides/routing.md
   */
  interface RouteMeta {
    /** Layout wrapping the page (src/app/layouts). Defaults to 'default'. */
    layout?: 'default' | 'auth' | 'blank'
    /** Redirect anonymous users to /login. */
    requiresAuth?: boolean
    /** Redirect authenticated users away (e.g. login page). */
    guestOnly?: boolean
    /** i18n key used for the document title. */
    titleKey?: string
  }
}
