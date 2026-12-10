import FormSection from '../../../../components/molecules/FormSection'
import Button from '../../../../components/atoms/Button'
import StorySummary from '../components/StorySummary'
import { useNavigate } from 'react-router'

export default function StoryReviewSection({
    summary,
    missingFields,
    onConfirm,
    previewStatus,
    previewError,
    onSubmit,
    submission,
    isAuthenticated,
}) {
    const navigate = useNavigate()

    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">

            <FormSection
                number={5}
                total={5}
                title="المراجعة والملخص النهائي"
                description="راجع تفاصيل حكايتك قبل إرسال طلب الإنشاء"
            >
                <div className="space-y-5">

                    {/* Story summary */}
                    <StorySummary {...summary} />
                    <p className="rounded-xl bg-primary/5 p-4 font-body text-sm leading-7 text-primary dark:bg-white/5 dark:text-white">
                        {isAuthenticated
                            ? 'يتطلب إنشاء الحكاية توفر رصيد قصة في حسابك.'
                            : 'يمكنك تخصيص حكايتك بحرية واختيار الباقة المناسبة لعائلتك للبدء.'}
                    </p>

                    {/* Validation */}
                    {missingFields.length > 0 && (
                        <div
                            aria-live="polite"
                            className="space-y-2 rounded-xl bg-gold/10 p-4 font-body text-sm text-primary dark:text-secondary"
                        >
                            <p>يرجى استكمال البيانات التالية:</p>

                            <p className="text-xs leading-6">
                                {missingFields.join('، ')}
                            </p>
                        </div>
                    )}

                    {/* Preview and submission feedback */}
                    {previewStatus === 'error' && (
                        <p role="alert" className="font-body text-sm text-red-500">
                            {previewError}
                        </p>
                    )}

                    {previewStatus === 'success' && (
                        <div
                            role="status"
                            className="space-y-2 rounded-xl bg-teal/10 p-4 font-body text-sm text-teal"
                        >
                            <p>تم التحقق من بيانات القصة بنجاح.</p>

                            <p className="text-xs leading-6">
                                عند تأكيد الإرسال سيتم استخدام رصيد قصة
                                دون إجراء عملية دفع مصرفية.
                            </p>
                        </div>
                    )}

                    {submission?.error && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-500/10 p-4 font-body text-sm text-red-500"
                        >
                            {submission.error}
                        </p>
                    )}

                    {isAuthenticated ? (
                        <Button
                            type="button"
                            onClick={
                                previewStatus === 'success'
                                    ? onSubmit
                                    : onConfirm
                            }
                            disabled={
                                !summary.isComplete ||
                                previewStatus === 'loading' ||
                                submission?.status === 'loading' ||
                                submission?.status === 'unknown'
                            }
                            className="w-full"
                        >
                            {submission?.status === 'loading'
                                ? 'جاري إرسال طلب القصة...'
                                : previewStatus === 'loading'
                                    ? 'جاري معاينة القصة...'
                                    : previewStatus === 'success'
                                        ? 'تأكيد وإرسال القصة للإنتاج'
                                        : 'معاينة القصة قبل الإنشاء'}
                        </Button>
                    ) : (
                        <Button
                            type="button"
                            onClick={() => navigate('/subscriptions-gifts')}
                            className="w-full"
                        >
                            اختر باقتك وابدأ الحكاية
                        </Button>
                    )}

                </div>

            </FormSection>

        </div>
    )
}
