import { useId } from 'react'
import { PieChart, Pie, ResponsiveContainer } from 'recharts'

export default function ListeningCompletionChart({ value }) {
  const gradientId = useId()

  const hasData = typeof value === 'number' && Number.isFinite(value)

  const percentage = hasData
    ? Math.min(100, Math.max(0, value))
    : 0

  const data = [
    {
      name: 'مكتمل',
      value: percentage,
      fill: `url(#${gradientId})`,
    },
    {
      name: 'غير مكتمل',
      value: 100 - percentage,
      fill: 'var(--chart-track)',
    },
  ]

  return (
    <div className="flex min-w-0 flex-col items-center gap-4">
      <div
        role="img"
        aria-label={
          hasData
            ? `معدل إتمام الاستماع ${percentage}%`
            : 'معدل إتمام الاستماع غير متاح'
        }
        className="relative aspect-square w-full max-w-[220px]"
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              <linearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop
                  offset="0%"
                  stopColor="var(--chart-blue-start)"
                />

                <stop
                  offset="100%"
                  stopColor="var(--chart-blue-end)"
                />
              </linearGradient>
            </defs>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="76%"
              outerRadius="94%"
              startAngle={90}
              endAngle={-270}
              stroke="none"
              isAnimationActive="auto"
              animationDuration={1000}
              animationEasing="ease-out"
            />
          </PieChart>
        </ResponsiveContainer>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2"
        >
          <bdi className="text-3xl font-bold tabular-nums">
            {hasData ? `${percentage}%` : '—'}
          </bdi>

          <span className="text-xs opacity-60">
            {hasData ? 'نسبة الإتمام' : 'لا توجد بيانات'}
          </span>
        </div>
      </div>

      <div className="text-center">
        <h3 className="text-sm font-bold">
          معدل إتمام الاستماع
        </h3>

        <p className="mt-2 text-xs opacity-60">
          نسبة جلسات الاستماع المكتملة
        </p>
      </div>
    </div>
  )
}