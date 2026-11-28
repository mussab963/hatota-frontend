import { Heart, Star, AudioLines, UserRound } from 'lucide-react'

export default function StoryInfo({
    title,
    tags = [],
    narrator,
    narratorDescription,
    isFavorite = false,
    onFavorite,
}) {
    return (
        <div className="space-y-5">

            {/* Title and favorite */}
            <div className="flex items-start justify-between gap-4">

                <div className="space-y-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-secondary/60 px-3 py-1 font-body text-xs text-primary">
                        <Star size={12} />
                        قصة فريدة لطفلك
                    </span>

                    <h1 className="font-display text-2xl leading-relaxed text-primary dark:text-white">
                        {title}
                    </h1>
                </div>

                <button
                    type="button"
                    onClick={onFavorite}
                    disabled={!onFavorite}
                    aria-label="إضافة للمفضلة"
                    aria-pressed={isFavorite}
                    className="shrink-0 cursor-pointer text-primary/60 transition-all duration-300 hover:scale-110 hover:text-orange dark:text-white/60"
                >
                    <Heart
                        size={22}
                        className={isFavorite ? 'fill-orange text-orange' : ''}
                    />
                </button>

            </div>

            {/* Story details */}
            <div className="flex flex-wrap gap-2">
                {tags.map(tag => (
                    <span
                        key={tag}
                        className="rounded-full bg-primary/5 px-3 py-2 font-body text-xs text-primary dark:bg-white/10 dark:text-white"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            {/* Narrator */}
            <div className="flex items-center gap-3 rounded-xl bg-primary/5 p-3 dark:bg-white/5">

                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-white dark:bg-secondary dark:text-primary">
                    <UserRound size={20} />
                </span>

                <div className="flex-1 space-y-1 font-body">
                    <h3 className="text-sm text-primary dark:text-white">
                        {narrator}
                    </h3>

                    <p className="text-xs text-primary/70 dark:text-white/70">
                        {narratorDescription}
                    </p>
                </div>

                <AudioLines size={20} className="shrink-0 text-orange" />

            </div>

        </div>
    )
}