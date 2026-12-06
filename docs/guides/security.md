# Security

## Authentication tokens

The demo stores the bearer token in `localStorage` for simplicity. Any XSS can read it. **For production prefer an `httpOnly; Secure; SameSite=Lax` session cookie** set by the backend:

1. Remove `token` from the auth store; keep only `user`.
2. Drop the `Authorization` header in `configureHttp` and set `credentials: 'include'` on the `ofetch` instance.
3. Add CSRF protection on the backend for state-changing requests (SameSite + CSRF token header).
4. `isAuthenticated` becomes `!!user.value`, populated by `ensureUser()` (`/auth/me`).

## Secrets

Everything prefixed `VITE_` is embedded in the JS bundle and public. Never put API keys or secrets in env files used by the frontend.

## XSS

- Vue escapes interpolations by default. Avoid `v-html`; if unavoidable, sanitise (e.g. DOMPurify).
- i18n messages are precompiled; `strictMessage: false` allows HTML in messages — never render them with `v-html` unless sanitised.
- Don't build URLs from user input without validation (`javascript:` URLs). The login redirect only accepts relative paths starting with `/`.

## Content Security Policy

`deploy/nginx.conf` ships a starter CSP. The inline theme script in `index.html` needs `'unsafe-inline'` or, better, a hash:

```bash
# compute the hash of the inline script contents and use script-src 'self' 'sha256-…'
```

Add your API/CDN/analytics origins to `connect-src`, `img-src`, etc.

## Headers

`deploy/nginx.conf` sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`. Add `Strict-Transport-Security` at your TLS terminator.

## Dependencies

- Dependabot opens grouped update PRs weekly.
- `pnpm audit` in CI if your policy requires it.
- pnpm only runs install scripts for allow-listed packages (`pnpm.onlyBuiltDependencies`).

## Source maps

Generated as `hidden` (not referenced from bundles) and blocked by nginx. Upload them to your error tracker during CI instead of serving them.

## Data isolation

Logging out clears the Pinia Colada cache so cached responses from one user are never shown to the next.
