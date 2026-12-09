import { X, Power, Trash2 } from 'lucide-react'

import {
  packageTypes,
  packageDurations,
  packageStatuses,
  formatPrice,
} from '../data/packagesData'

export default function SubscriptionDetails({
  subscription,
  onClose,
  onToggleStatus,
  onDelete,
}) {
  const isActive = subscription.status === 'active'

  const details = [
    ['المستفيد', subscription.beneficiary],
    ['البريد الإلكتروني', subscription.email ?? 'غير متوفر'],
    ['نوع الباقة', packageTypes[subscription.type]],
    ['القيمة', formatPrice(subscription.price)],
    ['المدة', packageDurations[subscription.duration]],
    ['الحالة', packageStatuses[subscription.status]],
  ]

  const handleDelete = () => {
    const confirmed = window.confirm(
      `هل أنت متأكد من حذف اشتراك ${subscription.beneficiary}؟`
    )

    if (confirmed) onDelete(subscription.id)
  }

  return (
    <aside className="flex min-w-0 flex-col gap-5 rounded-2xl border border-primary/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="mb-2 text-xs opacity-60">
            تفاصيل الاشتراك
          </p>

          <h2 className="font-display text-lg">
            {subscription.packageName}
          </h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق التفاصيل"
          className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-full bg-primary/5 hover:bg-primary/10 dark:bg-white/10"
        >
          <X size={18} />
        </button>
      </div>

      {/* Details */}
      <dl className="flex flex-col divide-y divide-primary/10 dark:divide-white/10">
        {details.map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap justify-between gap-2 py-4 text-xs"
          >
            <dt className="opacity-60">{label}</dt>

            <dd className="min-w-0 break-all font-bold">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>

      {/* Actions */}
      <div className="flex flex-col gap-3 border-t border-primary/10 pt-5 dark:border-white/10">

        <button
          type="button"
          onClick={() => onToggleStatus(subscription.id)}
          className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm transition-colors ${
            isActive
              ? 'bg-orange/15 text-orange-700 hover:bg-orange/25 dark:text-orange'
              : 'bg-teal/15 text-teal-700 hover:bg-teal/25 dark:text-teal-300'
          }`}
        >
          <Power size={17} aria-hidden="true" />

          {isActive ? 'إلغاء تفعيل الاشتراك' : 'تفعيل الاشتراك'}
        </button>

        <button
          type="button"
          onClick={handleDelete}
          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-500/10 text-sm text-red-600 transition-colors hover:bg-red-500/20 dark:text-red-400"
        >
          <Trash2 size={17} aria-hidden="true" />
          حذف الاشتراك
        </button>

      </div>
    </aside>
  )
}