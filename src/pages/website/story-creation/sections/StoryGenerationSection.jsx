
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { Sparkles, WandSparkles, CircleCheck, Circle, LoaderCircle } from 'lucide-react'

import MagicStars from '../../../../components/atoms/MagicStars'

const stages = [
    'مراجعة تفاصيل الحكاية',
    'كتابة القصة السحرية',
    'تجهيز صوت الراوي',
    'تجهيز الغلاف الفني',
]

const generationStars = [
    { top: '12%', left: '10%', size: 18, delay: 0 },
    { top: '20%', left: '85%', size: 14, delay: 1.5 },
    { top: '80%', left: '8%', size: 12, delay: 2 },
    { top: '85%', left: '88%', size: 16, delay: 0.8 },
]

export default function StoryGenerationSection({ demoOrder }) {
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(0)

    const isReady = currentStep === stages.length
    const progress = Math.round((currentStep / stages.length) * 100)

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        })
    }, [])

    useEffect(() => {
        const timer = window.setTimeout(() => {
            if (isReady) {
                navigate('/library', {
                    state: { demoOrder },
                })
            } else {
                setCurrentStep(previous => previous + 1)
            }
        }, isReady ? 900 : 1400)

        return () => window.clearTimeout(timer)
    }, [currentStep, isReady, navigate, demoOrder])

    return (
        <div className="mx-auto flex min-h-[65svh] w-full max-w-2xl items-center px-6 py-10">

            <div className="relative isolate w-full overflow-hidden rounded-3xl bg-linear-to-br from-primary to-[#191C30] p-6 text-white shadow-xl sm:p-10">

                <MagicStars stars={generationStars} />

                <div className="relative z-10 space-y-7 text-center">

                    <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white/10 text-secondary">

                        {isReady ? (
                            <CircleCheck size={38} />
                        ) : (
                            <WandSparkles size={38} />
                        )}

                    </div>

                    <div className="space-y-3">

                        <h1
                            aria-live="polite"
                            className="font-body text-2xl text-secondary md:text-3xl"
                        >
                            {isReady
                                ? 'معاينة حكايتك جاهزة!'
                                : 'نعمل على تجهيز حكايتك السحرية'}
                        </h1>

                        <p className="font-body text-sm text-white/70">
                            محاكاة تجريبية لمراحل إنتاج القصة
                        </p>

                    </div>

                    {/* Progress */}
                    <div className="space-y-3">

                        <div className="flex justify-between font-body text-xs">
                            <span>تقدم التجهيز</span>
                            <span>{progress}%</span>
                        </div>

                        <div
                            role="progressbar"
                            aria-label="تقدم المعاينة التجريبية"
                            aria-valuenow={progress}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            className="h-2 overflow-hidden rounded-full bg-white/10"
                        >
                            <div
                                className="h-full rounded-full bg-secondary transition-all duration-700 motion-reduce:transition-none"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                    </div>

                    {/* Generation stages */}
                    <div className="space-y-4 rounded-2xl bg-white/5 p-5">

                        {stages.map((stage, index) => {
                            const completed = index < currentStep
                            const active = index === currentStep

                            return (
                                <div
                                    key={stage}
                                    className="flex items-center gap-3 font-body text-sm text-start"
                                >

                                    {completed ? (
                                        <CircleCheck
                                            size={19}
                                            className="shrink-0 text-teal"
                                        />
                                    ) : active ? (
                                        <LoaderCircle
                                            size={19}
                                            className="shrink-0 text-secondary motion-safe:animate-spin"
                                        />
                                    ) : (
                                        <Circle
                                            size={19}
                                            className="shrink-0 text-white/30"
                                        />
                                    )}

                                    <span className={completed || active
                                        ? 'text-white'
                                        : 'text-white/50'}
                                    >
                                        {stage}
                                    </span>

                                </div>
                            )
                        })}

                    </div>

                    <p className="flex items-center justify-center gap-2 font-body text-xs text-secondary">

                        <Sparkles size={15} />

                        {isReady
                            ? 'جاري الانتقال إلى مكتبتك'
                            : 'كل حكاية تبدأ بلمسة من الخيال'}

                    </p>

                </div>

            </div>

        </div>
    )
}
