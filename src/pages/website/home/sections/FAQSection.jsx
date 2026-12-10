import { useState } from 'react'
import FAQItem from '../components/FAQItem'

const faqs = [
    {
        id: 1,
        question: 'كم يستغرق إنتاج القصة؟',
        answer: 'القصة العادية جاهزة خلال 24-48 ساعة من تأكيد الطلب. القصص المخصصة بالإنتاج الأطول قد تأخذ 3-5 أيام عمل.',
    },
    {
        id: 2,
        question: 'هل بيانات طفلي آمنة؟',
        answer: 'نحرص على حماية خصوصية بيانات طفلك وعدم مشاركتها دون إذنك.',
    },
    {
        id: 3,
        question: 'كيف أستلم القصة؟',
        answer: 'يمكنك الوصول إلى قصتك الصوتية من خلال مكتبتك الخاصة على الموقع.',
    },
    {
        id: 4,
        question: 'هل يمكن إهداء القصة لطفل آخر؟',
        answer: 'نعم، يمكنك تخصيص قصة لطفل آخر وتقديمها كهدية مميزة.',
    },
    {
        id: 5,
        question: 'هل يمكنني الاستماع للقصة أكثر من مرة؟',
        answer: 'نعم، يمكنك الاستماع إلى قصصك المحفوظة في مكتبتك.',
    },
]

export default function FAQSection() {
    const [openId, setOpenId] = useState(1)

    const handleToggle = (id) => {
        setOpenId(prev => prev === id ? null : id)
    }

    return (
        <section
            id="faq"
            className="w-full scroll-mt-28 bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16"
        >            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        لديك سؤال؟
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        ربما تجد الإجابة ضمن الأسئلة المتكررة
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map(faq => (
                        <FAQItem
                            key={faq.id}
                            {...faq}
                            isOpen={openId === faq.id}
                            onToggle={() => handleToggle(faq.id)}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}