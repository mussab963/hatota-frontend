import { Play, Pause } from 'lucide-react'
import Button from '../../../../components/atoms/Button'

export default function StoryCard({
    image,
    title,
    description,
    isPlaying = false,
    onPlay,
}) {
    return (
        <article className="group overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-primary/20">

            <div className="overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="flex items-center justify-between gap-3 p-4 font-body">
                <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-bold text-primary dark:text-white">
                        {title}
                    </h3>

                    <p className="text-xs leading-relaxed text-primary/80 dark:text-white/70">
                        {description}
                    </p>
                </div>

                <Button
                    onClick={onPlay}
                    disabled={!onPlay}
                    className="shrink-0"
                    aria-label={`${isPlaying ? 'إيقاف' : 'استمع إلى'} ${title}`}
                >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    {isPlaying ? 'إيقاف' : 'استمع'}
                </Button>
            </div>

        </article>
    )
}