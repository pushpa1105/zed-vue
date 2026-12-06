/**
 * Design-system primitives. Accessible behaviour comes from Reka UI (headless),
 * styling from Tailwind + theme tokens (src/app/styles/theme.css).
 *
 * Components here are app-agnostic: no stores, no API calls, no feature imports.
 */
export { default as Badge } from './badge/Badge.vue'
export { default as Button } from './button/Button.vue'

export { buttonVariants } from './button/variants'
export type { ButtonVariants } from './button/variants'
export { default as Card } from './card/Card.vue'
export { default as CardContent } from './card/CardContent.vue'
export { default as CardDescription } from './card/CardDescription.vue'
export { default as CardFooter } from './card/CardFooter.vue'
export { default as CardHeader } from './card/CardHeader.vue'
export { default as CardTitle } from './card/CardTitle.vue'
export { default as Dialog } from './dialog/Dialog.vue'
export { default as DropdownMenuContent } from './dropdown-menu/DropdownMenuContent.vue'
export { default as DropdownMenuItem } from './dropdown-menu/DropdownMenuItem.vue'
export { default as DropdownMenuRadioItem } from './dropdown-menu/DropdownMenuRadioItem.vue'
export { default as EmptyState } from './empty-state/EmptyState.vue'
export { default as FormField } from './form-field/FormField.vue'
export { default as Input } from './input/Input.vue'
export { default as Label } from './label/Label.vue'
export { default as Skeleton } from './skeleton/Skeleton.vue'
export { default as Spinner } from './spinner/Spinner.vue'
export {
  DropdownMenuRoot as DropdownMenu,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'reka-ui'
export { Toaster } from 'vue-sonner'
export { toast } from 'vue-sonner'
