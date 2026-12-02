import Button from '../../../../components/atoms/Button'
import ctaImage from '../../../../assets/images/library-cta.webp'

export default function CreateStoryCTA() {
    return (
        <section className="grid items-center gap-6 rounded-3xl bg-linear-to-l from-primary to-[#10245F] p-4 shadow-lg transition-colors duration-300 dark:from-primary/80 lg:grid-cols-2 lg:gap-10">

            {/* Content */}
            <div className="flex h-full flex-col justify-between gap-5 p-2">

                <p className="font-body text-base text-orange">
                    هل انتهت حكاية الليلة وترغب بالمزيد؟
                </p>

                <h2 className="font-display text-2xl leading-relaxed text-white md:text-3xl">
                    اصنع عالماً ساحراً جديداً خلال دقيقة واحدة
                </h2>

                <p className="font-body text-sm leading-loose text-white/90 md:text-base">
                    يمكنك بسهولة إضافة شخصية طفل آخر أو خوض مغامرة سارة
                    في الفضاء أو أعماق البحار.
                </p>

                <Button
                    to="/create-story"
                    variant="secondary"
                    className="mt-3 w-full"
                >
                    اصنع قصة لبطل آخر
                </Button>

            </div>

            {/* Image */}
            <div className="overflow-hidden rounded-2xl">
                <img
                    src={ctaImage}
                    alt="طفلان يقرآن قصة سحرية"
                    loading="lazy"
                    className="block aspect-[2/1] w-full object-cover"
                />
            </div>

        </section>
    )
}