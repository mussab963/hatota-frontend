
export default function PlanOption({
    title,
    description,
    price,
    value,
    checked,
    onChange,
}) {
    return (
        <label className="flex h-full cursor-pointer flex-col gap-3 rounded-xl border border-primary/10 bg-primary/5 p-4 transition-colors duration-300 hover:bg-primary/10 has-checked:border-primary has-checked:bg-primary/10 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:has-checked:border-secondary">

            <div className="flex items-center justify-between gap-3">

                <div className="flex items-center gap-2">

                    <input
                        type="radio"
                        name="plan"
                        value={value}
                        checked={checked}
                        onChange={onChange}
                        required
                        className="size-4 shrink-0 accent-primary dark:accent-secondary"
                    />

                    <span className="font-body text-sm font-medium text-primary dark:text-white">
                        {title}
                    </span>

                </div>

                <span className="shrink-0 font-body text-lg font-bold text-primary dark:text-secondary">
                    {price}
                    <span className="ms-1 text-xs">ر.س</span>
                </span>

            </div>

            <p className="font-body text-xs leading-relaxed text-primary/70 dark:text-white/70">
                {description}
            </p>

        </label>
    )
}
