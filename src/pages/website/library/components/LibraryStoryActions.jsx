import { Play, QrCode, Share2, ArrowLeft } from "lucide-react";

export default function LibraryStoryActions({
    story,
    onShowQR,
    onShare,
    onResume,
}) {
    const isDraft = story.status === "draft";

    if (isDraft) {
        return (
            <button
                type="button"
                onClick={() => onResume?.(story)}
                disabled={!onResume}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#EEEFF7] px-4 py-2.5 text-sm text-primary transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20"
            >
                إكمال القصة الآن

                <ArrowLeft size={16} />
            </button>
        );
    }

    const iconButtonClass =
        "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EEEFF7] text-primary transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20";

    return (
        <div className="flex items-center gap-2">
            {/* Listen button */}
            <button
                type="button"
                disabled
                className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-full bg-primary/10 px-4 py-2.5 text-xs text-primary dark:bg-white/10 dark:text-secondary"
            >
                <Play size={16} />

                {story.playable
                    ? 'الفيديو غير متاح حالياً'
                    : 'القصة قيد الإنتاج'}
            </button>

            {/* QR button */}
            <button
                type="button"
                aria-label="عرض رمز QR"
                title="عرض رمز QR"
                onClick={() => onShowQR?.(story)}
                disabled={!story.qrUrl || !onShowQR}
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
                disabled={!onShare}
                className={iconButtonClass}
            >
                <Share2 size={18} />
            </button>
        </div>
    );
}
