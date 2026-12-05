
import { Play, Pause } from 'lucide-react'

export default function StoryCoverCard({
    image,
    title,
    badge,
    isPlaying = false,
    onPlay,
}) {
    return (
        <div className="relative isolate w-full overflow-hidden rounded-2xl bg-primary shadow-md">

            <img
                src={image}
                alt={title}
                className="block aspect-square w-full object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-black/10" />

            {badge && (
                <span className="absolute end-4 top-4 rounded-full bg-primary px-3 py-1.5 font-body text-xs text-white">
                    {badge}
                </span>
            )}

            <button
                type="button"
                onClick={onPlay}
                disabled={!onPlay}
                aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل القصة'}
                className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-lg transition-transform duration-300 enabled:hover:scale-110 disabled:cursor-not-allowed"
            >
                {isPlaying ? <Pause size={22} /> : <Play size={22} />}
            </button>

            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 font-body text-xs text-white">

                <span>✨ إصدار صوتي وبصري عالي الجودة</span>

                <span className="rounded-md bg-white/30 px-2 py-1 backdrop-blur-sm">
                    HD Audio
                </span>

            </div>

        </div>
    )
}
