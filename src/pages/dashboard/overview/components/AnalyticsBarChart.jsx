import { useId } from 'react'

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'

import { numberFormatter } from '../data/analyticsData'

const seriesConfig = [
  {
    key: 'listening',
    label: 'عدد الاستماعات',
    start: 'var(--chart-blue-start)',
    end: 'var(--chart-blue-end)',
    orientation: 'right',
  },
  {
    key: 'stories',
    label: 'عدد القصص',
    start: 'var(--chart-gold-start)',
    end: 'var(--chart-gold-end)',
    orientation: 'left',
  },
]

const tickStyle = {
  fill: 'var(--chart-text)',
  fontSize: 11,
}

const tooltipStyle = {
  backgroundColor: 'var(--chart-surface)',
  border: '1px solid var(--chart-grid)',
  borderRadius: '12px',
  color: 'var(--chart-text)',
  fontSize: '12px',
}

function formatAxis(value) {
  return value >= 1000
    ? `${numberFormatter.format(value / 1000)}k`
    : value
}

export default function AnalyticsBarChart({ data = [] }) {
  const chartId = useId()

  if (!data.length) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl bg-primary/5 dark:bg-white/5 sm:h-72">
        <p role="status" className="text-sm opacity-60">
          لا توجد بيانات لهذه الفترة الزمنية.
        </p>
      </div>
    )
  }

  return (
    <div className="flex min-w-0 flex-col gap-5">
      <div dir="ltr" className="h-64 min-w-0 sm:h-72">
        <ResponsiveContainer
          width="100%"
          height="100%"
          debounce={100}
        >
          <BarChart
            data={data}
            accessibilityLayer
            barGap={7}
            barCategoryGap="30%"
            margin={{ top: 10, right: 4, bottom: 8, left: 4 }}
          >
            <defs>
              {seriesConfig.map(({ key, start, end }) => (
                <linearGradient
                  key={key}
                  id={`${chartId}-${key}`}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor={start} />
                  <stop offset="100%" stopColor={end} />
                </linearGradient>
              ))}
            </defs>

            <CartesianGrid
              vertical={false}
              stroke="var(--chart-grid)"
              strokeDasharray="3 5"
              strokeOpacity={0.5}
            />

            <XAxis
              dataKey="label"
              reversed
              axisLine={false}
              tickLine={false}
              tickMargin={12}
              tick={tickStyle}
            />

            {seriesConfig.map(({ key, orientation }) => (
              <YAxis
                key={key}
                yAxisId={key}
                orientation={orientation}
                domain={[0, 'auto']}
                axisLine={false}
                tickLine={false}
                tickFormatter={formatAxis}
                tick={tickStyle}
                width={42}
              />
            ))}

            <Tooltip
              cursor={{ fill: 'var(--chart-track)' }}
              contentStyle={tooltipStyle}
              itemStyle={{ color: 'var(--chart-text)' }}
              labelStyle={{ color: 'var(--chart-text)' }}
              formatter={value => numberFormatter.format(value)}
            />

            {seriesConfig.map(({ key, label }) => (
              <Bar
                key={key}
                yAxisId={key}
                dataKey={key}
                name={label}
                fill={`url(#${chartId}-${key})`}
                radius={[8, 8, 0, 0]}
                maxBarSize={28}
                isAnimationActive="auto"
                animationBegin={0}
                animationDuration={1000}
                animationEasing="ease-out"
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap justify-center gap-5">
        {seriesConfig.map(({ key, label, start, orientation }) => (
          <span
            key={key}
            className="flex items-center gap-2 text-xs text-primary/70 dark:text-white/70"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{ backgroundColor: start }}
            />

            {label}

            <span>
              ({orientation === 'right' ? 'يمين' : 'يسار'})
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}