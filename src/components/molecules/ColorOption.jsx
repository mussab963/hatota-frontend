import { Check } from 'lucide-react'

export default function ColorOption({
    color,
    label,
    defaultChecked = false,
}) {
    return (
        <label className="cursor-pointer">
            <input
                type="radio"
                name="coverColor"
                value={color}
                defaultChecked={defaultChecked}
                aria-label={label}
                className="peer sr-only"
            />

            <span
                title={label}
                style={{ backgroundColor: color }}
                className="flex size-8 items-center peer-checked:[&>svg]:opacity-100 justify-center rounded-full text-white transition-all duration-300 hover:scale-110 peer-checked:ring-2 peer-checked:ring-primary peer-checked:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-primary dark:peer-checked:ring-secondary dark:ring-offset-[#191C30]"
            >
                <Check size={16} aria-hidden="true" className="opacity-0" />
            </span>
        </label>
    )
}