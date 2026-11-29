export default function ArtStyleCard({
    image,
    title,
    description,
    value,
    checked,
    onChange
}) {
    return (
        <label className="
            flex h-full cursor-pointer flex-col
            overflow-hidden rounded-xl
            border border-primary/10
            bg-primary/10
            transition-colors duration-300
            hover:border-primary/30
            has-checked:border-primary
            has-checked:ring-1
            has-checked:ring-primary
            dark:border-white/10
            dark:bg-white/10
            dark:has-checked:border-secondary
            dark:has-checked:ring-secondary
        ">
            <img
                src={image}
                alt=""
                loading="lazy"
                className="aspect-video w-full object-cover"
            />

            <div className="flex flex-1 items-start gap-3 p-3">

                <div className="min-w-0 flex-1 space-y-2">

                    <span className="block font-body text-sm text-primary dark:text-white">
                        {title}
                    </span>

                    <span className="block font-body text-xs leading-relaxed text-primary/70 dark:text-white/70">
                        {description}
                    </span>

                </div>

                <input
                    type="radio"
                    name="artStyle"
                    value={value}
                    checked={checked}
                    onChange={onChange}
                    required
                    className="mt-1 size-4 shrink-0 accent-primary dark:accent-secondary"
                />

            </div>
        </label>
    )
}