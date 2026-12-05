import { UserRound } from 'lucide-react'

const profileDetails = [
  { label: 'الاسم الكامل', value: 'د. كرم العتيبي' },
  { label: 'البريد الإلكتروني', value: 'admin@example.com' },
  { label: 'الدور الوظيفي', value: 'مدير النظام' },
]

export default function ProfileInformationSection() {
  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-primary/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
      <h2 className="font-display text-lg">المعلومات الشخصية</h2>

      <div className="flex items-center gap-4">
        <div className="grid size-20 shrink-0 place-items-center rounded-full bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary">
          <UserRound size={36} aria-hidden="true" />
        </div>

        <div>
          <h3 className="font-display text-lg">حساب الإدارة</h3>
          <p className="mt-1 text-xs opacity-60">منصة حدوتة</p>
        </div>
      </div>

      <dl className="divide-y divide-primary/10 dark:divide-white/10">
        {profileDetails.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap justify-between gap-3 py-4 text-sm">
            <dt className="opacity-60">{label}</dt>
            <dd className="break-all font-bold">
              <bdi>{value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}