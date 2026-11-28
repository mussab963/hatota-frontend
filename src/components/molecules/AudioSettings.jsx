import { Moon, Gauge, Droplet } from 'lucide-react'

const sleepOptions = [
    { value: 'end', label: 'نهاية القصة' },
    { value: 10, label: '10 د' },
    { value: 20, label: '20 د' },
    { value: 30, label: '30 د' },
]

const speedOptions = [
    { value: 0.85, label: 'هادئ 0.85x' },
    { value: 1, label: 'عادي 1.0x' },
]

function SettingButton({ label, active, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={!onClick}
            aria-pressed={active}
            className={`shrink-0 whitespace-nowrap rounded-full px-2 py-2 font-body text-xs transition-colors duration-300 disabled:cursor-not-allowed ${active
                ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                : 'text-primary hover:bg-primary/10 dark:text-white/80 dark:hover:bg-white/10'
                }`}
        >
            {label}
        </button>
    )
}

export default function AudioSettings({
    sleepTimer = 'end',
    playbackRate = 0.85,
    natureVolume = 40,
    onSleepTimerChange,
    onPlaybackRateChange,
    onNatureVolumeChange,
}) {
    return (
        <div className="flex flex-wrap items-center gap-4 rounded-xl border border-primary/10 bg-primary/5 p-4 font-body dark:border-white/10 dark:bg-white/5">

            {/* Sleep timer */}
            <div className="flex-1 basis-48 space-y-2">                <h3 className="flex items-center gap-1 text-xs text-primary dark:text-white">
                <Moon size={14} />
                مؤقت النوم
            </h3>

                <div className="flex flex-wrap items-center gap-1">                    {sleepOptions.map(option => (
                    <SettingButton
                        key={option.value}
                        label={option.label}
                        active={sleepTimer === option.value}
                        onClick={onSleepTimerChange
                            ? () => onSleepTimerChange(option.value)
                            : undefined}
                    />
                ))}
                </div>
            </div>

            {/* Playback speed */}
            <div className="flex-1 basis-32 space-y-2">                <h3 className="flex items-center gap-1 text-xs text-primary dark:text-white">
                <Gauge size={14} />
                سرعة السرد
            </h3>

                <div className="flex items-center rounded-full bg-primary/5 dark:bg-white/5">
                    {speedOptions.map(option => (
                        <SettingButton
                            key={option.value}
                            label={option.label}
                            active={playbackRate === option.value}
                            onClick={onPlaybackRateChange
                                ? () => onPlaybackRateChange(option.value)
                                : undefined}
                        />
                    ))}
                </div>
            </div>

            {/* Nature sounds */}
            <div className="min-w-28 flex-1 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-primary dark:text-white">
                    <span className="flex items-center gap-1">
                        <Droplet size={14} />
                        همسات الطبيعة
                    </span>

                    <span>{natureVolume}%</span>
                </div>

                <input
                    type="range"
                    min={0}
                    max={100}
                    value={natureVolume}
                    onChange={event =>
                        onNatureVolumeChange?.(Number(event.target.value))
                    }
                    disabled={!onNatureVolumeChange}
                    aria-label="مستوى صوت الطبيعة"
                    className="block h-1.5 w-full cursor-pointer accent-primary disabled:cursor-not-allowed dark:accent-secondary"
                />
            </div>

        </div>
    )
}