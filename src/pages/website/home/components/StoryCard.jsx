import { useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import Button from '../../../../components/atoms/Button'
export default function StoryCard({
    title,
    description,
    videoSrc,
    onVideoPlay,
}) {
    const videoRef = useRef(null)
    const [isPlaying, setIsPlaying] = useState(false)
    const [playbackError, setPlaybackError] = useState(false)

    // Control the video using the existing story button
    async function handlePlayback() {
        const video = videoRef.current

        if (!video) return

        if (video.paused) {
            try {
                setPlaybackError(false)
                await video.play()
            } catch {
                setPlaybackError(true)
            }
        } else {
            video.pause()
        }
    }

    return (
        <article className="group overflow-hidden rounded-2xl border border-primary/15 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-primary/20">

            {/* Story video */}
            <div className="overflow-hidden bg-black">
                <video
                    ref={videoRef}
                    src={videoSrc}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={title}
                    onPlay={(event) => {
                        onVideoPlay?.(event.currentTarget)
                        setIsPlaying(true)
                    }}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => {
                        setIsPlaying(false)
                        setPlaybackError(true)
                    }}
                    className="aspect-[5/4] w-full object-cover" />
            </div>

            <div className="flex items-center justify-between gap-3 p-4 font-body">

                <div className="min-w-0 space-y-1">
                    <h3 className="text-sm font-bold text-primary dark:text-white">
                        {title}
                    </h3>

                    <p className="text-xs leading-relaxed text-primary/80 dark:text-white/70">
                        {description}
                    </p>
                </div>

                <Button
                    onClick={handlePlayback}
                    className="shrink-0"
                    aria-label={`${isPlaying ? 'إيقاف مؤقت' : 'استمع إلى'} ${title}`}
                >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}

                    {isPlaying ? 'إيقاف' : 'استمع'}
                </Button>

            </div>

            {playbackError && (
                <p
                    role="alert"
                    className="px-4 pb-4 text-xs text-red-500"
                >
                    تعذر تشغيل الفيديو، يرجى المحاولة مجدداً.
                </p>
            )}

        </article>
    )
}