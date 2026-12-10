import { Play, QrCode, Share2, ArrowLeft } from 'lucide-react'

export default function LibraryStoryActions({
    story,
    onShowQR,
    onShare,
    onResume,
}) {
    const isDraft = story.status === 'draft'

    if (isDraft) {
        return (
            <button
                type="button"
                onClick={() => onResume?.(story)}
                aria-disabled={!onResume}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EEEFF7] px-4 py-2.5 text-sm text-primary transition-colors duration-300 hover:bg-primary/15 dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20"
            >
                إكمال القصة الآن
                <ArrowLeft size={16} />
            </button>
        )
    }

    const iconButtonClass =
        'flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEEFF7] text-primary transition-colors duration-300 hover:bg-primary/15 dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20'

    return (
        <div className="flex items-center gap-2">

            {/* Play button */}
            <button
                type="button"
                aria-disabled="true"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary/10 px-4 py-2.5 text-xs text-primary dark:bg-white/10 dark:text-secondary"
            >
                <Play size={16} />

                {story.status === 'completed'
                    ? 'الفيديو غير متاح حالياً'
                    : story.status === 'failed'
                        ? 'تعذر إنتاج القصة'
                        : story.status === 'cancelled'
                            ? 'تم إلغاء القصة'
                            : story.status === 'in_production'
                                ? 'القصة قيد الإنتاج'
                                : 'حالة القصة غير متاحة'}
            </button>

            {/* QR button */}
            <button
                type="button"
                aria-label="عرض رمز QR"
                title="عرض رمز QR"
                onClick={() => {
                    if (story.qrUrl) onShowQR?.(story)
                }}
                aria-disabled={!story.qrUrl || !onShowQR}
                className={iconButtonClass}
            >
                <QrCode size={19} />
            </button>

            {/* Share button */}
            <button
                type="button"
                aria-label="مشاركة القصة"
                title="مشاركة القصة"
                onClick={() => onShare?.(story)}
                aria-disabled={!onShare}
                className={iconButtonClass}
            >
                <Share2 size={18} />
            </button>

        </div>
    )
}