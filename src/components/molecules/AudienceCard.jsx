export default function AudienceCard({ image, title, description }) {
    return (
        <article className="flex min-h-32 overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-primary/20">

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 px-3 py-4 font-body">
                <h1 className="text-[20px] font-bold text-primary dark:text-white">
                    {title}
                </h1>

                <p className="text-[14px] leading-relaxed text-primary/80 dark:text-white/80">
                    {description}
                </p>
            </div>

            <div className="relative w-1/2 shrink-0 overflow-hidden rounded-r-[35%] border-r-2 border-primary dark:border-secondary">
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                />
            </div>

        </article>
    )
}