import type { DateRange } from '@/content/types'
import type { Locale } from '@/i18n/locales'

const MONTH_NAMES: Record<Locale, readonly string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

type ParsedMonth = {
  readonly year: number
  readonly month: number
}

const parseMonth = (value: string): ParsedMonth | null => {
  const match = /^(\d{4})-(\d{2})$/.exec(value)
  if (match === null) {
    return null
  }

  const yearText = match[1]
  const monthText = match[2]

  if (yearText === undefined || monthText === undefined) {
    return null
  }

  const month = Number(monthText)
  if (month < 1 || month > 12) {
    return null
  }

  return { year: Number(yearText), month }
}

const formatMonth = (value: string, locale: Locale): string => {
  const parsed = parseMonth(value)
  if (parsed === null) {
    return value
  }

  const name = MONTH_NAMES[locale][parsed.month - 1]
  return name === undefined ? value : `${name} ${parsed.year}`
}

/** Turns `{ start, end }` into "Agu 2025 – Sekarang"-style labels. */
export const formatPeriod = (range: DateRange, locale: Locale, present: string): string => {
  const start = formatMonth(range.start, locale)

  if (range.end === null) {
    return `${start} – ${present}`
  }

  if (range.end === range.start) {
    return start
  }

  return `${start} – ${formatMonth(range.end, locale)}`
}
