import { Mic, Palette, Gift, Library, Lock, Zap } from 'lucide-react'
import FeatureCard from '../../../molecules/FeatureCard'

const features = [
    {
        id: 1,
        icon: Mic,
        title: 'راوٍ محترف',
        description: 'أصوات دافئة وجذابة تناسب الأطفال وتأسر خيالهم',
    },
    {
        id: 2,
        icon: Palette,
        title: 'غلاف مخصص',
        description: 'رسم خاص لكل قصة يعكس شخصية طفلك واهتماماته',
    },
    {
        id: 3,
        icon: Gift,
        title: 'هدية تُحفظ',
        description: 'بطاقة QR مطبوعة تبقى ذكرى يفتخر بها طفلك',
    },
    {
        id: 4,
        icon: Library,
        title: 'مكتبة عائلية',
        description: 'القصص محفوظة في مكان واحد للاستماع في أي وقت',
    },
    {
        id: 5,
        icon: Lock,
        title: 'خصوصية تامة',
        description: 'بيانات طفلك محمية ولا تُشارك مع أي طرف ثالث',
    },
    {
        id: 6,
        icon: Zap,
        title: 'جاهزة بسرعة',
        description: 'قصتك جاهزة خلال 24 ساعة من تأكيد الطلب',
    },
]

export default function FeaturesSection() {
    return (
        <section className="w-full bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        ما يميزنا عن غيرنا
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        نهتم بكل تفصيلة لنصنع ذكرى لا تُنسى
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={index === 4 ? 'lg:col-start-2' : ''}
                        >
                            <FeatureCard {...feature} />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}