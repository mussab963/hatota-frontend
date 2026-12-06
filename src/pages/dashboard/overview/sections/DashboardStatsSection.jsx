import { useState } from 'react'
import {
    BookOpen,
    UsersRound,
    Building2,
    TrendingUp,
} from 'lucide-react'

import { numberFormatter } from '../data/analyticsData'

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

function formatValue(value) {
    return value == null ? '—' : numberFormatter.format(value)
}

function formatChange(value) {
    if (value == null) return 'النمو غير متاح'

    return `${value > 0 ? '+' : ''}${formatValue(value)}%`
}

function StatCard({ stat, selected, onSelect, loading }) {
    const {
        title,
        value,
        unit,
        badge,
        description,
        details,
        icon: Icon,
        featured,
    } = stat

    const styles = featured ? variants.featured : variants.default

    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onSelect}
            disabled={loading}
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
                        <bdi className={`text-2xl font-bold tabular-nums ${
                            featured ? 'text-orange' : ''
                        }`}>
                            {loading ? '...' : formatValue(value)}
                        </bdi>

                        {unit && (
                            <span className="text-xs">{unit}</span>
                        )}
                    </span>
                </span>

                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon size={22} aria-hidden="true" />
                </span>
            </span>

            <span className="flex flex-col gap-3">
                <span className="flex flex-wrap items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs ${styles.badge}`}>
                        {badge}
                    </span>

                    <span className="text-xs opacity-70">
                        {description}
                    </span>
                </span>

                <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    {details.map((detail, index) => (
                        <span key={index} className="flex items-center gap-2">
                            {index > 0 && (
                                <span
                                    aria-hidden="true"
                                    className="size-1 rounded-full bg-current"
                                />
                            )}
                            {detail}
                        </span>
                    ))}
                </span>
            </span>
        </button>
    )
}

export default function DashboardStatsSection({ data, loading }) {
    const [selectedCard, setSelectedCard] = useState(null)

    const dashboardStats = [
        {
            id: 'stories',
            title: 'إجمالي القصص',
            icon: BookOpen,
            value: data?.stories?.total,
            badge: formatChange(data?.stories?.changePercent),
            description: 'نسبة النمو',
            details: [
                `قصص جديدة: ${formatValue(data?.stories?.new)}`,
                `الاستماعات: ${formatValue(data?.listening?.listens)}`,
            ],
        },
        {
            id: 'users',
            title: 'المستخدمون النشطون',
            icon: UsersRound,
            value: data?.activeUsers?.total,
            badge: formatChange(data?.activeUsers?.changePercent),
            description: 'نسبة النمو',
            details: [
                `أولياء الأمور: ${formatValue(data?.activeUsers?.parents)}`,
                `حسابات المدارس: ${formatValue(data?.activeUsers?.schoolAccounts)}`,
            ],
        },
        {
            id: 'schools',
            title: 'إجمالي المدارس',
            icon: Building2,
            value: data?.schools?.total,
            badge: `جديدة: ${formatValue(data?.schools?.new)}`,
            description: 'المدارس الجديدة',
            details: [
                `الصفوف: ${formatValue(data?.schools?.classrooms)}`,
                `البطاقات المطبوعة: ${formatValue(data?.schools?.printedCards)}`,
            ],
        },
        {
            id: 'revenue',
            title: 'إجمالي الإيرادات المحققة',
            icon: TrendingUp,
            value: data?.revenue?.total,
            unit: 'ر.س',
            badge: formatChange(data?.revenue?.changePercent),
            description: 'نسبة النمو',
            details: [
                `اشتراكات عائلية: ${formatValue(data?.revenue?.activeFamilySubscriptions)}`,
                `بطاقات إهداء مباعة: ${formatValue(data?.revenue?.giftCardsSold)}`,
            ],
            featured: true,
        },
    ]

    return (
        <section
            aria-label="المؤشرات الرئيسية للوحة التحكم"
            aria-busy={loading}
            className="@container"
        >
            <div className="grid min-w-0 grid-cols-1 gap-4 @min-[450px]:grid-cols-2 @min-[950px]:grid-cols-4">
                {dashboardStats.map(stat => (
                    <StatCard
                        key={stat.id}
                        stat={stat}
                        loading={loading}
                        selected={selectedCard === stat.id}
                        onSelect={() => setSelectedCard(previous =>
                            previous === stat.id ? null : stat.id
                        )}
                    />
                ))}
            </div>
        </section>
    )
}