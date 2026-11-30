import FormSection from '../../../../components/molecules/FormSection'
import StorySummary from '../components/StorySummary'
import PlanOption from '../components/PlanOption'
import Button from '../../../../components/atoms/Button'

const plans = [
    {
        value: 'single',
        title: 'قصة فردية مخصصة',
        description: 'قصة صوتية MP3، كتاب إلكتروني PDF وبطاقة إهداء QR مخصصة',
        price: 49,
    },
    {
        value: 'monthly',
        title: 'اشتراك شهري (4 قصص)',
        description: 'قصة صوتية جديدة كل أسبوع باسم طفلك ومكتبة متجددة باستمرار',
        price: 79,
    },
]

const paymentMethods = [
    'AlBaraka Bank',
    'PayPal',
    'Visa / Mastercard',

]

export default function StoryReviewSection({ summary = {} }) {
    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">
            <FormSection
                number={5}
                total={5}
                title="المراجعة والدفع والملخص النهائي"
                description="ملخص القصة المجهزة، تفاصيل الباقة، خيارات الدفع، وبطاقة الإهداء الفاخرة"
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
                                    defaultChecked={plan.value === 'single'}
                                />
                            ))}
                        </div>
                    </fieldset>

                    {/* Payment methods */}
                    <div className="space-y-3 rounded-xl bg-primary/5 p-4 dark:bg-white/5">
                        <h3 className="font-body text-xs text-primary dark:text-white">
                            طرق الدفع المدعومة:
                        </h3>

                        <div className="flex flex-wrap gap-2">
                            {paymentMethods.map(method => (
                                <span
                                    key={method}
                                    className="rounded-lg border border-primary/10 bg-white px-3 py-2 font-body text-xs text-primary dark:border-white/10 dark:bg-primary/20 dark:text-white"
                                >
                                    {method}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        تأكيد لصناعة الحكاية السحرية الآن
                    </Button>

                </div>
            </FormSection>
        </div>
    )
}