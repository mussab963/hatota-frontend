import {
    Play,
    Pause,
    SkipBack,
    SkipForward,
    Repeat,
    Grid3X3,
    FileText,
} from 'lucide-react'
function ControlButton({
    icon: Icon,
    label,
    onClick,
    active = false,
    plain = false,
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={!onClick}
            aria-label={label}
            title={label}
            className={`flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-300 enabled:hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 ${active
                ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                : plain
                    ? 'bg-transparent text-primary/70 dark:text-white/70'
                    : 'bg-primary/5 text-primary hover:bg-primary/10 dark:bg-white/10 dark:text-white'
                }`}
        >
            <Icon size={plain ? 16 : 18} aria-hidden="true" />
        </button>
    )
}

export default function AudioControls({
    isPlaying = false,
    isRepeating = false,
    onPlay,
    onNext,
    onPrevious,
    onRepeat,
    onChapters,
    onTranscript,
}) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">

            <ControlButton
                icon={SkipForward}
                label="المشهد التالي"
                onClick={onNext}
                plain
            />

            <ControlButton
                icon={FileText}
                label="نص القصة"
                onClick={onTranscript}
                plain
            />

            <button
                type="button"
                onClick={onPlay}
                disabled={!onPlay}
                aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل القصة'}
                className="flex size-16 shrink-0 cursor-pointer items-center justify-center rounded-full bg-orange text-primary shadow-lg shadow-orange/25 transition-all duration-300 enabled:hover:scale-105 disabled:cursor-not-allowed"
            >
                {isPlaying ? <Pause size={26} /> : <Play size={26} />}
            </button>

            <ControlButton
                icon={Grid3X3}
                label="مشاهد القصة"
                onClick={onChapters}
                plain
            />

            <ControlButton
                icon={SkipBack}
                label="المشهد السابق"
                onClick={onPrevious}
                plain
            />

            <ControlButton
                icon={Repeat}
                label="تكرار القصة"
                onClick={onRepeat}
                active={isRepeating}
                plain
            />

        </div>
    )
}