export default function StoryValueOption({
    icon: Icon,
    label,
    value,
}) {
    return (
        <label className="block cursor-pointer">
            <input
                type="checkbox"
                name="storyValues"
                value={value}
                className="peer sr-only"
            />

            <span className="flex h-full min-h-20 flex-col items-center justify-center gap-2 rounded-xl border border-primary/10 bg-primary/5 p-3 text-center font-body text-xs text-primary/80 transition-all duration-300 hover:bg-primary/10 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary dark:border-white/10 dark:bg-white/5 dark:text-white/80 dark:hover:bg-white/10 dark:peer-checked:border-secondary dark:peer-checked:bg-secondary dark:peer-checked:text-primary">

                <Icon size={20} aria-hidden="true" />

                {label}
            </span>
        </label>
    )
}