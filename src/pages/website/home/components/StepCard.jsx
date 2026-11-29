export default function StepCard({
    number,
    icon: Icon,
    title,
    description,
}) {
    return (
        <article className="relative flex flex-col items-center gap-3 rounded-2xl border border-primary/15 bg-white px-5 pb-6 pt-9 text-center font-body shadow-md shadow-primary/10 transition-colors duration-300 dark:border-white/10 dark:bg-primary/20">

            <span className="absolute -top-4 flex size-9 items-center justify-center rounded-full bg-secondary font-bold text-primary">
                {number}
            </span>

            {Icon && (
                <Icon
                    size={36}
                    strokeWidth={1.8}
                    className="text-primary dark:text-secondary"
                    aria-hidden="true"
                />
            )}

            <h3 className="text-lg font-medium text-primary dark:text-white">
                {title}
            </h3>

            <p className="text-sm leading-relaxed text-primary/80 dark:text-white/80">
                {description}
            </p>

        </article>
    )
}