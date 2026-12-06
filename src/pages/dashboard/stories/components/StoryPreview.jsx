import {
    BookOpen,
    Play,
    QrCode,
    Link2Off,
    Link2,
    Download,
    CalendarDays,
    LoaderCircle,
} from 'lucide-react'

import {
    storyTypes,
    qrStatuses,
    formatStoryDate,
} from '../data/storiesData'

const previewCardClass = `
    flex min-w-0 flex-col gap-5 rounded-2xl
    border border-primary/10 bg-white p-5 shadow-sm
    dark:border-white/10 dark:bg-white/5
`

export default function StoryPreview({
    story,
    onToggleQr,
    loading = false,
    updating = false,
    error = '',
}) {
    if (loading || !story) {
        return (
            <aside className={`${previewCardClass} items-center py-12 text-center`}>
                {loading ? (
                    <LoaderCircle
                        size={28}
                        className="animate-spin opacity-60"
                    />
                ) : (
                    <BookOpen size={32} className="opacity-40" />
                )}

                <p role="status" className="text-sm opacity-60">
                    {loading
                        ? 'جارٍ تحميل تفاصيل القصة...'
                        : error || 'لا توجد قصة للمعاينة'}
                </p>
            </aside>
        )
    }

    const {
        id,
        title,
        childName,
        type,
        coverUrl,
        audioUrl,
        qrImageUrl,
        qrStatus,
        createdAt,
    } = story

    const isActive = qrStatus === 'active'
    const hasKnownStatus =
        qrStatus === 'active' || qrStatus === 'inactive'

    const StatusIcon = isActive ? Link2Off : Link2

    return (
        <aside
            aria-label="معاينة القصة"
            className={previewCardClass}
        >
            <div className="flex items-center justify-between gap-3">
                <h2 className="text-sm opacity-60">
                    معاينة سريعة
                </h2>

                <bdi className="rounded-full bg-primary/5 px-3 py-1 text-xs font-bold dark:bg-white/10">
                    {id}
                </bdi>
            </div>

            <div className="flex items-center gap-4">
                {coverUrl ? (
                    <img
                        src={coverUrl}
                        alt={`غلاف ${title ?? 'القصة'}`}
                        className="size-20 shrink-0 rounded-xl object-cover"
                    />
                ) : (
                    <div className="grid size-20 shrink-0 place-items-center rounded-xl bg-primary/5 dark:bg-white/10">
                        <BookOpen size={28} />
                    </div>
                )}

                <div className="flex min-w-0 flex-col items-start gap-2">
                    <h3 className="font-display text-base leading-relaxed">
                        {title ?? '—'}
                    </h3>

                    <p className="text-xs opacity-60">
                        {childName ?? '—'}
                    </p>

                    <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
                        {storyTypes[type] ?? 'غير محدد'}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-xl bg-primary/5 p-3 text-xs dark:bg-white/5">
                <div className="flex flex-col gap-2">
                    <span className="opacity-50">
                        حالة الرابط
                    </span>

                    <span className="font-bold">
                        {qrStatuses[qrStatus] ?? 'غير محدد'}
                    </span>
                </div>

                <div className="flex flex-col gap-2">
                    <span className="flex items-center gap-1 opacity-50">
                        <CalendarDays size={13} />
                        تاريخ الإنشاء
                    </span>

                    <span>{formatStoryDate(createdAt)}</span>
                </div>
            </div>

            <div className="flex min-w-0 flex-col items-center gap-3 rounded-xl bg-primary p-4 text-white">
                <p className="text-xs">
                    معاينة السرد الصوتي
                </p>

                {audioUrl ? (
                    <audio
                        key={audioUrl}
                        src={audioUrl}
                        controls
                        preload="none"
                        aria-label="السرد الصوتي للقصة"
                        className="w-full"
                    />
                ) : (
                    <>
                        <Play size={24} className="opacity-50" />

                        <span className="text-xs opacity-60">
                            الصوت غير متاح حالياً
                        </span>
                    </>
                )}
            </div>

            <div className="flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-4 dark:bg-white/10">
                {qrImageUrl ? (
                    <>
                        <img
                            src={qrImageUrl}
                            alt="رمز QR للقصة"
                            className="size-36 rounded-lg bg-white object-contain p-2"
                        />

                        <a
                            href={qrImageUrl}
                            download={`${id}-QR.png`}
                            className="flex min-h-10 w-full items-center
                                justify-center gap-2 rounded-full bg-secondary
                                text-xs text-primary hover:bg-secondary/80"
                        >
                            <Download size={15} />
                            تنزيل رمز QR
                        </a>
                    </>
                ) : (
                    <>
                        <QrCode size={48} className="opacity-50" />

                        <span className="text-xs opacity-60">
                            رمز QR غير متاح حالياً
                        </span>
                    </>
                )}
            </div>

            {error && (
                <p
                    role="alert"
                    className="rounded-xl bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-400"
                >
                    {error}
                </p>
            )}

            <button
                type="button"
                disabled={updating || !hasKnownStatus || !onToggleQr}
                onClick={() => onToggleQr(id, !isActive)}
                className={`flex min-h-11 cursor-pointer items-center
                    justify-center gap-2 rounded-full text-xs
                    transition-colors disabled:cursor-not-allowed
                    disabled:opacity-50 ${
                        isActive
                            ? 'bg-red-500/15 text-red-600 hover:bg-red-500/25 dark:text-red-400'
                            : 'bg-teal/15 text-teal-700 hover:bg-teal/25 dark:text-teal-300'
                    }`}
            >
                {updating ? (
                    <LoaderCircle size={16} className="animate-spin" />
                ) : (
                    <StatusIcon size={16} aria-hidden="true" />
                )}

                {updating
                    ? 'جارٍ تحديث الرابط...'
                    : !hasKnownStatus
                        ? 'حالة الرابط غير معروفة'
                        : isActive
                            ? 'إيقاف الرابط'
                            : 'تفعيل الرابط'}
            </button>
        </aside>
    )
}