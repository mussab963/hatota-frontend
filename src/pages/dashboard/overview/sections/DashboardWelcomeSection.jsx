import { CalendarDays, ChevronDown, Megaphone } from 'lucide-react'
import { useSearchParams } from 'react-router'
import { periodOptions, getValidPeriod } from '../data/analyticsData'

export default function DashboardWelcomeSection() {
  const [searchParams, setSearchParams] = useSearchParams()
  const period = getValidPeriod(searchParams.get('period'))

  const handlePeriodChange = event => {
    setSearchParams(previous => {
      const params = new URLSearchParams(previous)
      params.set('period', event.target.value)
      return params
    }, { replace: true, preventScrollReset: true })
  }

  return (
    <section
      aria-labelledby="dashboard-welcome-title"
      className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
            لوحة القيادة الذكية
          </span>

          <span className="text-xs opacity-60">
            إشراف إداري على المنصة
          </span>
        </div>

        <h1 id="dashboard-welcome-title" className="font-display text-xl sm:text-2xl">
          مرحباً بك د. كرم العتيبي
        </h1>

        <p className="text-sm leading-relaxed opacity-60">
          نظرة عامة على أداء منصة حدوتة وتحليل البيانات والمؤشرات الرئيسية.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative text-white dark:text-primary">
          <CalendarDays
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2"
          />

          <select
            value={period}
            onChange={handlePeriodChange}
            aria-label="الفترة الزمنية"
            className="min-h-11 cursor-pointer appearance-none rounded-full bg-primary ps-11 pe-10 text-sm transition-colors hover:bg-primary/90 dark:bg-secondary dark:hover:bg-secondary/80"
          >
            {periodOptions.map(({ value, fullLabel }) => (
              <option key={value} value={value} className="bg-white text-primary">
                {fullLabel}
              </option>
            ))}
          </select>

          <ChevronDown
            size={14}
            aria-hidden="true"
            className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2"
          />
        </div>

        <button
          type="button"
          className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary px-4 text-sm text-primary transition-colors hover:bg-secondary/80"
        >
          <Megaphone size={16} aria-hidden="true" />
          إنشاء إعلان عام
        </button>
      </div>
    </section>
  )
}