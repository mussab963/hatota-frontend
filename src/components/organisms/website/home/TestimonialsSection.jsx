import TestimonialCard from '../../../molecules/TestimonialCard'

import firstImage from '../../../../assets/images/testimonial-1.webp'
import secondImage from '../../../../assets/images/testimonial-2.webp'
import thirdImage from '../../../../assets/images/testimonial-3.webp'

const testimonials = [
    {
        id: 1,
        image: firstImage,
        name: 'أم ليلى',
        location: 'الرياض',
        quote: 'بنتي كل ليلة تطلب قصة جديدة باسمها. صارت تحكي لصديقاتها إنها بطلة القصة ويبكون لها فهم من الفرحة!',
        rating: 5,
    },
    {
        id: 2,
        image: secondImage,
        name: 'زينب سباعي',
        location: 'مصر',
        quote: 'أنا جدة في مصر، وأحفادي في كندا. أرسل لهم قصة كل عيد باسمهم وهم ينتظرونها بشوق. أجمل هدية ممكن أقدمها.',
        rating: 5,
    },
    {
        id: 3,
        image: thirdImage,
        name: 'محمد الحراس',
        location: 'الإمارات',
        quote: 'ابني كان ما يحب العربية، صار يطلب قصص حتوتة كل يوم. لاحظت تحسن كبير في لغته ونطقه خلال شهرين!',
        rating: 5,
    },
]

export default function TestimonialsSection() {
    return (
        <section className="w-full bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-16 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        ماذا يقولون روادنا عن حتوتة؟
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        آلاف العائلات تثق بنا كل ليلة
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-14 lg:grid-cols-3">
                    {testimonials.map(testimonial => (
                        <TestimonialCard
                            key={testimonial.id}
                            {...testimonial}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}