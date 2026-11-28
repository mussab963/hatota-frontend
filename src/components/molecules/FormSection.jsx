export default function FormSection({
    number,
    total = 5,
    title,
    description,
    children,
}) {
    return (
        <section className="rounded-2xl border border-primary/15 bg-white p-4 transition-colors duration-300 dark:border-white/10 dark:bg-primary/20 sm:p-6">

            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-primary/10 pb-4 dark:border-white/10">

                <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary font-body text-white dark:bg-secondary dark:text-primary">
                        {number}
                    </span>

                    <div className="space-y-1">
                        <h2 className="font-display text-lg text-primary dark:text-white">
                            {title}
                        </h2>

                        {description && (
                            <p className="font-body text-xs leading-relaxed text-primary/70 dark:text-white/70">
                                {description}
                            </p>
                        )}
                    </div>
                </div>

                <span className="rounded-full bg-secondary px-3 py-1.5 font-body text-xs text-primary">
                    القسم {number} من {total}
                </span>

            </div>

            <div className="mt-5">
                {children}
            </div>

        </section>
    )
}