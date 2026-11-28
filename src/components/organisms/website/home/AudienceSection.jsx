import AudienceCard from '../../../molecules/AudienceCard'
import parentsImage from '../../../../assets/images/parents.webp'
import grandparentsImage from '../../../../assets/images/grandparents.webp'
import expatsImage from '../../../../assets/images/expats.webp'
import educatorsImage from '../../../../assets/images/educators.webp'

const audiences = [
    {
        id: 1,
        image: parentsImage,
        title: 'الأهل الشباب',
        description: 'هدية مميزة لأطفالكم',
    },
    {
        id: 2,
        image: grandparentsImage,
        title: 'الأجداد',
        description: 'أرسل قصة لأحفادك البعيدين',
    },
    {
        id: 3,
        image: expatsImage,
        title: 'المغتربون',
        description: 'قوِّ لغة أطفالك العربية',
    },
    {
        id: 4,
        image: educatorsImage,
        title: 'الكوادر التعليمية',
        description: 'قصص خاصة بكل صف',
    },
]

export default function AudienceSection() {
    return (
        <section className="w-full bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16">
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        حتوتة تناسب الجميع
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        سواء كنت أهلاً أو جداً أو بعيداً عن وطنك
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {audiences.map(audience => (
                        <AudienceCard key={audience.id} {...audience} />
                    ))}
                </div>

            </div>
        </section>
    )
}