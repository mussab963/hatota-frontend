import { popularWorlds } from '../data/popularWorldsData'

const numberFormatter = new Intl.NumberFormat('en-US')

const worldStyles = {
    forest: `
        from-orange to-[#ffbd73]
        dark:from-orange dark:to-[#ffcf91]
    `,
    space: `
        from-primary to-[#526cbd]
        dark:from-[#526cbd] dark:to-[#a5b4fc]
    `,
    school: `
        from-[#354a9c] to-[#8495dd]
        dark:from-[#6377cc] dark:to-[#b0baf5]
    `,
    ocean: `
        from-[#7d879e] to-[#b4bdce]
        dark:from-[#8491aa] dark:to-[#cbd5e1]
    `,
}

function PopularWorldBar({ world, percentage }) {
    return (
        <div className="flex min-w-0 flex-col gap-3">

            {/* World Information */}
            <div className="flex flex-wrap items-center justify-between gap-2">

                <h3 className="text-sm leading-relaxed">
                    {world.name}
                </h3>

                <div className="flex shrink-0 items-center gap-2 text-xs">

                    <bdi className="font-bold tabular-nums">
                        {percentage}%
                    </bdi>

                    <span className="text-primary/60 dark:text-white/60">
                        ({numberFormatter.format(world.count)} قصة)
                    </span>

                </div>

            </div>

            {/* Progress Track */}
            <div
                role="meter"
                aria-label={world.name}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percentage}
                className="h-2.5 w-full overflow-hidden
                    rounded-full bg-primary/5 dark:bg-white/10"
            >
                <div
                    aria-hidden="true"
                    style={{ width: `${percentage}%` }}
                    className={`
                        h-full rounded-full bg-linear-to-l
                        transition-[width] duration-700 ease-out
                        motion-reduce:transition-none
                        ${worldStyles[world.id] ?? 'from-primary to-primary/60'}
                    `}
                />
            </div>

        </div>
    )
}

export default function DashboardPopularWorldsSection() {
    const totalStories = popularWorlds.reduce(
        (total, world) => total + world.count,
        0
    )

    const sortedWorlds = [...popularWorlds].sort(
        (first, second) => second.count - first.count
    )

    return (
        <section
            aria-labelledby="popular-worlds-title"
            className="flex min-w-0 flex-col gap-8
                rounded-2xl bg-white p-5 text-primary
                sm:p-6 dark:bg-white/5 dark:text-white"
        >
            {/* Section Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">

                <div>
                    <h2
                        id="popular-worlds-title"
                        className="font-display text-xl"
                    >
                        أعلى عوالم القصص طلباً هذا الأسبوع
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed
                        text-primary/60 dark:text-white/60"
                    >
                        تساعد هذه البيانات كتاب السيناريو ومطوري
                        الأصوات على تعزيز المكتبة القصصية.
                    </p>
                </div>

                <span className="text-xs text-primary/60 dark:text-white/60">
                    كافة الطلبات الفردية
                </span>

            </div>

            {/* Popular Worlds */}
            <div className="flex flex-col gap-6">

                {sortedWorlds.map((world) => {
                    const percentage = totalStories > 0
                        ? Math.round((world.count / totalStories) * 100)
                        : 0

                    return (
                        <PopularWorldBar
                            key={world.id}
                            world={world}
                            percentage={percentage}
                        />
                    )
                })}

            </div>

        </section>
    )
}