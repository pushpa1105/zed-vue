type Level = 'debug' | 'info' | 'warn' | 'error'

export interface LogReporter {
  (level: Level, message: string, context?: unknown): void
}

const reporters = new Set<LogReporter>()

/**
 * Plug in an error-tracking service (Sentry, Datadog, ...) without touching call sites:
 * `addLogReporter((level, msg, ctx) => level === 'error' && Sentry.captureException(ctx))`
 */
export function addLogReporter(reporter: LogReporter) {
  reporters.add(reporter)
  return () => reporters.delete(reporter)
}

function log(level: Level, message: string, context?: unknown) {
  reporters.forEach(report => report(level, message, context))
  if (import.meta.env.PROD && (level === 'debug' || level === 'info'))
    return
  const args = context === undefined
    ? [message]
    : [message, context]
  console[level](`[${level}]`, ...args)
}

export const logger = {
  debug: (message: string, context?: unknown) => log('debug', message, context),
  info: (message: string, context?: unknown) => log('info', message, context),
  warn: (message: string, context?: unknown) => log('warn', message, context),
  error: (message: string, context?: unknown) => log('error', message, context),
}
