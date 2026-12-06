# Contributing

1. `corepack enable && pnpm install` (this also installs the git hooks).
2. Branch from `main`: `feat/…`, `fix/…`, `chore/…`.
3. Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) and the [conventions](docs/guides/conventions.md).
4. New feature? Run `pnpm new:feature <name>` and follow [adding a feature](docs/guides/adding-a-feature.md).
5. Before pushing, run `pnpm validate` (lint, typecheck, unit tests, build). Run `pnpm test:e2e` for UI flows.
6. Write commit messages as [Conventional Commits](https://www.conventionalcommits.org) — commitlint enforces this.
7. Open a PR and complete the checklist. Significant architectural changes need an [ADR](docs/adr/README.md).
