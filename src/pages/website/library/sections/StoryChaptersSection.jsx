import { BookOpen } from 'lucide-react'
import ChapterCard from '../components/ChapterCard'
import PrivacyBanner from '../../../../components/molecules/PrivacyBanner'

export default function StoryChaptersSection({
    chapters = [],
    activeChapterId,
    onSelectChapter,
}) {
    return (
        <section className="space-y-8">

            {/* Section header */}
            <div className="flex flex-wrap items-center justify-between gap-3">

                <h2 className="flex items-center gap-2 font-display text-lg text-primary dark:text-white md:text-xl">
                    <BookOpen size={22} />
                    محطات القصة (انتقال سريع للمشاهد)
                </h2>

                <p className="font-body text-xs text-primary/70 dark:text-white/70">
                    {chapters.length} فصول • انتقال سلس بدون قطع
                </p>

            </div>

            {/* Story chapters */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {chapters.map(chapter => (
                    <ChapterCard
                        key={chapter.id}
                        {...chapter}
                        isActive={activeChapterId === chapter.id}
                        onSelect={
                            onSelectChapter
                                ? () => onSelectChapter(chapter)
                                : undefined
                        }
                    />
                ))}
            </div>

            <PrivacyBanner />

        </section>
    )
}