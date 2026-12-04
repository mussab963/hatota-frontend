import {
  BookOpen,
  Play,
  QrCode,
  Link2Off,
  Link2,
  Download,
  CalendarDays,
} from 'lucide-react'

import {
  storyTypes,
  qrStatuses,
} from '../data/storiesData'

const previewCardClass = `
  flex min-w-0 flex-col gap-5 rounded-2xl
  border border-primary/10 bg-white p-5 shadow-sm
  dark:border-white/10 dark:bg-white/5
`

const dateFormatter = new Intl.DateTimeFormat('ar-SA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  calendar: 'gregory',
  numberingSystem: 'latn',
  timeZone: 'UTC',
})

export default function StoryPreview({
  story,
  onToggleQr,
}) {
  if (!story) {
    return (
      <aside
        className={`${previewCardClass} items-center py-12 text-center`}
      >
        <BookOpen size={32} className="opacity-40" />

        <p className="text-sm opacity-60">
          لا توجد قصة للمعاينة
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

  const StatusIcon = isActive ? Link2Off : Link2

  const actionLabel = isActive
    ? 'إيقاف الرابط'
    : 'تفعيل الرابط'

  return (
    <aside
      aria-label="معاينة القصة"
      className={previewCardClass}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm opacity-60">
          معاينة سريعة
        </h2>

        <bdi className="rounded-full bg-primary/5 px-3 py-1 text-xs font-bold dark:bg-white/10">
          {id}
        </bdi>
      </div>

      {/* Story Information */}
      <div className="flex items-center gap-4">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={`غلاف ${title}`}
            className="size-20 shrink-0 rounded-xl object-cover"
          />
        ) : (
          <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-primary/5 dark:bg-white/10">
            <BookOpen size={28} />
          </div>
        )}

        <div className="flex min-w-0 flex-col items-start gap-2">
          <h3 className="font-display text-base leading-relaxed">
            {title}
          </h3>

          <p className="text-xs opacity-60">
            {childName}
          </p>

          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
            {storyTypes[type] ?? 'غير محدد'}
          </span>
        </div>
      </div>

      {/* Additional Information */}
      <div className="grid grid-cols-2 gap-3 rounded-xl bg-primary/5 p-3 text-xs dark:bg-white/5">
        <div className="flex flex-col gap-2">
          <span className="opacity-50">
            حالة الرابط
          </span>

          <span
            className={
              isActive
                ? 'font-bold text-teal-700 dark:text-teal-300'
                : 'font-bold text-red-600 dark:text-red-400'
            }
          >
            {qrStatuses[qrStatus] ?? 'غير محدد'}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="flex items-center gap-1 opacity-50">
            <CalendarDays size={13} />
            تاريخ الإنشاء
          </span>

          <time dateTime={createdAt}>
            {dateFormatter.format(new Date(createdAt))}
          </time>
        </div>
      </div>

      {/* Audio Preview */}
      <div className="flex min-w-0 flex-col items-center gap-3 rounded-xl bg-primary p-4 text-white">
        <p className="text-center text-xs">
          معاينة السرد الصوتي
        </p>

        {audioUrl ? (
          <audio
            key={audioUrl}
            src={audioUrl}
            controls
            preload="none"
            aria-label={`السرد الصوتي لقصة ${title}`}
            className="w-full"
          />
        ) : (
          <>
            <button
              type="button"
              disabled
              aria-label="الصوت غير متاح حالياً"
              className="flex size-10 items-center justify-center rounded-full bg-orange text-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Play size={18} />
            </button>

            <span className="text-center text-xs opacity-60">
              الصوت غير متاح حالياً
            </span>
          </>
        )}
      </div>

      {/* QR Preview */}
      <div className="flex flex-col items-center gap-3 rounded-xl bg-primary/5 p-4 dark:bg-white/10">
        {qrImageUrl ? (
          <img
            src={qrImageUrl}
            alt={`رمز QR لقصة ${title}`}
            className="size-36 rounded-lg bg-white object-contain p-2"
          />
        ) : (
          <>
            <QrCode
              size={48}
              aria-hidden="true"
              className="opacity-50"
            />

            <span className="text-center text-xs opacity-60">
              رمز QR غير متاح حالياً
            </span>
          </>
        )}

        {qrImageUrl && (
          <a
            href={qrImageUrl}
            download={`${id}-QR.png`}
            className="flex min-h-10 w-full items-center justify-center gap-2 rounded-full bg-secondary text-xs text-primary transition-colors hover:bg-secondary/80"
          >
            <Download size={15} />
            تنزيل رمز QR
          </a>
        )}
      </div>

      {/* Toggle QR */}
      <button
        type="button"
        disabled={!onToggleQr}
        onClick={() => onToggleQr?.(id)}
        className={`flex min-h-11 items-center justify-center gap-2 rounded-full text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
          isActive
            ? 'bg-red-500/15 text-red-600 hover:bg-red-500/25 dark:text-red-400'
            : 'bg-teal/15 text-teal-700 hover:bg-teal/25 dark:text-teal-300'
        }`}
      >
        <StatusIcon size={16} aria-hidden="true" />

        {actionLabel}
      </button>
    </aside>
  )
}