import { Users, Gift, GraduationCap } from 'lucide-react'

import Button from '../../../../components/atoms/Button'

const tabs = [
    {
        id: 'family',
        label: 'باقات الأهل والعائلة',
        icon: Users,
    },
    {
        id: 'gifts',
        label: 'إهداء قصة ببطاقة QR',
        icon: Gift,
    },
    {
        id: 'schools',
        label: 'باقات المدارس والحضانات',
        icon: GraduationCap,
    },
]

export default function SubscriptionsHeroSection({
    user,
    summary,
    status,
    activeTab,
    onTabChange,
    onRetry,
    isAuthenticated,
}) {
    const remaining = summary?.credits?.remaining ?? 0

    const renewalDate = summary?.monthlyQuota?.resetsAt
        ? new Date(summary.monthlyQuota.resetsAt)
            .toLocaleDateString('ar', {
                day: 'numeric',
                month: 'long',
            })
        : null

    return (
        <section className="relative isolate overflow-hidden rounded-3xl bg-primary px-5 py-12 text-white sm:px-10 lg:py-20">

            {/* Background lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-bl from-white/20 via-transparent to-black/10"
            />

            {/* Section heading */}
            <div className="space-y-5 text-center">

                <h1 className="font-display text-2xl md:text-3xl lg:text-4xl">
                    باقات حتوتة والاشتراكات السحرية
                </h1>

                <p className="mx-auto max-w-4xl text-sm leading-8 text-white/80 md:text-base">
                    اختر رحلة خيال طفلك المناسبة لعائلتك،
                    أهدِ حكاية تدوم ببطاقة QR ذهبية،
                    أو فعّل بوابة مدرستك وحضانتك لتجربة حكايات مخصصة وآمنة.
                </p>

            </div>

            {/* Subscription category navigation */}
            <div className="mt-9 flex justify-center">

                <div
                    role="group"
                    aria-label="أنواع الباقات"
                    className="flex w-full flex-col gap-1 rounded-3xl bg-black/30 p-1.5 sm:w-fit sm:flex-row sm:rounded-full"
                >
                    {tabs.map(({ id, label, icon: Icon }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={activeTab === id}
                            onClick={() => onTabChange(id)}
                            className={`flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-xs transition-colors md:text-sm ${activeTab === id
                                ? 'bg-secondary text-primary'
                                : 'text-white hover:bg-white/10'
                                }`}
                        >
                            <Icon size={19} aria-hidden="true" />

                            {label}
                        </button>
                    ))}
                </div>

            </div>

            {/* Current account and subscription */}
            {isAuthenticated && (
                <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-5 rounded-2xl bg-white/10 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

                    <div className="min-w-0 space-y-3">

                        <div className="flex flex-wrap items-center gap-3">

                            <h2 className="font-body text-base md:text-lg">
                                حسابك الحالي: {user?.name || 'مستخدم حتوتة'}
                            </h2>

                            {status === 'success' && (
                                <span className="rounded-md bg-orange px-3 py-1 text-xs text-primary">
                                    {summary?.plan?.name ?? 'لا يوجد اشتراك'}
                                </span>
                            )}

                        </div>

                        {status === 'loading' && (
                            <p role="status" className="text-xs text-white/80">
                                جاري تحميل بيانات الباقة...
                            </p>
                        )}

                        {status === 'error' && (
                            <div role="alert" className="space-y-2 text-xs">

                                <p>تعذر تحميل بيانات الباقة.</p>

                                <button
                                    type="button"
                                    onClick={onRetry}
                                    className="underline"
                                >
                                    إعادة المحاولة
                                </button>

                            </div>
                        )}

                        {status === 'success' && (
                            <p className="text-xs leading-7 text-white/80">
                                رصيد الحكايات المتبقي: {remaining}.

                                {renewalDate && (
                                    <> تجديد الرصيد في {renewalDate}.</>
                                )}

                                {' '}يمكنك شراء قصص إضافية أو إهداء بطاقة.
                            </p>
                        )}

                    </div>

                    {/* Account actions */}
                    <div className="flex shrink-0 flex-wrap items-center gap-2">

                        <Button
                            variant="lightOutline"
                            onClick={() => onTabChange('family')}
                            className="min-h-9! rounded-full! border-0! bg-white/20 px-4! py-2! text-xs!"
                        >
                            شراء قصص إضافية
                        </Button>

                        <Button
                            variant="secondary"
                            onClick={() => onTabChange('gifts')}
                            className="min-h-9! rounded-full! px-4! py-2! text-xs!"
                        >
                            إهداء بطاقة
                        </Button>

                    </div>
                </div>
            )}

        </section>
    )
}