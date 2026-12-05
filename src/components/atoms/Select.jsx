import { ChevronDown } from 'lucide-react'

export default function Select({
    options = [],
    className = '',
    ...props
}) {
    return (
        <div className="relative w-full">
            <select
                className={`min-h-11 w-full cursor-pointer appearance-none rounded-xl border border-primary/10 bg-primary/5 py-3 ps-4 pe-10 font-body text-sm text-primary outline-none transition-colors duration-300 focus:border-primary dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-secondary ${className}`}
                {...props}
            >
                {options.map(option => (
                    <option
                        key={option.value}
                        value={option.value}
                        disabled={option.disabled}
                        hidden={option.hidden}
                        className="bg-white text-primary dark:bg-[#191C30] dark:text-white"
                    >
                        {option.label}
                    </option>
                ))}
            </select>

            <ChevronDown
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 text-primary/60 dark:text-white/60"
            />
        </div>
    )
}