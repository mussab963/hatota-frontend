import { CirclePlay, ChartNoAxesColumn } from 'lucide-react'

export default function ChapterCard({
    number,
    title,
    timeRange,
    description,
    isActive = false,
    onSelect,
}) {
    return (
        <button
            type="button"
            onClick={onSelect}
            disabled={!onSelect}
            aria-current={isActive ? 'true' : undefined}
            className={`flex w-full items-center gap-4 rounded-2xl border border-primary/5 p-4 text-start transition-all duration-300 enabled:hover:-translate-y-1 enabled:hover:shadow-md disabled:cursor-not-allowed dark:border-white/10 ${isActive
                    ? 'bg-primary/5 dark:bg-primary/30'
                    : 'bg-white dark:bg-white/5'
                }`}
        >

            <span
                className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-body text-sm ${isActive
                        ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                        : 'bg-primary/5 text-primary dark:bg-white/10 dark:text-white'
                    }`}
            >
                {number}
            </span>

            <div className="min-w-0 flex-1 space-y-2 font-body">

                <div className="flex items-center gap-2">
                    <h3 className="text-sm text-primary dark:text-white">
                        {title}
                    </h3>

                    {isActive && (
                        <span className="size-2 shrink-0 rounded-full bg-gold" />
                    )}
                </div>

                <p className="text-xs text-primary/70 dark:text-white/70">
                    <span dir="ltr">{timeRange}</span>
                    {' • '}
                    {description}
                </p>

            </div>

            {isActive ? (
                <ChartNoAxesColumn
                    size={20}
                    className="shrink-0 text-primary dark:text-secondary"
                />
            ) : (
                <CirclePlay
                    size={20}
                    className="shrink-0 text-primary/50 dark:text-white/50"
                />
            )}

        </button>
    )
}