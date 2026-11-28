import { ClipboardCheck, ImagePlus, Clapperboard } from 'lucide-react'
import StepCard from '../../../molecules/StepCard'

const steps = [
    {
        number: 1,
        icon: ClipboardCheck,
        title: 'املأ النموذج',
        description: 'اسم طفلك، عمره، اهتماماته، صديقه المفضل ومدينته',
    },
    {
        number: 2,
        icon: ImagePlus,
        title: 'اختر التفاصيل',
        description: 'نوع القصة، الراوي، الموسيقى، ومدة القصة',
    },
    {
        number: 3,
        icon: Clapperboard,
        title: 'استلم قصتك',
        description: 'ملف صوتي + غلاف مرسوم + بطاقة QR للهدية',
    },
]

export default function HowItWorksSection() {
    return (
        <section className="w-full bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-12 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        كيف تعمل حتوتة؟
                    </h2>

                    <p className="font-body text-sm text-primary/80 dark:text-white/80 md:text-base">
                        ثلاث خطوات بسيطة تفصل بينك وبين قصة سيتذكرها طفلك للأبد
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-10 lg:grid-cols-3">
                    {steps.map(step => (
                        <StepCard key={step.number} {...step} />
                    ))}
                </div>

            </div>
        </section>
    )
}