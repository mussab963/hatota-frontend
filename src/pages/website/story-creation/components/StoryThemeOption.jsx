export default function StoryThemeOption({
    image,
    title,
    description,
    value,
    defaultChecked = false,
}) {
    return (
        <label className="flex min-h-20 cursor-pointer items-center gap-3 rounded-xl border border-primary/10 bg-primary/5 p-3 transition-colors duration-300 hover:bg-primary/10 has-checked:border-primary/40 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:has-checked:border-secondary">

            <img
                src={image}
                alt=""
                loading="lazy"
                className="size-14 shrink-0 rounded-lg object-cover sm:size-16"
            />

            <div className="min-w-0 flex-1 space-y-1 font-body">
                <h3 className="text-sm font-medium text-primary dark:text-white">
                    {title}
                </h3>

                <p className="text-xs leading-relaxed text-primary/70 dark:text-white/70">
                    {description}
                </p>
            </div>

            <input
                type="radio"
                name="storyTheme"
                value={value}
                defaultChecked={defaultChecked}
                className="size-4 shrink-0 accent-primary dark:accent-secondary"
                required
            />

        </label>
    )
}