export const periodOptions = [
  { value: 'weekly', label: 'أسبوعي', fullLabel: 'آخر 7 أيام' },
  { value: 'monthly', label: 'شهري', fullLabel: 'آخر 30 يوماً' },
  { value: 'yearly', label: 'سنوي', fullLabel: 'آخر سنة' },
]

export const analyticsData = {
  weekly: {
    completionRate: 97.8,
    series: [
      { label: 'السبت', listening: 4200, scans: 1100 },
      { label: 'الأحد', listening: 5100, scans: 1400 },
      { label: 'الاثنين', listening: 4800, scans: 1250 },
      { label: 'الثلاثاء', listening: 5600, scans: 1600 },
      { label: 'الأربعاء', listening: 6200, scans: 1800 },
      { label: 'الخميس', listening: 5900, scans: 1700 },
      { label: 'الجمعة', listening: 7100, scans: 2100 },
    ],
  },

  monthly: {
    completionRate: 98.2,
    series: [
      { label: 'الأسبوع 1', listening: 26000, scans: 7400 },
      { label: 'الأسبوع 2', listening: 32000, scans: 8800 },
      { label: 'الأسبوع 3', listening: 36500, scans: 10300 },
      { label: 'الأسبوع 4', listening: 33000, scans: 8510 },
      { label: 'آخر يومين', listening: 15000, scans: 4400 },
    ],
  },

  yearly: {
    completionRate: 97.5,
    series: [
      { label: 'الربع 1', listening: 310000, scans: 85000 },
      { label: 'الربع 2', listening: 370000, scans: 98000 },
      { label: 'الربع 3', listening: 420000, scans: 112000 },
      { label: 'الربع 4', listening: 480000, scans: 135000 },
    ],
  },
}

export const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
})

export function getAnalyticsTotals(series) {
  return series.reduce(
    (totals, item) => ({
      listening: totals.listening + item.listening,
      scans: totals.scans + item.scans,
    }),
    { listening: 0, scans: 0 }
  )
}
export function getValidPeriod(period) {
  return Object.hasOwn(analyticsData, period) ? period : 'monthly'
}