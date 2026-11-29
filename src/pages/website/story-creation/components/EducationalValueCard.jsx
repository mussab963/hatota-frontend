export default function EducationalValueCard({
    icon: Icon,
    label,
    value,
    checked,
    onChange
}) {
    return (
        <label className="block cursor-pointer">

            <input
                type="checkbox"
                name="storyValues"
                value={value}
                checked={checked}
                onChange={onChange}
                className="peer sr-only"
            />

            <span className="
                flex h-full min-h-18 flex-col
                items-center justify-center gap-2
                rounded-xl border border-primary/10
                bg-primary/10 p-3
                font-body text-xs text-center text-primary/80
                transition-colors duration-300
                hover:border-primary/30
                peer-checked:border-primary
                peer-checked:bg-primary
                peer-checked:text-white
                peer-focus-visible:ring-2
                peer-focus-visible:ring-primary
                dark:border-white/10
                dark:bg-white/10
                dark:text-white/80
                dark:hover:border-secondary/50
                dark:peer-checked:border-secondary
                dark:peer-checked:bg-secondary
                dark:peer-checked:text-primary
                dark:peer-focus-visible:ring-secondary
            ">
                <Icon size={20} aria-hidden="true" />

                {label}
            </span>

        </label>
    )
}