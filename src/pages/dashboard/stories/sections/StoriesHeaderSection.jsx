export default function StoriesHeaderSection() {
    return (
        <section
            aria-labelledby="stories-title"
            className="flex flex-col gap-3"
        >
            <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-full bg-secondary px-3 py-1 text-primary">
                    إدارة المحتوى
                </span>
            </div>

            <h1
                id="stories-title"
                className="font-display text-xl sm:text-2xl"
            >
                القصص والمحتوى
            </h1>

            <p className="text-sm leading-relaxed text-primary/60 dark:text-white/60">
                إدارة القصص الصوتية وروابط القصص ورموز الاستجابة السريعة (QR).
            </p>
        </section>
    )
}