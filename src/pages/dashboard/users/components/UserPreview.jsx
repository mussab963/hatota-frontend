import { X } from 'lucide-react'
import { userTypes, formatDate } from '../data/usersData'

export default function UserPreview({ user, onToggleStatus, onClose }) {
  const { id, name, email, type, status, joinedAt, subscription } = user

  const isActive = status === 'active'
  const { totalCredits = 0, remainingCredits = 0 } = subscription ?? {}

  const percentage = totalCredits > 0
    ? Math.min(100, Math.max(0, remainingCredits / totalCredits * 100))
    : 0

  const accountDetails = [
    { label: 'البريد الإلكتروني', value: email },
    { label: 'تاريخ الانضمام', value: formatDate(joinedAt) },
  ]

  return (
    <aside
      aria-label="تفاصيل الحساب"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-primary/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs opacity-60">{userTypes[type]}</p>
          <h2 className="mt-2 font-display text-lg">{name}</h2>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق تفاصيل الحساب"
          className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/5 hover:bg-primary/10 dark:bg-white/10 dark:hover:bg-white/20"
        >
          <X size={17} aria-hidden="true" />
        </button>
      </div>

      <dl className="flex flex-col gap-4 rounded-xl bg-primary/5 p-4 text-xs dark:bg-white/5">
        {accountDetails.map(({ label, value }) => (
          <div key={label} className="flex items-start justify-between gap-3">
            <dt className="shrink-0 opacity-60">{label}</dt>
            <dd className="min-w-0 break-all font-bold">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-primary/10 p-4 dark:border-white/10">
        <div className="flex flex-col gap-2">
          <h3 className="text-sm">حالة الحساب</h3>
          <p className="text-xs opacity-60">
            {isActive
              ? 'الحساب نشط ويمكنه إنشاء القصص'
              : 'الحساب موقوف مؤقتاً'}
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-label="حالة تفعيل الحساب"
          aria-checked={isActive}
          onClick={() => onToggleStatus(id)}
          className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-gold ${
            isActive ? 'bg-primary dark:bg-teal' : 'bg-gray-400'
          }`}
        >
          <span
            aria-hidden="true"
            className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-all motion-reduce:transition-none ${
              isActive ? 'right-1' : 'right-6'
            }`}
          />
        </button>
      </div>

      <div className="flex flex-col gap-4 rounded-xl bg-primary p-4 text-white">
        <p className="text-xs opacity-80">
          الرصيد المتبقي ({subscription?.name ?? 'دون باقة'})
        </p>

        <p className="text-sm">
          <bdi className="text-2xl font-bold">{remainingCredits}</bdi>
          {' '}من أصل {totalCredits} قصة
        </p>

        <div
          role="meter"
          aria-label="الرصيد المتبقي من الباقة"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percentage}
          className="h-2 overflow-hidden rounded-full bg-white/20"
        >
          <div
            aria-hidden="true"
            style={{ width: `${percentage}%` }}
            className="h-full rounded-full bg-linear-to-l from-orange to-[#ffbd73] transition-[width] motion-reduce:transition-none"
          />
        </div>
      </div>
    </aside>
  )
}