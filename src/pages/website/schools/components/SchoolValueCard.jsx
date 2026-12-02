import { Star } from "lucide-react";

export default function SchoolValueCard({
    value,
    onCreateStory,
    onViewStories,
}) {
    const Icon = value.icon;
    const isFeatured = value.isFeatured;

    return (
        <article
            className={`flex h-full flex-col gap-4 rounded-3xl border border-slate-200 p-5 font-body transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-white/10 ${isFeatured
                ? "bg-[#EEEFF7] shadow-sm dark:bg-[#2B3047]"
                : "bg-white dark:bg-[#22263D]"
                }`}
        >
            {/* Category and stories count */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] ${isFeatured
                        ? "bg-secondary text-primary"
                        : "bg-[#EEEFF7] text-primary dark:bg-white/10 dark:text-slate-300"
                        }`}
                >
                    {isFeatured && <Star size={12} />}

                    {value.category}
                </span>

                <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    {value.storiesCount} قصص متوفرة
                </span>
            </div>

            {/* Value information */}
            <div className="flex items-center gap-3">
                <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-2xl text-primary dark:text-secondary ${isFeatured
                        ? "bg-white dark:bg-white/10"
                        : "bg-[#EEEFF7] dark:bg-white/5"
                        }`}
                >
                    <Icon size={24} />
                </div>

                <div className="space-y-1.5">
                    <h3 className="font-display text-lg leading-snug text-primary dark:text-secondary">
                        {value.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-300">
                        {value.subtitle}
                    </p>
                </div>
            </div>

            {/* Description */}
            <p className="flex-1 text-xs leading-loose text-slate-600 dark:text-slate-400">
                {value.description}
            </p>

            {/* Card actions */}
            <div className="mt-2 flex items-stretch gap-2">
                <button
                    type="button"
                    onClick={() => onCreateStory?.(value.id)}
                    disabled={!onCreateStory}
                    className={`flex-1 rounded-xl px-3 py-2.5 text-xs transition-colors duration-300 disabled:cursor-not-allowed ${isFeatured
                        ? "bg-primary text-white hover:bg-primary/85 dark:bg-secondary dark:text-primary"
                        : "bg-[#EEEFF7] text-primary hover:bg-primary/15 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                        }`}
                >
                    {isFeatured
                        ? "إنشاء قصة حول هذا السلوك"
                        : "إنشاء قصة تفاعلية"}
                </button>

                <button
                    type="button"
                    onClick={() => onViewStories?.(value.id)}
                    disabled={!onViewStories}
                    className="shrink-0 rounded-xl bg-slate-50 px-3 py-2.5 text-xs text-primary transition-colors duration-300 hover:bg-primary/10 disabled:cursor-not-allowed dark:bg-white/5 dark:text-slate-300"
                >
                    {isFeatured
                        ? "عرض القصص"
                        : `${value.storiesCount} قصص`}
                </button>
            </div>
        </article>
    );
}
