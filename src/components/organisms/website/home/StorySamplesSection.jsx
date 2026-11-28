import StoryCard from '../../../molecules/StoryCard'

import forestImage from '../../../../assets/images/forest-story.webp'
import spaceImage from '../../../../assets/images/space-story.webp'
import oceanImage from '../../../../assets/images/ocean-story.webp'
import balloonImage from '../../../../assets/images/balloon-story.webp'

const stories = [
    {
        id: 1,
        image: forestImage,
        title: 'مغامرة في الغابة',
        description: 'رحلة علي مع أصدقائه الحيوانات',
    },
    {
        id: 2,
        image: spaceImage,
        title: 'رحلة للفضاء',
        description: 'ماريا والعديد من النجوم',
    },
    {
        id: 3,
        image: oceanImage,
        title: 'اكتشاف عمق المحيط',
        description: 'رحلة مع صديقي الحوت',
    },
    {
        id: 4,
        image: balloonImage,
        title: 'رحلة المنطاد',
        description: 'أنا وصديقي القط فوق المدينة',
    },
]

export default function StorySamplesSection() {
    return (
        <section
            id="story-samples"
            className="w-full scroll-mt-28 bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16"
        >
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        اسمع نماذج من حكاياتنا
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        قصص صنعناها بحب
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {stories.map(story => (
                        <StoryCard key={story.id} {...story} />
                    ))}
                </div>

            </div>
        </section>
    )
}