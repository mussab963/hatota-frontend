export default function StoriesHeaderSection({ activeCount = 1284 }) {
  return (
    <section
      aria-labelledby="stories-title"
      className="flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-secondary px-3 py-1 text-primary">
          إدارة المحتوى
        </span>

        <span className="text-primary/60 dark:text-white/60">
          {activeCount.toLocaleString('en-US')} قصة نشطة
        </span>
      </div>

      <h1
        id="stories-title"
        className="font-display text-xl sm:text-2xl"
      >
        القصص والمحتوى
      </h1>

      <p className="text-sm leading-relaxed text-primary/60 dark:text-white/60">
        إدارة القصص الصوتية المولدة بالذكاء الاصطناعي، ورموز الاستجابة
        السريعة (QR)، والقوالب التربوية ونبرات السرد.
      </p>
    </section>
  )
}