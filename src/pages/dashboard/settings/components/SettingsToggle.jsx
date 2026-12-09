export default function SettingsToggle({
    title,
    description,
    checked,
    onChange,
}) {
    return (
        <div className="flex items-center justify-between gap-4 rounded-xl bg-primary/5 p-4 dark:bg-white/5">
            <div className="min-w-0">
                <h3 className="text-sm font-bold">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed opacity-60">
                    {description}
                </p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={title}
                onClick={() => onChange(!checked)}
                className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                    checked ? 'bg-primary dark:bg-secondary' : 'bg-gray-300 dark:bg-gray-600'
                }`}
            >
                <span
                    className={`absolute top-1 size-4 rounded-full bg-white transition-all ${
                        checked ? 'start-6' : 'start-1'
                    }`}
                />
            </button>
        </div>
    )
}