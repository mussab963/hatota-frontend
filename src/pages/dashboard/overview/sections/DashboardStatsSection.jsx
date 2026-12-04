import { useState } from 'react'
import { BookOpen, UsersRound, Building2, TrendingUp } from 'lucide-react'
import { numberFormatter } from '../data/analyticsData'

const dashboardStats = [
  {
    id: 'stories',
    title: 'إجمالي القصص المنشأة',
    icon: BookOpen,
    value: 28450,
    change: 18.4,
    changeUnit: '%',
    description: 'مقارنة بالشهر السابق',
    details: ['منها اليوم: 1,240 قصة سحرية'],
  },
  {
    id: 'users',
    title: 'المستخدمون النشطون',
    icon: UsersRound,
    value: 14820,
    change: 12.1,
    changeUnit: '%',
    description: 'تفاعل عالٍ هذا المساء',
    details: ['أولياء أمور: 12.9k', '1,880 مربية ومعلمة'],
  },
  {
    id: 'schools',
    title: 'المدارس والجهات الشريكة',
    icon: Building2,
    value: 94,
    change: 6,
    changeUnit: 'مدارس',
    description: 'انضمت هذا الأسبوع',
    details: ['380 صف نشط', '5,600 بطاقة استماع'],
  },
  {
    id: 'revenue',
    title: 'إجمالي الإيرادات المحققة',
    value: 184250,
    unit: 'ر.س',
    change: 24.8,
    changeUnit: '%',
    description: 'نمو الاشتراكات الشهرية',
    details: ['1,840 اشتراك عائلي', '620 بطاقة إهداء'],
    featured: true,
  },
]

const variants = {
  default: {
    card: 'bg-white text-primary dark:bg-white/5 dark:text-white',
    badge: 'bg-primary/5 dark:bg-white/10 dark:text-secondary',
    selected: 'border-primary dark:border-secondary',
    hover: 'hover:border-primary/30 dark:hover:border-secondary/30',
  },
  featured: {
    card: 'bg-primary text-white',
    badge: 'bg-secondary text-primary',
    selected: 'border-secondary',
    hover: 'hover:border-secondary/40',
  },
}

const cardClass = `
  flex min-h-[228px] min-w-0 w-full flex-col justify-between
  gap-6 rounded-2xl border-2 p-5 text-start cursor-pointer
  transition-all duration-200 ease-out
  motion-safe:active:scale-[0.98]
  motion-reduce:transition-none
  focus-visible:outline-2 focus-visible:outline-gold
  focus-visible:outline-offset-2
`

function StatCard({ stat, selected, onSelect }) {
  const {
    title, value, unit, change, changeUnit,
    description, details, icon: Icon, featured,
  } = stat

  const styles = featured ? variants.featured : variants.default

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={`${cardClass} ${styles.card} ${
        selected
          ? `${styles.selected} shadow-lg shadow-primary/20 dark:shadow-secondary/10`
          : `border-transparent hover:shadow-md ${styles.hover}`
      }`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="min-w-0">
          <span className="block text-xs leading-relaxed opacity-70">
            {title}
          </span>

          <span className="mt-3 flex flex-wrap items-baseline gap-2">
            <bdi className={`text-2xl font-bold tabular-nums ${featured ? 'text-orange' : ''}`}>
              {numberFormatter.format(value)}
            </bdi>

            {unit && <span className="text-xs">{unit}</span>}
          </span>
        </span>

        {Icon && (
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
            <Icon size={22} aria-hidden="true" />
          </span>
        )}
      </span>

      <span className="flex flex-col gap-3">
        <span className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${styles.badge}`}>
            {change > 0 && <TrendingUp size={12} aria-hidden="true" />}

            <bdi>
              {change > 0 ? '+' : ''}
              {numberFormatter.format(change)}
              {changeUnit === '%' ? '%' : ` ${changeUnit}`}
            </bdi>
          </span>

          <span className="text-xs opacity-70">{description}</span>
        </span>

        <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          {details.map((detail, index) => (
            <span key={detail} className="flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="size-1 rounded-full bg-current" />
              )}
              {detail}
            </span>
          ))}
        </span>
      </span>
    </button>
  )
}

export default function DashboardStatsSection() {
  const [selectedCard, setSelectedCard] = useState(null)

  const handleSelect = id =>
    setSelectedCard(previous => previous === id ? null : id)

  return (
    <section
      aria-label="المؤشرات الرئيسية للوحة التحكم"
      className="@container"
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 @min-[450px]:grid-cols-2 @min-[950px]:grid-cols-4">
        {dashboardStats.map(stat => (
          <StatCard
            key={stat.id}
            stat={stat}
            selected={selectedCard === stat.id}
            onSelect={() => handleSelect(stat.id)}
          />
        ))}
      </div>
    </section>
  )
}