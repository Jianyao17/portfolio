import type { DateRange } from '@/content/types'
import type { Locale } from '@/i18n/locales'

const MONTH_NAMES: Record<Locale, readonly string[]> = {
  id: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
}

const MONTH_NAMES_LONG: Record<Locale, readonly string[]> = {
  id: [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
}

type ParsedMonth = {
  readonly year: number
  readonly month: number
}

export type PeriodFormatOptions = {
  /** Use the full month name instead of the short one. */
  readonly long?: boolean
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

const formatMonth = (value: string, locale: Locale, long: boolean): string => {
  const parsed = parseMonth(value)
  if (parsed === null) {
    return value
  }

  const names = long ? MONTH_NAMES_LONG[locale] : MONTH_NAMES[locale]
  const name = names[parsed.month - 1]
  return name === undefined ? value : `${name} ${parsed.year}`
}

/** Turns `{ start, end }` into "Agu 2025 – Sekarang"-style labels. */
export const formatPeriod = (
  range: DateRange,
  locale: Locale,
  present: string,
  options: PeriodFormatOptions = {},
): string => {
  const long = options.long ?? false
  const start = formatMonth(range.start, locale, long)

  if (range.end === null) {
    return `${start} – ${present}`
  }

  if (range.end === range.start) {
    return start
  }

  return `${start} – ${formatMonth(range.end, locale, long)}`
}

type PlaceLike = {
  readonly city: string
  readonly country?: string
}

/** "Bandung, Indonesia" when a country is present, otherwise just the city. */
export const formatPlace = (place: PlaceLike): string =>
  place.country === undefined ? place.city : `${place.city}, ${place.country}`
