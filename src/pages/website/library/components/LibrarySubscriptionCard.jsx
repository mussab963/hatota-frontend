import { Crown, CalendarDays } from 'lucide-react'

import LibraryStatCard from './LibraryStatCard'
import LibrarySubscriptionActions from './LibrarySubscriptionActions'

export default function LibrarySubscriptionCard({
    subscription,
    stats,
    gift,
    onManageSubscription,
    onUpgradePlan,
}) {
    const { totalStories, remainingStories, usedPercent } = subscription

    // Use the credit consumption percentage returned by the API
    const hasProgress =
        Number.isFinite(totalStories) &&
        totalStories > 0 &&
        Number.isFinite(usedPercent) &&
        usedPercent >= 0 &&
        usedPercent <= 100

    const progress = hasProgress ? usedPercent : 0
    const isActive = subscription.status === 'active'

    return (
        <div className="rounded-3xl bg-primary p-5 font-body text-white shadow-sm sm:p-6">

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end">

                {/* Subscription information */}
                <div className="min-w-0 space-y-4">

                    <div className="flex flex-wrap items-center gap-2">

                        <span
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ${isActive
                                ? 'bg-secondary text-primary'
                                : 'bg-white/10 text-white'
                                }`}
                        >
                            <span
                                className={`size-2 rounded-full ${isActive
                                    ? 'bg-green-500'
                                    : 'bg-slate-400'
                                    }`}
                            />

                            {subscription.status === 'unknown'
                                ? 'حالة الاشتراك غير متاحة'
                                : isActive
                                    ? 'اشتراك نشط'
                                    : 'اشتراك غير نشط'}
                        </span>

                        <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs">
                            <Crown size={14} />

                            {subscription.name}
                        </span>

                        <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs">
                            <CalendarDays size={14} />

                            التجديد: {subscription.renewalDate ?? 'غير متاح'}
                        </span>

                    </div>

                    {/* Statistics */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                        <LibraryStatCard
                            label="رصيد القصص المتبقي"
                            value={
                                totalStories != null
                                    ? `${remainingStories ?? '—'} / ${totalStories}`
                                    : remainingStories ?? '—'
                            }
                            description="قصص متاحة"
                        />

                        <LibraryStatCard
                            label="وقت الاستماع"
                            value={stats.listeningHours ?? '—'}
                            description="ساعة استماع"
                        />

                        <LibraryStatCard
                            label="الأبطال المسجلون"
                            value={stats.childrenCount ?? '—'}
                            description={
                                stats.childrenNames?.join('، ') || ''
                            }
                        />

                    </div>

                    {/* Subscription progress */}
                    {hasProgress && (
                        <div className="space-y-2">

                            <div className="flex items-center justify-between gap-2 text-xs text-white/90">

                                <span>
                                    استهلاك رصيد القصص                                </span>

                                <span>
                                    {Math.round(progress)}%
                                </span>

                            </div>

                            <div
                                role="progressbar"
                                aria-label="استهلاك رصيد الباقة"
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-valuenow={Math.round(progress)}
                                className="h-2.5 overflow-hidden rounded-full bg-white/20"
                            >
                                <div
                                    className="h-full rounded-full bg-orange motion-safe:transition-all motion-safe:duration-500"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>

                        </div>
                    )}

                </div>

                {/* Gift and subscription actions */}
                <LibrarySubscriptionActions
                    gift={gift}
                    onManageSubscription={onManageSubscription}
                    onUpgradePlan={onUpgradePlan}
                />

            </div>

        </div>
    )
}