import StoryPageActions from '../../components/molecules/StoryPageActions'
import StoryPlayerSection from '../../components/organisms/website/library/StoryPlayerSection'
import storyCover from '../../assets/images/story-detail-cover.webp'
import StoryChaptersSection from '../../components/organisms/website/library/StoryChaptersSection'
import CreateStoryCTA from '../../components/organisms/website/library/CreateStoryCTA'

const chapters = [
    {
        id: 1,
        number: '١',
        title: 'في أطراف الغابة الوردية',
        timeRange: '00:00 - 02:45',
        description: 'بداية هادئة',
        startTime: 0,
    },
    {
        id: 2,
        number: '٢',
        title: 'لقاء أصدقاء النور',
        timeRange: '02:45 - 08:15',
        description: 'المشهد الحالي',
        startTime: 165,
    },
    {
        id: 3,
        number: '٣',
        title: 'جسر النجوم ونوم عميق',
        timeRange: '08:15 - 12:30',
        description: 'نهاية الحكاية',
        startTime: 495,
    },
]
const story = {
    id: 1,
    title: 'رحلة سارة في الغابة المسحورة وعالم الأماني',
    image: storyCover,
    badge: 'مغامرة في الغابة • 12 دقيقة • ألوان الحلم',
    tags: [
        'البطل: ريان (5 سنوات)',
        'الصديقة: مريم',
        'المدينة: الرياض',
        'الكائن: التنين الصغير',
    ],
    narrator: 'بصوت ماما نورة الدافئ',
    narratorDescription: 'نمط حكائي هادئ ومريح مناسب للنوم العميق',
    duration: 750,
    chapter: 'المشهد الثاني: لقاء أصدقاء النور',
    isFavorite: false,
}

export default function LibraryPage() {
    return (
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:py-8">

            <StoryPageActions />

            <StoryPlayerSection story={story} />

            <StoryChaptersSection
                chapters={chapters}
                activeChapterId={2}
            />

            <CreateStoryCTA />

        </div>
    )
}