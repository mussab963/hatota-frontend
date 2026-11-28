export default function Input({
    type = 'text',
    className = '',
    ...props
}) {
    return (
        <input
            type={type}
            className={`w-full min-h-11 rounded-xl border border-primary/10 bg-primary/5 px-4 py-3 font-body text-sm text-primary outline-none transition-colors duration-300 placeholder:text-primary/50 focus:border-primary disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-secondary ${className}`}
            {...props}
        />
    )
}