import { Video } from 'lucide-react'
import Button from '../../../components/atoms/Button'

import StoryPageActions from './components/StoryPageActions'
import CreateStoryCTA from './sections/CreateStoryCTA'

export default function StoryDetailsPage() {
    return (
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 font-body sm:px-6 lg:py-8">

            <StoryPageActions />

            <section className="flex min-h-80 flex-col items-center justify-center gap-5 rounded-3xl bg-white p-8 text-center shadow-sm dark:bg-[#22263D]">

                <Video
                    size={56}
                    className="text-primary/50 dark:text-secondary"
                />

                <h1 className="font-display text-xl text-primary dark:text-secondary">
                    فيديو الحكاية غير متاح حالياً
                </h1>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                    ستتمكن من مشاهدة حكايتك عند توفر الفيديو.
                </p>

                <Button to="/library">
                    العودة إلى مكتبتي
                </Button>

            </section>

            <CreateStoryCTA />

        </div>
    )
}