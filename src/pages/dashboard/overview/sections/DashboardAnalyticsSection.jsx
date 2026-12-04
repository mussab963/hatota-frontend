import { useSearchParams } from 'react-router'

import AnalyticsBarChart from '../components/AnalyticsBarChart'
import ListeningCompletionChart from '../components/ListeningCompletionChart'

import {
  analyticsData,
  periodOptions,
  numberFormatter,
  getAnalyticsTotals,
  getValidPeriod,
} from '../data/analyticsData'

export default function DashboardAnalyticsSection() {
const [searchParams, setSearchParams] = useSearchParams()
const period = getValidPeriod(searchParams.get('period'))

const setPeriod = value => {
  setSearchParams(previous => {
    const params = new URLSearchParams(previous)
    params.set('period', value)
    return params
  }, { replace: true, preventScrollReset: true })
}
  const { series, completionRate } = analyticsData[period]
  const totals = getAnalyticsTotals(series)

  return (
    <section
      aria-labelledby="analytics-title"
      className="@container flex min-w-0 flex-col gap-8
        rounded-2xl bg-white p-5 text-primary sm:p-6
        dark:bg-white/5 dark:text-white

        [--chart-blue-start:var(--color-primary)]
        [--chart-blue-end:#7188cc]
        [--chart-gold-start:var(--color-secondary)]
        [--chart-gold-end:var(--color-gold)]
        [--chart-grid:#e5e7eb]
        [--chart-track:#e9edf5]
        [--chart-text:var(--color-primary)]
        [--chart-surface:#ffffff]

        dark:[--chart-blue-start:#a5b4fc]
        dark:[--chart-blue-end:#4f64ac]
        dark:[--chart-gold-start:#ffe69a]
        dark:[--chart-gold-end:#c99016]
        dark:[--chart-grid:#374151]
        dark:[--chart-track:#ffffff12]
        dark:[--chart-text:#cbd5e1]
        dark:[--chart-surface:#191c30]"
    >
      {/* Header */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2
            id="analytics-title"
            className="font-display text-xl"
          >
            تحليل النمو والاستماع ومسح رموز QR
          </h2>

          <p className="mt-2 text-xs opacity-60">
            متابعة نشاط الاستماع واستخدام رموز QR
            خلال الفترات المختلفة.
          </p>
        </div>

        <div
          role="group"
          aria-label="الفترة الزمنية"
          className="flex gap-1 rounded-xl bg-primary/5 p-1
            dark:bg-white/5"
        >
          {periodOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={period === value}
              onClick={() => setPeriod(value)}
              className={`cursor-pointer rounded-lg px-4 py-2
                text-xs transition-colors
                focus-visible:outline-2 focus-visible:outline-gold ${
                  period === value
                    ? 'bg-primary text-white'
                    : 'hover:bg-primary/10 dark:hover:bg-white/10'
                }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Analytics Charts */}

      <div
        className="grid min-w-0 items-center gap-8
          @min-[760px]:grid-cols-[minmax(0,3fr)_minmax(200px,1fr)]"
      >
        <div className="flex min-w-0 flex-col gap-5">
          <div className="flex flex-wrap gap-8">
            <div>
              <bdi className="text-2xl font-bold tabular-nums">
                {numberFormatter.format(totals.listening)}
              </bdi>

              <p className="mt-1 text-xs opacity-60">
                إجمالي دقائق الاستماع
              </p>
            </div>

            <div>
              <bdi className="text-2xl font-bold tabular-nums">
                {numberFormatter.format(totals.scans)}
              </bdi>

              <p className="mt-1 text-xs opacity-60">
                إجمالي عمليات مسح QR
              </p>
            </div>
          </div>

          <AnalyticsBarChart
            key={period}
            data={series}
          />
        </div>

        <div
          className="border-t border-primary/10 pt-6
            @min-[760px]:border-t-0
            @min-[760px]:border-s
            @min-[760px]:ps-6
            @min-[760px]:pt-0
            dark:border-white/10"
        >
          <ListeningCompletionChart
            key={period}
            value={completionRate}
          />
        </div>
      </div>

      <p className="text-xs opacity-60">
        بيانات تجريبية لأغراض العرض.
      </p>
    </section>
  )
}