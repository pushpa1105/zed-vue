# Deployment

The build output (`dist/`) is a static SPA. Any static host works as long as it:

1. Falls back to `index.html` for unknown paths (history-mode routing).
2. Serves `/assets/*` with long-lived caching (files are content-hashed).
3. Serves `index.html` with `Cache-Control: no-cache` so users get new releases.

## Build modes

```bash
pnpm build                     # .env + .env.production
pnpm build:staging             # .env + .env.staging (create it), with visible source maps
pnpm build --mode e2e          # mocks enabled, for Playwright
```

Env vars are baked in at build time. For "build once, deploy everywhere", load runtime config from a `/config.json` served next to `index.html` and validate it the same way as `env.ts`.

## Docker

```bash
docker build -t zed-vue .
docker run -p 8080:8080 zed-vue
```

Multi-stage: Node 24 builds, `nginx:alpine` serves with [deploy/nginx.conf](../../deploy/nginx.conf) (SPA fallback, immutable asset caching, gzip, security headers, `/healthz`). Pass `--build-arg BUILD_MODE=staging` for other modes. Uncomment the `/api/` block to reverse-proxy your backend.

## Static hosts

| Host | SPA fallback |
| --- | --- |
| Netlify | `public/_redirects`: `/* /index.html 200` |
| Vercel | `vercel.json`: `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }` |
| Cloudflare Pages | automatic for SPAs |
| S3 + CloudFront | error document → `/index.html` (200) |

## Sub-path deployments

Set `VITE_BASE_URL=/my-app/`. The router, assets and MSW worker all respect it.

## After deploying

Users with the old version open will fetch lazy chunks that no longer exist; the router guard detects this and reloads once into the new version. Keep the previous release's `/assets` around for a while if you can (e.g. upload with "no delete").

## Error tracking

Hook your provider into the logger once, in `src/app/plugins/errors.ts`:

```ts
addLogReporter((level, message, context) => {
  if (level === 'error')
    Sentry.captureException(context instanceof Error ? context : new Error(message), { extra: { context } })
})
```

Upload the hidden source maps from `dist/assets/*.map` in CI.
