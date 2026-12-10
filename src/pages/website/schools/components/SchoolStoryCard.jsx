import {
    Timer,
    QrCode,
    Play,
    Download,
    Send,
} from "lucide-react";

export default function SchoolStoryCard({
    story,
    onPlay,
    onDownloadQR,
    onShare,
}) {
    return (
        <article className="flex h-full flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-3 font-body transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#22263D]">
            {/* Story cover */}
            <div className="relative aspect-square overflow-hidden rounded-xl">
                <img
                    src={story.cover}
                    alt={story.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Story badge */}
                <span
                    className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-[10px] ${story.isFeatured
                        ? "bg-orange text-primary"
                        : "bg-primary text-white"
                        }`}
                >
                    {story.badge}
                </span>

                {/* Story duration */}
                <span className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-white px-2 py-1 text-[10px] text-primary shadow-sm">
                    <Timer size={13} />

                    {story.durationMinutes} دقائق
                </span>
            </div>

            {/* Story information */}
            <div className="flex-1 space-y-1">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {story.category}
                </p>

                <h3 className="font-display text-sm leading-relaxed text-primary dark:text-secondary">
                    {story.title}
                </h3>
            </div>

            {/* QR card */}
            <div className="flex items-center gap-3 rounded-xl bg-[#EEEFF7] p-2.5 dark:bg-white/5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                    {story.qrUrl ? (
                        <img
                            src={story.qrUrl}
                            alt={`رمز QR لقصة ${story.title}`}
                            className="size-10 object-contain"
                        />
                    ) : (
                        <QrCode size={30} aria-hidden="true" />
                    )}
                </div>

                <div className="space-y-1">
                    <p className="text-xs text-primary dark:text-secondary">
                        {story.qrTitle}
                    </p>

                    <p className="text-[10px] text-slate-500 dark:text-slate-400">
                        {story.qrUrl ? story.qrDescription : "معاينة تجريبية"}
                    </p>
                </div>
            </div>

            {/* Story actions */}
            <div className="space-y-2">
                <button
                    type="button"
                    onClick={() => {
                        if (story.audioUrl) onPlay?.(story)
                    }}
                    aria-disabled={!story.audioUrl || !onPlay}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-xs text-white transition-colors duration-300 hover:bg-primary/85  dark:bg-secondary dark:text-primary dark:hover:bg-gold"
                >
                    <Play size={14} />

                    استماع مباشر بالصف
                </button>

                <div className="grid grid-cols-2 gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            if (story.qrUrl) onDownloadQR?.(story)
                        }}
                        aria-disabled={!story.qrUrl || !onDownloadQR}
                        className="flex items-center justify-center gap-1 rounded-xl bg-[#EEEFF7] px-2 py-2 text-[11px] text-primary transition-colors duration-300 hover:bg-primary/15  dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20"
                    >
                        <Download size={13} />

                        تحميل الـ QR
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            if (story.qrUrl) onShare?.(story)
                        }}
                        aria-disabled={!onShare} className="flex items-center justify-center gap-1 rounded-xl bg-[#EEEFF7] px-2 py-2 text-[11px] text-primary transition-colors duration-300 hover:bg-primary/15  dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20"
                    >
                        <Send size={13} />

                        إرسال لولي الأمر
                    </button>
                </div>
            </div>
        </article>
    );
}
