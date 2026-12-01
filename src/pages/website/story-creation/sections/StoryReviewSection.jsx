
import { CreditCard, ShieldCheck } from 'lucide-react'

import FormSection from '../../../../components/molecules/FormSection'
import Button from '../../../../components/atoms/Button'

import StorySummary from '../components/StorySummary'
import PlanOption from '../components/PlanOption'

import { plans } from '../data/storyPlanOptions'

export default function StoryReviewSection({
    summary,
    selectedPlan,
    setSelectedPlan,
    missingFields = [],
    onConfirm,
}) {
    const currentPlan = plans.find(
        plan => plan.value === selectedPlan
    )

    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">

            <FormSection
                number={5}
                total={5}
                title="المراجعة والدفع والملخص النهائي"
                description="ملخص القصة المجهزة، تفاصيل الباقة والدفع التجريبي وبطاقة الإهداء"
            >
                <div className="space-y-5">

                    {/* Story summary */}
                    <StorySummary {...summary} />

                    {/* Plan selection */}
                    <fieldset>

                        <legend className="mb-4 font-body text-sm text-primary dark:text-white">
                            اختر الباقة المناسبة
                        </legend>

                        <div className="grid gap-3 md:grid-cols-2">

                            {plans.map(plan => (
                                <PlanOption
                                    key={plan.value}
                                    {...plan}
                                    checked={selectedPlan === plan.value}
                                    onChange={event => setSelectedPlan(event.target.value)}
                                />
                            ))}

                        </div>

                    </fieldset>

                    {/* Mock payment */}
                    <div className="space-y-4 rounded-xl bg-primary/5 p-4 font-body dark:bg-white/5">

                        <div className="flex flex-wrap items-center justify-between gap-3">

                            <div className="flex items-center gap-3">

                                <div className="flex size-11 items-center justify-center rounded-xl bg-primary text-secondary">
                                    <CreditCard size={21} />
                                </div>

                                <div className="space-y-1">

                                    <h3 className="text-sm text-primary dark:text-white">
                                        الدفع التجريبي
                                    </h3>

                                    <p className="text-xs text-primary/70 dark:text-white/70">
                                        لن يتم خصم أي مبلغ حقيقي
                                    </p>

                                </div>

                            </div>

                            <span className="rounded-full bg-teal/15 px-3 py-1 text-xs text-teal">
                                Demo Mode
                            </span>

                        </div>

                        <div className="flex items-center justify-between border-t border-primary/10 pt-4 dark:border-white/10">

                            <span className="text-sm text-primary dark:text-white">
                                إجمالي الطلب
                            </span>

                            <span className="text-xl font-bold text-primary dark:text-secondary">
                                {currentPlan?.price ?? 0} ر.س
                            </span>

                        </div>

                        <p className="flex items-center gap-2 text-xs text-primary/60 dark:text-white/60">
                            <ShieldCheck size={16} className="shrink-0" />
                            لا يتطلب الدفع التجريبي إدخال بيانات مصرفية.
                        </p>

                    </div>

                    {/* Validation */}
                    {missingFields.length > 0 && (
                        <div
                            aria-live="polite"
                            className="space-y-2 rounded-xl bg-gold/10 p-4 font-body text-sm text-primary dark:text-secondary"
                        >
                            <p>يرجى استكمال البيانات التالية:</p>

                            <p className="text-xs leading-6">
                                {missingFields.join('، ')}
                            </p>
                        </div>
                    )}

                    {/* Submit */}
                    <Button
                        type="button"
                        onClick={onConfirm}
                        disabled={!summary.isComplete}
                        className="w-full cursor-pointer"
                    >
                        تأكيد الطلب التجريبي ومعاينة القصة
                    </Button>

                </div>

            </FormSection>

        </div>
    )
}
