import { Timer, BookOpen } from 'lucide-react'

export default function LibraryStoryCover({ story }) {
    const duration = story.durationSeconds ?? 0
    const minutes = Math.floor(duration / 60)
    const seconds = duration % 60

    const formattedDuration =
        `${minutes}:${String(seconds).padStart(2, '0')}`

    return (
        <div className="relative aspect-[3/2] overflow-hidden rounded-t-2xl bg-primary/5 font-body dark:bg-white/5">

            <div className="flex h-full flex-col items-center justify-center gap-3 text-primary/50 dark:text-secondary/50">
                <BookOpen size={48} />

                <span className="text-xs">
                    {story.description}
                </span>
            </div>

            <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1.5 text-[10px] text-white">
                {story.badge}
            </span>

            <span className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1.5 text-[10px] text-primary">
                {story.childName}
            </span>

            {story.durationSeconds != null && (
                <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[10px] text-primary shadow-sm">
                    <Timer size={13} />
                    <span dir="ltr">{formattedDuration}</span>
                </span>
            )}

        </div>
    )
}