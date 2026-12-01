import StoryPageActions from './components/StoryPageActions'
import storyCover from '../../../assets/images/story-detail-cover.webp'
import StoryPlayerSection from './sections/StoryPlayerSection'
import StoryChaptersSection from './sections/StoryChaptersSection'
import CreateStoryCTA from './sections/CreateStoryCTA'
import MagicStars from './../../../components/atoms/MagicStars';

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
const libraryStars = [
    { top: '5%', left: '6px', size: 16, delay: 0 },
    { top: '14%', left: 'calc(100% - 22px)', size: 14, delay: 1.5 },
    { top: '32%', left: '8px', size: 12, delay: 2.5 },
    { top: '48%', left: 'calc(100% - 22px)', size: 16, delay: 0.8 },
    { top: '68%', left: '6px', size: 14, delay: 3 },
    { top: '87%', left: 'calc(100% - 20px)', size: 12, delay: 2 },
]

export default function LibraryPage() {
    return (
        <div className="relative isolate w-full">

            <MagicStars
                stars={libraryStars}
                className="mx-auto hidden max-w-[85rem] sm:block"
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:py-8">

                <StoryPageActions />

                <StoryPlayerSection story={story} />

                <StoryChaptersSection
                    chapters={chapters}
                    activeChapterId={2}
                />

                <CreateStoryCTA />

            </div>

        </div>
    )
}
