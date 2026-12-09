import { useSearchParams } from 'react-router'
import { LoaderCircle } from 'lucide-react'

import DashboardWelcomeSection from './DashboardWelcomeSection'
import DashboardStatsSection from './DashboardStatsSection'
import DashboardAnalyticsSection from './DashboardAnalyticsSection'
import DashboardRecentOrdersSection from './DashboardRecentOrdersSection'
import DashboardPopularWorldsSection from './DashboardPopularWorldsSection'

import useDashboardOverview from '../hooks/useDashboardOverview'

import { getValidPeriod } from '../data/analyticsData'
import { popularWorlds } from '../data/popularWorldsData'

export default function DashboardOverviewSection() {
    const [searchParams, setSearchParams] = useSearchParams()

    const period = getValidPeriod(searchParams.get('period'))

    const {
        data,
        loading,
        error,
        retry,
    } = useDashboardOverview(period)

    function handlePeriodChange(value) {
        setSearchParams(previous => {
            const params = new URLSearchParams(previous)

            params.set('period', getValidPeriod(value))

            return params
        }, {
            replace: true,
            preventScrollReset: true,
        })
    }

    const worlds = data?.topThemes?.length
        ? data.topThemes
        : popularWorlds

    return (
        <>
            <DashboardWelcomeSection />

            {loading && (
                <div
                    role="status"
                    className="flex items-center gap-2 text-sm opacity-60"
                >
                    <LoaderCircle
                        size={16}
                        className="animate-spin"
                    />

                    جارٍ تحميل بيانات لوحة التحكم...
                </div>
            )}

            {error && (
                <div
                    role="alert"
                    className="flex flex-wrap items-center
                        justify-between gap-3 rounded-xl
                        bg-red-500/10 p-4 text-sm
                        text-red-600 dark:text-red-400"
                >
                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={retry}
                        className="cursor-pointer font-bold underline"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            )}

            <DashboardStatsSection
                data={data}
                loading={loading}
            />

            <DashboardAnalyticsSection
                listening={data?.listening}
                series={data?.series ?? []}
                period={period}
                onPeriodChange={handlePeriodChange}
            />

            <DashboardRecentOrdersSection />

            <DashboardPopularWorldsSection
                worlds={worlds}
                period={period}
                loading={loading}
            />
        </>
    )
}