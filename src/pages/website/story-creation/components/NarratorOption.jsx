import { Play, Pause } from 'lucide-react'

export default function NarratorOption({
    name,
    initial,
    description,
    value,
    defaultChecked = false,
    isPlaying = false,
    onPreview,
}) {
    return (
        <div className="flex items-center gap-3 rounded-xl border border-primary/10 bg-primary/5 p-3 transition-colors duration-300 hover:bg-primary/10 has-checked:border-primary/50 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:has-checked:border-secondary">

            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">

                <input
                    type="radio"
                    name="narrator"
                    value={value}
                    defaultChecked={defaultChecked}
                    className="size-4 shrink-0 accent-primary dark:accent-secondary"
                    required
                />

                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary/60 font-body text-primary">
                    {initial}
                </span>

                <span className="min-w-0 space-y-1 font-body">
                    <span className="block text-sm font-medium text-primary dark:text-white">
                        {name}
                    </span>

                    <span className="block text-xs leading-relaxed text-primary/70 dark:text-white/70">
                        {description}
                    </span>
                </span>

            </label>

            <button
                type="button"
                onClick={onPreview}
                disabled={!onPreview}
                aria-label={`${isPlaying ? 'إيقاف' : 'تشغيل'} عينة صوت ${name}`}
                className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:scale-105 hover:bg-primary/80 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-secondary dark:text-primary"
            >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
            </button>

        </div>
    )
}