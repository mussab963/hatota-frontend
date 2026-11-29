export default function FeatureCard({
    icon: Icon,
    title,
    description,
}) {
    return (
        <article className="flex h-full flex-col items-center gap-4 rounded-2xl border border-primary/15 bg-white p-5 text-center font-body shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-primary/20">

            <div className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <h3 className="text-lg font-medium text-primary dark:text-white">
                {title}
            </h3>

            <p className="text-sm leading-relaxed text-primary/80 dark:text-white/80">
                {description}
            </p>

        </article>
    )
}