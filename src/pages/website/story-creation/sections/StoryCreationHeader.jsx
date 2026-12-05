
import MagicStars from '../../../../components/atoms/MagicStars'

const headerStars = [
    { top: '30%', left: '5%', size: 14, delay: 0 },
    { top: '65%', left: '12%', size: 19, delay: 1.2 },
    { top: '25%', left: '17%', size: 10, delay: 2.4 },
    { top: '60%', left: '23%', size: 12, delay: 0.8 },
]

export default function StoryCreationHeader() {
    return (
        <section className="w-full pt-32 pb-6">

            <div className="relative isolate mx-auto max-w-7xl px-6">

                <MagicStars
                    stars={headerStars}
                    className="hidden lg:block"
                />

                <div className="relative z-10 space-y-3">

                    <h1 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        اصنع قصة طفلك السحرية
                    </h1>

                    <p className="font-body text-sm text-primary/80 dark:text-white/80 md:text-base">
                        صفحة موحدة ومتكاملة لتخصيص كل تفاصيل الحكاية،
                        من شخصية البطل وحتى التسليم الصوتي والفني المباشر
                    </p>

                </div>

            </div>

        </section>
    )
}
