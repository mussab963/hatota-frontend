import {
  CalendarDays,
  ChevronDown,
  Monitor,
  Megaphone,
} from 'lucide-react'

export default function DashboardWelcomeSection() {
  return (
    <section
      aria-labelledby="dashboard-welcome-title"
     className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between"
    >
      {/* Welcome Content */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
            لوحة القيادة الذكية
          </span>

          <span className="text-xs text-primary/60 dark:text-white/60">
            إشراف إداري على المنصة
          </span>
        </div>

        <h1
          id="dashboard-welcome-title"
         className="font-display text-xl text-primary dark:text-white sm:text-2xl"
        >
          مرحباً بك د. كرم العتيبي
        </h1>

        <p className="text-sm leading-relaxed text-primary/60 dark:text-white/60">
          نظرة عامة على أداء منصة حدوتة اليوم وتحليل البيانات
          والمؤشرات الرئيسية بفعالية.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm text-white transition-colors duration-300 hover:bg-primary/90 dark:bg-secondary dark:text-primary dark:hover:bg-secondary/80"
        >
          <CalendarDays size={16} aria-hidden="true" />

          <span>آخر 30 يوماً</span>

          <ChevronDown size={14} aria-hidden="true" />
        </button>

        <button
          type="button"
          className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/10 bg-white px-4 text-sm text-primary transition-colors hover:bg-primary/5 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
        >
          <Monitor size={16} aria-hidden="true" />

          <span>إصدار كود QR لمدرسة +</span>
        </button>

        <button
          type="button"
          className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary px-4 text-sm text-primary transition-colors hover:bg-secondary/80"
        >
          <Megaphone size={16} aria-hidden="true" />

          <span>إنشاء إعلان عام</span>
        </button>
      </div>
    </section>
  )
}