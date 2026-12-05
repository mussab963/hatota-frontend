import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'

import StoryCard from '../components/StoryCard'
import { getSamples } from '../../../../services/catalogService'

export default function StorySamplesSection() {
    const [state, setState] = useState({
        status: 'loading',
        stories: [],
    })

    const [retryCount, setRetryCount] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        getSamples({ signal: controller.signal })
            .then(data => {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'success',
                        stories: data,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'error',
                        stories: [],
                    })
                }
            })

        return () => controller.abort()
    }, [retryCount])

    function handleRetry() {
        setState({
            status: 'loading',
            stories: [],
        })

        setRetryCount(count => count + 1)
    }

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

                {state.status === 'loading' && (
                    <p
                        role="status"
                        className="py-16 text-center font-body text-primary dark:text-white"
                    >
                        جاري تحميل الحكايات...
                    </p>
                )}

                {state.status === 'error' && (
                    <div
                        role="alert"
                        className="space-y-4 py-12 text-center font-body text-primary dark:text-white"
                    >
                        <p>تعذر تحميل الحكايات حالياً.</p>

                        <button
                            type="button"
                            onClick={handleRetry}
                            className="rounded-full bg-primary px-6 py-3 text-white dark:bg-secondary dark:text-primary"
                        >
                            إعادة المحاولة
                        </button>
                    </div>
                )}

                {state.status === 'success' &&
                    state.stories.length === 0 && (
                        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-primary/20 px-6 py-14 text-center dark:border-white/20">

                            <BookOpen
                                size={48}
                                className="text-primary/60 dark:text-secondary"
                                aria-hidden="true"
                            />

                            <h3 className="font-display text-xl text-primary dark:text-secondary">
                                حكايات جديدة بانتظاركم
                            </h3>

                            <p className="font-body text-primary/70 dark:text-white/70">
                                لا توجد نماذج متاحة للاستماع حالياً.
                            </p>

                        </div>
                    )}

                {state.status === 'success' &&
                    state.stories.length > 0 && (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {state.stories.map(story => (
                                <StoryCard
                                    key={story.id}
                                    title={story.title}
                                    description={story.description}
                                />
                            ))}
                        </div>
                    )}

            </div>
        </section>
    )
}
