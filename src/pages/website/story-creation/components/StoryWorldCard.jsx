export default function StoryWorldCard({
    image,
    title,
    description,
    value,
    checked,
    onChange
}) {
    return (
        <label className="
            flex min-h-20 cursor-pointer items-center gap-3
            rounded-xl border border-primary/10
            bg-primary/10 p-3
            transition-colors duration-300
            hover:border-primary/30
            has-checked:border-primary
            dark:border-white/10 dark:bg-white/10
            dark:has-checked:border-secondary
        ">
            <img
                src={image}
                alt=""
                loading="lazy"
                className="size-16 shrink-0 rounded-lg object-cover"
            />

            <div className="min-w-0 flex-1 space-y-2">
                <h3 className="font-body text-sm text-primary dark:text-white">
                    {title}
                </h3>

                <p className="font-body text-xs leading-relaxed text-primary/70 dark:text-white/70">
                    {description}
                </p>
            </div>

            <input
                type="radio"
                name="storyTheme"
                value={value}
                checked={checked}
                onChange={onChange}
                required
                className="size-4 shrink-0 accent-primary dark:accent-secondary"
            />
        </label>
    )
}