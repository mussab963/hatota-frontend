import { Building2 } from 'lucide-react'

import Button from '../../../../components/atoms/Button'

export default function SubscriptionActionsSection({
    plan,
    onCheckout,
    onContactSchools,
}) {
    const period = plan?.periodDays === 365
        ? 'سنوياً'
        : plan?.periodDays === 30
            ? 'شهرياً'
            : 'للباقة'

    return (
        <section className="space-y-10 font-body lg:space-y-14">

            {/* School contact banner */}
            <div className="flex flex-col gap-5 rounded-3xl bg-primary p-6 text-white shadow-lg shadow-primary/10 sm:p-8 lg:flex-row lg:items-center lg:justify-between">

                <div className="flex items-center gap-4">

                    <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-primary">
                        <Building2 size={28} />
                    </div>

                    <div className="space-y-3">

                        <h3 className="font-display text-lg">
                            هل تدير مجمعاً تعليمياً أو سلسلة رياض أطفال كبرى؟
                        </h3>

                        <p className="text-xs leading-7 text-white/80 md:text-sm">
                            نقدم باقات مخصصة تشمل تدريب الكادر التعليمي،
                            ومواءمة القصص مع المناهج الوطنية،
                            وخصومات للأعداد الكبيرة.
                        </p>

                    </div>

                </div>

                <Button
                    type="button"
                    variant="secondary"
                    onClick={onContactSchools}
                    aria-disabled={!onContactSchools}
                    className="shrink-0 rounded-full!"
                >
                    تواصل مع قسم المدارس عبر واتساب
                </Button>

            </div>

            {/* Selected plan and checkout summary */}
            <div
                id="checkout"
                className="scroll-mt-28 flex flex-col gap-6 rounded-3xl border border-primary/10 bg-white p-5 text-primary shadow-lg shadow-primary/5 dark:border-white/10 dark:bg-primary/20 dark:text-white sm:p-6 lg:flex-row lg:items-center lg:justify-between"
            >

                <div aria-live="polite" className="min-w-0 space-y-3">

                    <span className="flex items-center gap-2 text-xs">
                        <span className="size-2.5 rounded-full bg-orange" />
                        ملخص باقتك المختارة
                    </span>

                    <h3 className="font-display text-lg">
                        {plan?.name || 'لم تختر باقة بعد'}
                    </h3>

                    <p className="text-xs leading-7 opacity-70">
                        {plan?.description ||
                            'اختر الباقة المناسبة لك لمتابعة عملية الشراء.'}
                    </p>

                </div>

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                    {plan && (
                        <div className="flex shrink-0 items-baseline gap-1">

                            <span className="text-2xl font-bold">
                                {plan.price}
                            </span>

                            <span className="text-xs">
                                / {period}
                            </span>

                        </div>
                    )}

                    <Button
                        type="button"
                        variant="secondary"
                        aria-disabled={!plan || !onCheckout}
                        onClick={() => {
                            if (plan) onCheckout?.(plan)
                        }}
                        className="min-w-56 rounded-full! shadow-md motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-0.5"
                    >
                        متابعة الدفع السريع والآمن
                    </Button>

                </div>

            </div>

        </section>
    )
}