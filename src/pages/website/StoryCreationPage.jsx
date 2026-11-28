import { useState } from 'react'

import ChildDetailsSection from '../../components/organisms/website/story-creation/ChildDetailsSection'
import StoryThemeSection from '../../components/organisms/website/story-creation/StoryThemeSection'
import StoryAudioSection from '../../components/organisms/website/story-creation/StoryAudioSection'
import StoryCoverSection from '../../components/organisms/website/story-creation/StoryCoverSection'
import StoryReviewSection from '../../components/organisms/website/story-creation/StoryReviewSection'

const themeLabels = {
    forest: 'مغامرة الغابة السحرية',
    space: 'رحلة الفضاء والنجوم',
    ocean: 'أعماق البحار',
    school: 'أبطال المدرسة',
}

export default function StoryCreationPage() {
    const [summary, setSummary] = useState({
        childName: '',
        ageLabel: '',
        themeLabel: themeLabels.forest,
        durationLabel: '',
        isComplete: false,
    })

    const handleFormChange = (event) => {
        const form = event.currentTarget
        const data = new FormData(form)

        const childName = data.get('childName')?.trim()
        const age = data.get('childAge')
        const theme = data.get('storyTheme')
        const duration = data.get('storyDuration')

        setSummary({
            childName,
            ageLabel: age ? `${age} سنة` : '',
            themeLabel: themeLabels[theme] || '',
            durationLabel: duration
                ? `${duration} ${duration === '15' ? 'دقيقة' : 'دقائق'}`
                : '',
            isComplete: Boolean(childName) && form.matches(':valid'),
        })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
    }

    return (
        <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">

            <header className="mb-6 space-y-3">
                <h1 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                    اصنع قصة طفلك السحرية
                </h1>

                <p className="font-body text-sm leading-relaxed text-primary/80 dark:text-white/80">
                    صفحة موحدة ومتكاملة لتخصيص كل تفاصيل الحكاية،
                    من شخصية البطل وحتى التسليم الصوتي والفني المباشر
                </p>
            </header>

            <form
                className="space-y-8"
                onChange={handleFormChange}
                onSubmit={handleSubmit}
            >
                <ChildDetailsSection />
                <StoryThemeSection />
                <StoryAudioSection />
                <StoryCoverSection />
                <StoryReviewSection summary={summary} />
            </form>

        </div>
    )
}