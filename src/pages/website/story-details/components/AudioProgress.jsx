const waveBars = [
    18, 28, 36, 22, 38, 30, 42, 32,
    24, 35, 40, 26, 18, 24, 34, 28,
    16, 22, 32, 26, 18, 12,
]

function formatTime(seconds = 0) {
    const minutes = Math.floor(seconds / 60)
    const remaining = Math.floor(seconds % 60)

    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
}

export default function AudioProgress({
    currentTime = 0,
    duration = 0,
    chapter,
    onSeek,
}) {
    const progress = duration > 0
        ? Math.min(100, Math.max(0, (currentTime / duration) * 100))
        : 0

    return (
        <div className="space-y-3">

            {/* Audio waveform */}
            <div
                aria-hidden="true"
                className="flex h-12 items-end justify-between gap-1 rounded-lg bg-primary/5 px-2 pb-1 dark:bg-white/5"
            >
                {waveBars.map((height, index) => {
                    const barProgress = (index / waveBars.length) * 100
                    const isPlayed = barProgress < progress
                    const isNearProgress = progress - barProgress < 10

                    return (
                        <span
                            key={index}
                            style={{ height }}
                            className={`w-1 rounded-full transition-colors duration-300 ${isPlayed
                                    ? isNearProgress
                                        ? 'bg-orange'
                                        : 'bg-primary dark:bg-secondary'
                                    : 'bg-primary/25 dark:bg-white/20'
                                }`}
                        />
                    )
                })}
            </div>

            {/* Progress slider */}
            <div className="relative h-1.5 rounded-full bg-primary/25 focus-within:ring-2 focus-within:ring-primary dark:bg-white/20 dark:focus-within:ring-secondary">

                <div
                    className="absolute inset-y-0 start-0 rounded-full bg-linear-to-l from-orange to-primary dark:to-secondary"
                    style={{ width: `${progress}%` }}
                />

                <input
                    type="range"
                    dir="rtl"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={currentTime}
                    onChange={event => onSeek?.(Number(event.target.value))}
                    disabled={!onSeek || !duration}
                    aria-label="تقدم تشغيل القصة"
                    className="absolute inset-x-0 top-1/2 h-6 w-full -translate-y-1/2 cursor-pointer opacity-0 disabled:cursor-not-allowed"
                />

            </div>

            {/* Playback time */}
            <div className="flex items-center justify-between gap-3 font-body text-xs text-primary/80 dark:text-white/80">

                <span dir="ltr">{formatTime(currentTime)}</span>

                <span className="text-center">{chapter}</span>

                <span dir="ltr">{formatTime(duration)}</span>

            </div>

        </div>
    )
}