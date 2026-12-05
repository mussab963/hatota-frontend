
export default function PrivacySettingCard({
    icon: Icon,
    title,
    description,
    status,
    enabled,
    onToggle,
}) {
    return (
        <div className="flex flex-col gap-4 rounded-3xl border border-primary/10 bg-white p-5 font-body dark:border-white/10 dark:bg-primary/20">

            <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/5 text-primary dark:bg-white/10 dark:text-secondary">
                <Icon size={20} />
            </div>

            <h3 className="text-lg text-primary dark:text-white">
                {title}
            </h3>

            <p className="flex-1 text-xs leading-6 text-primary/70 dark:text-white/70 md:text-sm">
                {description}
            </p>

            <div className="mt-3 flex items-center justify-between gap-3">

                <span className="text-xs text-primary dark:text-white">
                    {enabled ? status : 'غير مفعّل'}
                </span>

                <button
                    type="button"
                    role="switch"
                    aria-checked={enabled}
                    aria-label={title}
                    onClick={onToggle}
                    className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:focus-visible:outline-secondary ${enabled ? 'bg-primary dark:bg-teal' : 'bg-slate-300 dark:bg-white/20'
                        }`}
                >
                    <span
                        className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-300 motion-reduce:transition-none ${enabled ? 'translate-x-0' : 'translate-x-5'
                            }`}
                    />
                </button>

            </div>

        </div>
    )
}
