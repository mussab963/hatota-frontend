import { useEffect, useState } from 'react'
import PricingCard from '../components/PricingCard'
import { getPlans } from '../../../../services/catalogService'
import { useNavigate } from 'react-router'
import { useAuth } from '../../../../hooks/useAuth'

const featuredPlanCodes = [
    'single',
    'monthly',
    'family-monthly',
]

function getPlanFeatures(plan) {
    const features = [
        plan.periodDays === 30
            ? `عدد القصص شهرياً: ${plan.storiesIncluded}`
            : `عدد القصص: ${plan.storiesIncluded}`,
    ]

    if (plan.isFamily) {
        features.push('لجميع أطفال العائلة')
    }

    if (plan.periodDays) {
        features.push(`مدة الباقة: ${plan.periodDays} يوماً`)
    }

    if (plan.giftDiscountPercent > 0) {
        features.push(
            `خصم ${plan.giftDiscountPercent}% على الهدايا`
        )
    }

    return features
}

export default function PricingSection() {
    const navigate = useNavigate()
    const { isAuthenticated } = useAuth()
    const [state, setState] = useState({
        status: 'loading',
        plans: [],
    })

    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        getPlans({ signal: controller.signal })
            .then(data => {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'success',
                        plans: data,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'error',
                        plans: [],
                    })
                }
            })

        return () => controller.abort()
    }, [retryCount])

    const plans = featuredPlanCodes
        .map(code =>
            state.plans.find(
                plan => plan.code === code && plan.isActive
            )
        )
        .filter(Boolean)

    // Require authentication before proceeding to checkout
    function handleSelectPlan(plan) {
        const destination = {
            pathname: '/subscriptions-gifts',
            search: `?plan=${encodeURIComponent(plan.id)}`,
        }

        if (!isAuthenticated) {
            navigate('/login', {
                state: { from: destination },
            })

            return
        }

        navigate(destination)
    }

    function handleRetry() {
        setState({
            status: 'loading',
            plans: [],
        })

        setRetryCount(count => count + 1)
    }

    return (
        <section className="w-full bg-slate-50 py-12 transition-colors mx-auto max-w-7xl px-6 duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="w-full">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        اختر الباقة المناسبة
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        اختر الباقة التي تناسب احتياجات طفلك وعائلتك
                    </p>
                </div>

                {state.status === 'loading' && (
                    <div
                        role="status"
                        className="py-16 text-center font-body text-primary dark:text-white"
                    >
                        جاري تحميل الباقات...
                    </div>
                )}

                {state.status === 'error' && (
                    <div
                        role="alert"
                        className="space-y-4 py-12 text-center font-body text-primary dark:text-white"
                    >
                        <p>تعذر تحميل الباقات حالياً.</p>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="rounded-full bg-primary px-6 py-3 text-white dark:bg-secondary dark:text-primary"
                        >
                            إعادة المحاولة
                        </button>
                    </div>
                )}

                {state.status === 'success' && plans.length === 0 && (
                    <p className="py-12 text-center font-body text-primary dark:text-white">
                        لا توجد باقات متاحة حالياً.
                    </p>
                )}

                {state.status === 'success' && plans.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                            {plans.map(plan => (
                                <div
                                    key={plan.id}
                                    className={
                                        plan.code === 'monthly'
                                            ? ''
                                            : 'lg:py-3'
                                    }
                                >
                                    <PricingCard
                                        title={plan.name}
                                        price={plan.price}
                                        period={
                                            plan.periodDays === 30
                                                ? '/ شهر'
                                                : ''
                                        }
                                        description={plan.description}
                                        features={getPlanFeatures(plan)}
                                        highlighted={plan.code === 'monthly'}
                                        onSelect={() => handleSelectPlan(plan)}
                                    />

                                </div>
                            ))}
                        </div>

                        <p className="mt-4 text-center font-body text-sm text-primary/70 dark:text-white/70">
                            العملة قيد التأكيد
                        </p>
                    </>
                )}

            </div>
        </section>
    )
}
