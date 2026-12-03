import {
  BookOpen,
  UsersRound,
  Building2,
  TrendingUp,
} from 'lucide-react'

// Mock Data
const dashboardStats = [
  {
    id: 'stories',
    title: 'إجمالي القصص المنشأة',
    value: 28450,
    change: 18.4,
    changeUnit: '%',
    description: 'مقارنة بالشهر السابق',
    details: ['منها اليوم: 1,240 قصة سحرية'],
  },
  {
    id: 'users',
    title: 'المستخدمون النشطون',
    value: 14820,
    change: 12.1,
    changeUnit: '%',
    description: 'تفاعل عالٍ هذا المساء',
    details: [
      'أولياء أمور: 12.9k',
      '1,880 مربية ومعلمة',
    ],
  },
  {
    id: 'schools',
    title: 'المدارس والجهات الشريكة',
    value: 94,
    change: 6,
    changeUnit: 'مدارس',
    description: 'انضمت هذا الأسبوع',
    details: [
      '380 صف نشط',
      '5,600 بطاقة استماع',
    ],
  },
  {
    id: 'revenue',
    title: 'إجمالي الإيرادات المحققة',
    value: 184250,
    unit: 'ر.س',
    change: 24.8,
    changeUnit: '%',
    description: 'نمو الاشتراكات الشهرية',
    details: [
      '1,840 اشتراك عائلي',
      '620 بطاقة إهداء',
    ],
  },
]

// Card Configuration
const cardConfig = {
  stories: { icon: BookOpen },
  users: { icon: UsersRound },
  schools: { icon: Building2 },
  revenue: { featured: true },
}

// Style Variants
const variants = {
  default: {
    card: 'bg-white text-primary dark:bg-white/5 dark:text-white',
    muted: 'text-primary/60 dark:text-white/60',
    value: 'text-primary dark:text-white',
    badge: 'bg-primary/5 text-primary dark:bg-white/10 dark:text-secondary',
  },
  featured: {
    card: 'bg-primary text-white',
    muted: 'text-white/80',
    value: 'text-orange',
    badge: 'bg-secondary text-primary',
  },
}

const numberFormatter = new Intl.NumberFormat('en-US')

// Stat Card
function StatCard({ stat }) {
  const {
    title,
    value,
    unit,
    change,
    changeUnit,
    description,
    details,
  } = stat

  const { icon: Icon, featured } = cardConfig[stat.id] ?? {}
  const styles = featured ? variants.featured : variants.default

  return (
    <article
      className={`flex min-h-[228px] min-w-0 flex-col
        justify-between gap-6 rounded-2xl p-5 ${styles.card}`}
    >
      {/* Card Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className={`text-xs leading-relaxed ${styles.muted}`}>
            {title}
          </h3>

          <div className="mt-3 flex flex-wrap items-baseline gap-2">
            <span
              dir="ltr"
              className={`text-2xl font-bold tabular-nums ${styles.value}`}
            >
              {numberFormatter.format(value)}
            </span>

            {unit && <span className="text-xs">{unit}</span>}
          </div>
        </div>

        {Icon && (
          <div
            className="flex size-11 shrink-0 items-center
              justify-center rounded-xl bg-secondary text-primary"
          >
            <Icon size={22} aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Card Footer */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1
              rounded-full px-2.5 py-1 text-xs ${styles.badge}`}
          >
            {change > 0 && (
              <TrendingUp size={12} aria-hidden="true" />
            )}

            <bdi>
              {change > 0 ? '+' : ''}
              {numberFormatter.format(change)}
              {changeUnit === '%' ? '%' : ` ${changeUnit}`}
            </bdi>
          </span>

          <span className={`text-xs ${styles.muted}`}>
            {description}
          </span>
        </div>

        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {details.map((detail, index) => (
            <li key={detail} className="flex items-center gap-3">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="size-1 rounded-full bg-current"
                />
              )}

              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

// Dashboard Stats Section
export default function DashboardStatsSection() {
  return (
    <section
      aria-label="المؤشرات الرئيسية للوحة التحكم"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      {dashboardStats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </section>
  )
}