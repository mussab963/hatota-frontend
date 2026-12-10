import { useEffect, useState } from 'react'
import {
    WandSparkles,
    RefreshCw,
    LibraryBig,
} from 'lucide-react'
import { useAuth } from '../../../../hooks/useAuth'
import { getStoryRequest } from '../../../../services/storyRequestService'
import MagicStars from '../../../../components/atoms/MagicStars'
import Button from '../../../../components/atoms/Button'

const generationStars = [
    { top: '12%', left: '10%', size: 18, delay: 0 },
    { top: '20%', left: '85%', size: 14, delay: 1.5 },
    { top: '80%', left: '8%', size: 12, delay: 0 },
    { top: '85%', left: '88%', size: 16, delay: 0.8 },
]

const statusLabels = {
    draft: 'مسودة غير مرسلة',
    pending: 'بانتظار بدء الإنتاج',
    generating_script: 'جاري توليد نص القصة',
    script_review: 'مراجعة نص القصة',
    generating_media: 'جاري إنتاج وسائط القصة',
    media_review: 'مراجعة وسائط القصة',
    published: 'القصة جاهزة في المكتبة',
    failed: 'تعذر إنتاج القصة',
    cancelled: 'تم إلغاء الطلب',
}

const terminalStatuses = [
    'published',
    'failed',
    'cancelled',
]

export default function StoryGenerationSection({ request }) {
    const { getAccessToken } = useAuth()

    const [storyRequest, setStoryRequest] = useState(
        request?.request ?? request
    )

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [refreshCount, setRefreshCount] = useState(0)

    const requestId =
        request?.request?.id ??
        request?.id ??
        request?.requestId

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'instant',
        })
    }, [])

    // Poll the current request status
    useEffect(() => {
        if (!requestId) return

        const controller = new AbortController()
        let timer

        async function refreshStatus() {
            let shouldPoll = true

            try {
                const accessToken = await getAccessToken()

                if (controller.signal.aborted) return

                const data = await getStoryRequest(
                    accessToken,
                    requestId,
                    { signal: controller.signal }
                )

                if (controller.signal.aborted) return

                const current = data?.request ?? data

                setStoryRequest(current)
                setError('')

                shouldPoll = !terminalStatuses.includes(
                    current?.status
                )
            } catch {
                if (!controller.signal.aborted) {
                    setError(
                        'تعذر تحديث حالة الطلب. حاول مرة أخرى.'
                    )
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }

            if (!controller.signal.aborted && shouldPoll) {
                timer = setTimeout(refreshStatus, 10000)
            }
        }
        refreshStatus()

        return () => {
            controller.abort()
            clearTimeout(timer)
        }
    }, [requestId, getAccessToken, refreshCount])

    // Allow manual status refresh
    function handleRefresh() {
        if (!requestId || loading) return

        setLoading(true)
        setError('')
        setRefreshCount(count => count + 1)
    }

    return (
        <div className="mx-auto flex min-h-[65svh] w-full max-w-2xl items-center px-6 py-10">

            <div className="relative isolate w-full overflow-hidden rounded-3xl bg-linear-to-br from-primary to-[#191C30] p-6 text-white shadow-xl sm:p-10">

                <MagicStars stars={generationStars} />

                <div className="relative z-10 space-y-7 text-center">

                    <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white/10 text-secondary">
                        <WandSparkles size={38} />
                    </div>

                    <div className="space-y-3">

                        <h1 className="font-display text-2xl text-secondary md:text-3xl">
                            تم إرسال طلب حكايتك!
                        </h1>

                        <p className="font-body text-sm leading-7 text-white/70">
                            يمكنك متابعة حالة طلب القصة
                            حتى تصبح جاهزة في مكتبتك.
                        </p>

                    </div>

                    {/* Actual backend request status */}
                    <div
                        aria-live="polite"
                        className="space-y-4 rounded-2xl bg-white/5 p-5 font-body"
                    >

                        <div className="flex items-center justify-between text-sm">

                            <span className="text-white/70">
                                رقم الطلب
                            </span>

                            <span>
                                {requestId ?? 'غير متاح'}
                            </span>

                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 pt-4 text-sm">

                            <span className="text-white/70">
                                حالة الطلب
                            </span>

                            <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary">
                                {statusLabels[storyRequest?.status]
                                    ?? 'بانتظار تحديث الحالة'}
                            </span>

                        </div>

                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-300">
                            {error}
                        </p>
                    )}

                    {!requestId && (
                        <p className="text-xs leading-6 text-white/70">
                            لم يرجع الخادم معرّفاً للطلب.
                            لا تعد إرسال القصة قبل التحقق منه.
                        </p>
                    )}

                    <div className="grid gap-3 sm:grid-cols-2">

                        <Button
                            type="button"
                            variant="lightOutline"
                            onClick={handleRefresh}
                            disabled={loading || !requestId}
                            className="gap-2"
                        >
                            <RefreshCw
                                size={17}
                                className={
                                    loading
                                        ? 'motion-safe:animate-spin'
                                        : ''
                                }
                            />

                            {loading
                                ? 'جاري التحديث...'
                                : 'تحديث حالة الطلب'}
                        </Button>

                        <Button
                            to="/library"
                            variant="secondary"
                            className="gap-2"
                        >
                            <LibraryBig size={17} />

                            الانتقال إلى المكتبة
                        </Button>

                    </div>

                </div>

            </div>

        </div>
    )
}