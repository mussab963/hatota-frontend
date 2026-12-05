import { useState } from 'react'

import PricingCard from '../../home/components/PricingCard'

// Build features from actual backend plan data
function getPlanFeatures(plan) {
    const features = [
        plan.kind === 'subscription'
            ? `${plan.storiesIncluded} قصص شهرياً`
            : `${plan.storiesIncluded} قصص مخصصة لطفلك`,
    ]

    if (plan.isFamily) {
        features.push('لجميع أطفال العائلة')
    }

    if (plan.periodDays) {
        features.push(
            `مدة الاشتراك: ${plan.periodDays} يوماً`
        )
    } else {
        features.push('بدون اشتراك دوري أو تجديد تلقائي')
    }

    if (plan.giftDiscountPercent > 0) {
        features.push(
            `خصم ${plan.giftDiscountPercent}% على الهدايا`
        )
    }

    return features
}

export default function FamilyPlansSection({
    plans = [],
    status,
    onRetry,
    onSelectPlan,
}) {
    const [billingPeriod, setBillingPeriod] = useState('yearly')

    const familyCode = billingPeriod === 'yearly'
        ? 'family-yearly'
        : 'family-monthly'

    // Preserve the three-card layout using available plans
    const cards = [
        {
            code: 'single',
            buttonText: 'ابدأ التجربة الآن',
        },
        {
            code: familyCode,
            buttonText: 'اشترك في الباقة السحرية الآن',
            highlighted: true,
        },
        {
            code: 'single-3',
            buttonText: 'شراء ثلاث قصص',
        },
    ]

    const displayedPlans = cards.map(card => ({
        ...card,
        plan: plans.find(plan =>
            plan.code === card.code && plan.isActive
        ),
    })).filter(card => card.plan)

    return (
        <section className="space-y-10 text-primary dark:text-white">

            {/* Section heading */}
            <div className="space-y-4 text-center">

                <h2 className="font-display text-2xl md:text-3xl">
                    باقات الأهل والاشتراك العائلي
                </h2>

                <p className="text-sm leading-7 opacity-80">
                    استثمر في خيال ودفء ليلة نوم طفلك مع روايات
                    شخصية يتردد فيها اسمه ومواقفه اليومية المحببة.
                </p>

                {/* Monthly and yearly billing */}
                <div className="mx-auto flex w-fit items-center gap-1 rounded-full bg-[#EEEFF7] p-1 dark:bg-white/10">

                    <button
                        type="button"
                        aria-pressed={billingPeriod === 'monthly'}
                        onClick={() => setBillingPeriod('monthly')}
                        className={`rounded-full px-4 py-2 text-xs transition-colors sm:px-6 sm:text-sm ${billingPeriod === 'monthly'
                                ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                                : 'hover:bg-primary/10 dark:hover:bg-white/10'
                            }`}
                    >
                        اشتراك شهري مرن
                    </button>

                    <button
                        type="button"
                        aria-pressed={billingPeriod === 'yearly'}
                        onClick={() => setBillingPeriod('yearly')}
                        className={`rounded-full px-4 py-2 text-xs transition-colors sm:px-6 sm:text-sm ${billingPeriod === 'yearly'
                                ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                                : 'hover:bg-primary/10 dark:hover:bg-white/10'
                            }`}
                    >
                        اشتراك سنوي
                    </button>

                </div>

            </div>

            {status === 'loading' && (
                <p role="status" className="py-12 text-center">
                    جاري تحميل الباقات...
                </p>
            )}

            {status === 'error' && (
                <div role="alert" className="space-y-4 py-12 text-center">

                    <p>تعذر تحميل الباقات حالياً.</p>

                    <button
                        type="button"
                        onClick={onRetry}
                        className="rounded-full bg-primary px-5 py-2 text-sm text-white"
                    >
                        إعادة المحاولة
                    </button>

                </div>
            )}

            {status === 'success' && displayedPlans.length === 0 && (
                <p className="py-12 text-center">
                    لا توجد باقات متاحة حالياً.
                </p>
            )}

            {status === 'success' && displayedPlans.length > 0 && (
                <>
                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">

                        {displayedPlans.map(card => (
                            <div
                                key={card.plan.id}
                                className={
                                    card.highlighted ? '' : 'lg:py-4'
                                }
                            >
                                <PricingCard
                                    appearance="subscription"
                                    title={card.plan.name}
                                    price={card.plan.price}
                                    description={card.plan.description}
                                    period={
                                        card.plan.periodDays === 365
                                            ? '/ سنة'
                                            : card.plan.periodDays === 30
                                                ? '/ شهر'
                                                : card.plan.storiesIncluded === 1
                                                    ? '/ قصة واحدة'
                                                    : '/ الباقة'
                                    }
                                    features={getPlanFeatures(card.plan)}
                                    highlighted={card.highlighted}
                                    buttonText={card.buttonText}
                                    onSelect={
                                        onSelectPlan
                                            ? () => onSelectPlan(card.plan)
                                            : undefined
                                    }
                                />
                            </div>
                        ))}

                    </div>

                    <p className="text-center text-xs opacity-60">
                        العملة قيد التأكيد
                    </p>
                </>
            )}

        </section>
    )
}