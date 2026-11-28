export default function ArtStyleOption({
    image,
    title,
    description,
    value,
    defaultChecked = false,
}) {
    return (
        <label className="flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-primary/10 bg-primary/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md has-checked:border-primary has-checked:ring-1 has-checked:ring-primary dark:border-white/10 dark:bg-white/5 dark:has-checked:border-secondary dark:has-checked:ring-secondary">

            <div className="overflow-hidden">
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                />
            </div>

            <div className="flex flex-1 items-start justify-between gap-2 p-3">

                <span className="space-y-2 font-body">
                    <span className="block text-sm font-medium text-primary dark:text-white">
                        {title}
                    </span>

                    <span className="block text-xs leading-relaxed text-primary/70 dark:text-white/70">
                        {description}
                    </span>
                </span>

                <input
                    type="radio"
                    name="artStyle"
                    value={value}
                    defaultChecked={defaultChecked}
                    required
                    className="mt-1 size-4 shrink-0 accent-primary dark:accent-secondary"
                />

            </div>

        </label>
    )
}