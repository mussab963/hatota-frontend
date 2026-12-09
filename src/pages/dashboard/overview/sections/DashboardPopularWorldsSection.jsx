import { numberFormatter, periodOptions } from '../data/analyticsData'

const worldStyles = [
    'from-orange to-[#ffbd73] dark:to-[#ffcf91]',
    'from-primary to-[#526cbd] dark:from-[#526cbd] dark:to-[#a5b4fc]',
    'from-[#354a9c] to-[#8495dd]',
    'from-[#7d879e] to-[#b4bdce]',
]

function PopularWorldBar({ world, percentage, index }) {
    return (
        <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm leading-relaxed">
                    {world.name}
                </h3>

                <div className="flex shrink-0 items-center gap-2 text-xs">
                    <bdi className="font-bold tabular-nums">
                        {percentage}%
                    </bdi>

                    <span className="opacity-60">
                        ({numberFormatter.format(world.count)} قصة)
                    </span>
                </div>
            </div>

            <div
                role="meter"
                aria-label={world.name}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                className="h-2.5 w-full overflow-hidden rounded-full
                    bg-primary/5 dark:bg-white/10"
            >
                <div
                    aria-hidden="true"
                    style={{ width: `${percentage}%` }}
                    className={`h-full rounded-full bg-linear-to-l
                        transition-[width] duration-700 ease-out
                        motion-reduce:transition-none
                        ${worldStyles[index % worldStyles.length]}`}
                />
            </div>
        </div>
    )
}

export default function DashboardPopularWorldsSection({
    worlds = [],
    period,
    loading,
}) {
    const totalStories = worlds.reduce(
        (total, world) => total + world.count,
        0
    )

    const sortedWorlds = [...worlds].sort(
        (first, second) => second.count - first.count
    )

    const periodLabel = periodOptions.find(
        option => option.value === period
    )?.fullLabel

    return (
        <section
            aria-labelledby="popular-worlds-title"
            aria-busy={loading}
            className="flex min-w-0 flex-col gap-8 rounded-2xl
                bg-white p-5 text-primary sm:p-6
                dark:bg-white/5 dark:text-white"
        >
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h2
                        id="popular-worlds-title"
                        className="font-display text-xl"
                    >
                        أعلى عوالم القصص طلباً
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed opacity-60">
                        تساعد هذه البيانات كتاب السيناريو ومطوري
                        الأصوات على تعزيز المكتبة القصصية.
                    </p>
                </div>

                <span className="text-xs opacity-60">
                    {periodLabel}
                </span>
            </div>

            {loading ? (
                <p role="status" className="py-8 text-center text-sm opacity-60">
                    جارٍ تحميل البيانات...
                </p>
            ) : sortedWorlds.length === 0 ? (
                <p className="rounded-xl bg-primary/5 py-8
                    text-center text-sm opacity-60 dark:bg-white/5">
                    لا توجد بيانات متاحة لهذه الفترة.
                </p>
            ) : (
                <div className="flex flex-col gap-6">
                    {sortedWorlds.map((world, index) => (
                        <PopularWorldBar
                            key={world.id}
                            world={world}
                            index={index}
                            percentage={
                                totalStories > 0
                                    ? Math.round((world.count / totalStories) * 100)
                                    : 0
                            }
                        />
                    ))}
                </div>
            )}
        </section>
    )
}