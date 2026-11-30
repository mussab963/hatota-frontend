import { Play } from 'lucide-react'

export default function NarratorCard({
    title,
    description,
    initial,
    value,
    checked,
    onChange
}) {
    return (
        <div className="
            flex min-h-20 items-center gap-4
            rounded-xl border border-primary/10
            bg-primary/10 p-4
            transition-colors duration-300
            has-checked:border-primary
            dark:border-white/10
            dark:bg-white/10
            dark:has-checked:border-secondary
        ">
            <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">

                <input
                    type="radio"
                    name="narrator"
                    value={value}
                    checked={checked}
                    onChange={onChange}
                    required
                    className="size-4 shrink-0 accent-primary dark:accent-secondary"
                />

                <span className="
                    flex size-11 shrink-0 items-center justify-center
                    rounded-full bg-secondary
                    font-display text-lg text-primary
                ">
                    {initial}
                </span>

                <div className="min-w-0 flex-1 space-y-1">

                    <h3 className="font-body text-sm text-primary dark:text-white">
                        {title}
                    </h3>

                    <p className="font-body text-xs leading-relaxed text-primary/70 dark:text-white/70">
                        {description}
                    </p>

                </div>

            </label>

            <button
                type="button"
                aria-label={`الاستماع إلى عينة صوت ${title} - غير متاحة حالياً`}
                disabled
                className="
                    flex size-10 shrink-0 items-center justify-center
                    rounded-full bg-primary text-white
                    disabled:cursor-not-allowed disabled:opacity-60
                    dark:bg-secondary dark:text-primary
                "
            >
                <Play size={18} aria-hidden="true" />
            </button>

        </div>
    )
}