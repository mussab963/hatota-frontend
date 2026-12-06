export const periodOptions = [
  { value: 'week', label: 'أسبوعي', fullLabel: 'آخر 7 أيام' },
  { value: 'month', label: 'شهري', fullLabel: 'آخر 30 يوماً' },
  { value: 'year', label: 'سنوي', fullLabel: 'آخر سنة' },
]

export const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
})

export function getValidPeriod(period) {
  return periodOptions.some(option => option.value === period)
    ? period
    : 'month'
}