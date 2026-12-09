import type { LocalizedText, PortfolioContent } from '@/content/types'

import type { Locale } from './locales'

/**
 * Replaces every `LocalizedText` in `T` with a plain `string`, recursively.
 * Conditional types distribute over unions, so optional fields become
 * `string | undefined` automatically.
 */
export type Resolved<T> = T extends LocalizedText
  ? string
  : T extends readonly (infer U)[]
    ? readonly Resolved<U>[]
    : T extends object
      ? { readonly [K in keyof T]: Resolved<T[K]> }
      : T

export type LocalizedPortfolioContent = Resolved<PortfolioContent>

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isUnknownArray = (value: unknown): value is readonly unknown[] => Array.isArray(value)

const isLocalizedText = (value: unknown): value is LocalizedText =>
  isRecord(value) && typeof value.id === 'string' && typeof value.en === 'string'

const localizeValue = (value: unknown, locale: Locale): unknown => {
  if (isLocalizedText(value)) {
    return value[locale]
  }

  if (isUnknownArray(value)) {
    return value.map((item) => localizeValue(item, locale))
  }

  if (isRecord(value)) {
    const localized: Record<string, unknown> = {}
    for (const [key, item] of Object.entries(value)) {
      localized[key] = localizeValue(item, locale)
    }
    return localized
  }

  return value
}

/**
 * Runtime counterpart of `Resolved<T>`. The walk preserves non-text values and
 * returns a new object graph; the input is never mutated.
 */
export const localizeContent = (
  content: PortfolioContent,
  locale: Locale,
): LocalizedPortfolioContent => localizeValue(content, locale) as LocalizedPortfolioContent
