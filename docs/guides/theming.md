# Theming & UI kit

## Design tokens

All colors are CSS variables in [src/app/styles/theme.css](../../src/app/styles/theme.css), defined in **oklch** for perceptually even palettes. [main.css](../../src/app/styles/main.css) maps them to Tailwind utilities via `@theme inline`, so components use semantic names:

| Token | Utility examples |
| --- | --- |
| `--background` / `--foreground` | `bg-background text-foreground` |
| `--primary` / `--primary-foreground` | `bg-primary text-primary-foreground` |
| `--secondary`, `--muted`, `--accent` | `bg-muted text-muted-foreground` |
| `--destructive`, `--success` | `text-destructive bg-success` |
| `--border`, `--input`, `--ring` | `border-border ring-ring` |
| `--radius` | `rounded-md` / `rounded-lg` / `rounded-xl` |

**Never hard-code colors** (`bg-indigo-600`) in components — use tokens so every theme works.

## Two axes

| Axis | Stored as | Applied as |
| --- | --- | --- |
| Color mode: `light` / `dark` / `auto` | `localStorage['zed:color-mode']` | `.dark` class on `<html>` |
| Accent: `indigo` / `emerald` / `rose` / `amber` / `sky` | `localStorage['zed:accent']` | `data-accent` on `<html>` |

```ts
const { mode, isDark, accent, accents, toggleDark } = useTheme()
mode.value = 'auto'      // follow the OS
accent.value = 'rose'
```

An inline script in `index.html` applies both **before first paint**, so there's no flash of the wrong theme.

## Adding an accent

1. Add a block in `theme.css` (light and `.dark` variants):
   ```css
   [data-accent='violet'] { --primary: oklch(0.54 0.25 293); --ring: oklch(0.54 0.25 293 / 60%); }
   .dark[data-accent='violet'] { --primary: oklch(0.7 0.18 293); --ring: oklch(0.7 0.18 293 / 60%); }
   ```
2. Add `'violet'` to `ACCENTS` in `src/shared/theme/index.ts`.

The settings page picks it up automatically.

## White-labelling / multi-brand

Treat a brand as another `data-*` scope that overrides any token (fonts, radius, all colors). Set it at build time (`VITE_BRAND`) or from tenant config at runtime.

## The UI kit (`src/shared/ui`)

shadcn-style components built on **Reka UI** (accessible headless primitives: focus management, keyboard nav, ARIA) and styled with Tailwind:

`Button`, `Input`, `Label`, `FormField`, `Card*`, `Badge`, `Skeleton`, `Spinner`, `EmptyState`, `Dialog`, `DropdownMenu*`, `Toaster`/`toast`.

- Variants with `class-variance-authority` (`buttonVariants`).
- Every component accepts `class`, merged with `cn()` (tailwind-merge) so callers can override.
- `Button` supports `as-child` to render a `RouterLink` or `<a>` with button styling, and `loading`.
- Need more primitives (Select, Tabs, Tooltip, Popover…)? Wrap the Reka UI primitive the same way, or copy from shadcn-vue.

## Icons

[unplugin-icons](https://github.com/unplugin/unplugin-icons) compiles icons into components at build time — only the icons you import end up in the bundle:

```ts
import IconTrash from '~icons/lucide/trash-2'
```

Browse names at [icones.js.org](https://icones.js.org/collection/lucide). To use another set, install `@iconify-json/<set>`.

## Fonts

The default is the system font stack (zero network cost). To use a web font, self-host it (e.g. `@fontsource-variable/inter`), import it in `main.css`, and update `--font-sans`.
