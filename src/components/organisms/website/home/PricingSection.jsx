import PricingCard from '../../../molecules/PricingCard'

const plans = [
    {
        id: 1,
        title: 'قصة واحدة',
        price: 49,
        period: '',
        description: 'مثالية لتجربة الخدمة أو كهدية مناسبة',
        features: [
            'قصة صوتية واحدة',
            'غلاف مخصص',
            'بطاقة QR مطبوعة',
            'تسليم خلال 48 ساعة',
        ],
    },
    {
        id: 2,
        title: 'اشتراك شهري',
        price: 79,
        period: '/ شهر',
        description: 'قصة جديدة كل شهر عن مغامرات طفلك',
        highlighted: true,
        features: [
            'قصة جديدة كل شهر',
            'مكتبة قصص في تطبيقك',
            'غلاف مخصص لكل قصة',
            'خصم 20% على القصص الإضافية',
            'إلغاء في أي وقت',
        ],
    },
    {
        id: 3,
        title: 'باقة عائلية',
        price: 129,
        period: '/ شهر',
        description: 'للعائلات التي لديها أكثر من طفل',
        features: [
            '3 قصص شهرياً',
            'مكتبة مشتركة للعائلة',
            'غلاف مخصص لكل قصة',
            'أولوية في الإنتاج',
        ],
    },
]

export default function PricingSection() {
    return (
        <section className="w-full bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="mx-auto max-w-6xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        اختر الباقة المناسبة
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        بدون التزامات خفية، يمكنك الإلغاء في أي وقت
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                    {plans.map(plan => (
                        <div
                            key={plan.id}
                            className={plan.highlighted ? '' : 'lg:py-3'}
                        >
                            <PricingCard {...plan} />
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}