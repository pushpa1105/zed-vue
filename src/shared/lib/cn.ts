import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge class lists, resolving Tailwind conflicts (`cn('p-2', 'p-4') === 'p-4'`). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
