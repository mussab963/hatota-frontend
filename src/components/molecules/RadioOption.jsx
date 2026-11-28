export default function RadioOption({
    name,
    value,
    label,
    defaultChecked = false,
    required = false,
}) {
    return (
        <label className="block cursor-pointer">
            <input
                type="radio"
                name={name}
                value={value}
                defaultChecked={defaultChecked}
                required={required}
                className="peer sr-only"
            />

            <span className="flex min-h-11 items-center justify-center rounded-xl border border-primary/10 bg-primary/5 px-3 py-3 text-center font-body text-sm text-primary transition-colors duration-300 hover:bg-primary/10 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:peer-checked:border-secondary dark:peer-checked:bg-secondary dark:peer-checked:text-primary">
                {label}
            </span>
        </label>
    )
}