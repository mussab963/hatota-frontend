export default function DurationOption({
    label,
    value,
    checked,
    onChange
}) {
    return (
        <label className="block cursor-pointer">

            <input
                type="radio"
                name="storyDuration"
                value={value}
                checked={checked}
                onChange={onChange}
                required
                className="peer sr-only"
            />

            <span className="
                flex min-h-11 items-center justify-center
                rounded-xl border border-primary/10
                bg-primary/10 px-3 py-3
                font-body text-sm text-primary
                transition-colors duration-300
                hover:border-primary/30

                peer-checked:border-primary
                peer-checked:bg-primary
                peer-checked:text-white

                peer-focus-visible:ring-2
                peer-focus-visible:ring-primary

                dark:border-white/10
                dark:bg-white/10
                dark:text-white
                dark:hover:border-secondary/50

                dark:peer-checked:border-secondary
                dark:peer-checked:bg-secondary
                dark:peer-checked:text-primary
                dark:peer-focus-visible:ring-secondary
            ">
                {label}
            </span>

        </label>
    )
}