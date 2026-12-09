import { Plus } from 'lucide-react'

export default function SubscriptionsHeaderSection({ onAddPackage }) {
  return (
    <section
      aria-labelledby="subscriptions-title"
      className="flex flex-wrap items-center justify-between gap-4"
    >
      <div className="flex flex-col gap-2">
        <h1
          id="subscriptions-title"
          className="font-display text-xl text-primary dark:text-white sm:text-2xl"
        >
          الاشتراكات والنظام
        </h1>

        <p className="text-sm leading-relaxed text-primary/60 dark:text-white/60">
          إدارة الاشتراكات والباقات وبطاقات الهدايا.
        </p>
      </div>

      <button
        type="button"
        onClick={onAddPackage}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-bold text-primary transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-primary dark:focus-visible:outline-secondary"
      >
        <Plus size={18} aria-hidden="true" />
        إضافة باقة
      </button>
    </section>
  )
}