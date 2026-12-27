import { usePage } from '@inertiajs/vue3'

const RELATIVE_UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_536_000],
  ['month', 2_628_000],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
  ['second', 1],
]

export function useFormat() {
  const page = usePage()

  function formatDate(
    value: string | Date,
    options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' }
  ) {
    return new Intl.DateTimeFormat(page.props.locale, options).format(new Date(value))
  }

  function formatNumber(value: number, options?: Intl.NumberFormatOptions) {
    return new Intl.NumberFormat(page.props.locale, options).format(value)
  }

  function formatCurrency(value: number, currency: string) {
    return formatNumber(value, { style: 'currency', currency })
  }

  function formatRelativeTime(value: string | Date) {
    const seconds = (new Date(value).getTime() - Date.now()) / 1000

    const [unit, size] =
      RELATIVE_UNITS.find(([, unitSize]) => Math.abs(seconds) >= unitSize) ?? RELATIVE_UNITS.at(-1)!

    return new Intl.RelativeTimeFormat(page.props.locale, { numeric: 'auto' }).format(
      Math.trunc(seconds / size),
      unit
    )
  }

  return { formatDate, formatNumber, formatCurrency, formatRelativeTime }
}
