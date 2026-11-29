import { Check } from 'lucide-react'

export default function CoverColorOption({
    color,
    label,
    checked,
    onChange
}) {
    return (
        <label className="block cursor-pointer">

            <input
                type="radio"
                name="coverColor"
                value={color}
                checked={checked}
                onChange={onChange}
                aria-label={label}
                className="peer sr-only"
            />

            <span
                title={label}
                style={{ backgroundColor: color }}
                className="
                    flex size-8 items-center justify-center
                    rounded-full text-white
                    transition-all duration-300
                    hover:scale-105
                    peer-checked:ring-2
                    peer-checked:ring-primary
                    peer-checked:ring-offset-2
                    peer-checked:[&>svg]:opacity-100
                    peer-focus-visible:ring-2
                    peer-focus-visible:ring-primary
                    dark:peer-checked:ring-secondary
                    dark:peer-focus-visible:ring-secondary
                    dark:ring-offset-transparent
                "
            >
                <Check
                    size={16}
                    aria-hidden="true"
                    className="opacity-0"
                />

            </span>

        </label>
    )
}