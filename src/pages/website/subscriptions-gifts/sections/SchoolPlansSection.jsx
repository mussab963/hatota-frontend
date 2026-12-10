import { useNavigate } from 'react-router'
import {
    Building2,
    DoorOpen,
    ArrowLeft,
    CircleCheck,
} from 'lucide-react'

import Button from '../../../../components/atoms/Button'

const cardClass = `
    flex flex-col gap-6 rounded-3xl border border-primary/10
    bg-white p-6 shadow-md shadow-primary/5 sm:p-8
    dark:border-white/10 dark:bg-primary/20
    motion-safe:transition-all motion-safe:duration-300
    motion-safe:ease-out motion-safe:hover:-translate-y-2
    hover:shadow-xl hover:shadow-primary/15
`

export default function SchoolPlansSection({
    plans = [],
    status,
    onRetry,
    onSelectPlan,
}) {
    const navigate = useNavigate()

    // Find the available school package
    const schoolPlan = plans.find(
        plan => plan.code === 'school-20' && plan.isActive
    )

    return (
        <section className="space-y-8 font-body text-primary dark:text-white">

            {/* Section heading */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

                <div className="space-y-4">

                    <h2 className="font-display text-2xl md:text-3xl">
                        باقات المدارس والرياض ورياض الأطفال
                    </h2>

                    <p className="text-sm leading-8 opacity-80">
                        حوّل القيم الأسبوعية مثل الصدق والتعاون والنظافة
                        وحب القراءة إلى قصص تفاعلية مشوقة يشارك فيها
                        طلاب الصف بأسمائهم وأدوارهم الإيجابية.
                    </p>

                </div>

                <Button
                    type="button"
                    onClick={() => navigate('/schools')}
                    className="shrink-0 rounded-full!"
                >
                    الانتقال لبوابة المدارس
                    <ArrowLeft size={17} />
                </Button>

            </div>

            {status === 'loading' && (
                <p role="status" className="py-10 text-center">
                    جاري تحميل باقات المدارس...
                </p>
            )}

            {status === 'error' && (
                <div role="alert" className="space-y-4 text-center">

                    <p>تعذر تحميل باقات المدارس.</p>

                    <Button
                        variant="outline"
                        onClick={onRetry}
                    >
                        إعادة المحاولة
                    </Button>

                </div>
            )}

            {status === 'success' && (
                <div className="grid gap-6 lg:grid-cols-2">

                    {/* Available school package */}
                    <article className={cardClass}>

                        <div className="flex items-center justify-between">

                            <div className="space-y-3 ">

                                <span className="rounded-md bg-primary/5 px-3 py-2 mb-4 text-xs dark:bg-white/10">
                                    باقة تعليمية
                                </span>

                                <h3 className="font-display text-xl">
                                    {schoolPlan?.name || 'باقة المدرسة'}
                                </h3>

                            </div>

                            <div className="rounded-2xl bg-primary/5 p-3 dark:bg-white/10">
                                <DoorOpen size={25} />
                            </div>

                        </div>

                        <p className="text-sm leading-8 opacity-80">
                            {schoolPlan?.description ||
                                'الباقة غير متاحة حالياً.'}
                        </p>

                        {schoolPlan && (
                            <>
                                <div className="flex items-baseline gap-2">

                                    <span className="text-3xl font-bold">
                                        {schoolPlan.price}
                                    </span>

                                    <span className="text-xs opacity-70">
                                        / الباقة
                                    </span>

                                </div>

                                <ul className="flex-1 space-y-4 text-sm">

                                    <li className="flex items-center gap-2">
                                        <CircleCheck
                                            size={18}
                                            className="shrink-0 text-orange"
                                        />

                                        {schoolPlan.storiesIncluded} قصة ضمن الباقة
                                    </li>

                                </ul>
                            </>
                        )}

                        <Button
                            type="button"
                            variant="outline"
                            disabled={!schoolPlan || !onSelectPlan}
                            onClick={() => onSelectPlan?.(schoolPlan)}
                            className="mt-auto w-full rounded-full! border-0! bg-primary/5 dark:bg-white/10 dark:text-white"
                        >
                            تفعيل الباقة التعليمية
                        </Button>

                    </article>

                    {/* Annual package awaiting backend support */}
                    <article className={cardClass}>

                        <div className="flex items-center justify-between">

                            <div className="space-y-3 ">

                                <span className="rounded-md bg-secondary px-3 mb-4 py-1 text-xs text-primary">
                                    غير متاحة حالياً
                                </span>

                                <h3 className="font-display text-xl">
                                    باقة المدرسة السنوية المتكاملة
                                </h3>

                            </div>

                            <div className="rounded-2xl bg-primary/5 p-3 dark:bg-white/10">
                                <Building2 size={25} />
                            </div>

                        </div>

                        <p className="text-sm leading-8 opacity-80">
                            باقة مخصصة لإدارات المدارس والمؤسسات التعليمية
                            لتقديم تجربة تعليمية متكاملة قائمة على الحكايات.
                        </p>

                        <p className="text-lg opacity-60">
                            السعر غير متاح حالياً
                        </p>

                        <Button
                            type="button"
                            aria-disabled="true"
                            className="mt-auto w-full rounded-full!"
                        >
                            طلب اشتراك مدرسي متكامل
                        </Button>

                    </article>

                </div>
            )}

        </section>
    )
}