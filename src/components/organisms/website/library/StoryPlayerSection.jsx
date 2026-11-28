import StoryCoverCard from '../../../molecules/StoryCoverCard'
import StoryQRCard from '../../../molecules/StoryQRCard'
import StoryInfo from '../../../molecules/StoryInfo'
import AudioProgress from '../../../molecules/AudioProgress'
import AudioControls from '../../../molecules/AudioControls'
import AudioSettings from '../../../molecules/AudioSettings'

export default function StoryPlayerSection({
    story,
    player = {},
    onFavorite,
    onDownload,
}) {
    return (
        <section className="grid overflow-hidden rounded-3xl border border-primary/5 bg-white shadow-xl transition-colors duration-300 dark:border-white/10 dark:bg-primary/20 lg:grid-cols-[5fr_7fr]">

            {/* Cover and QR card */}
            <div className="min-w-0 space-y-5 bg-primary/5 p-5 dark:bg-white/5 lg:p-8">

                <StoryCoverCard
                    image={story.image}
                    title={story.title}
                    badge={story.badge}
                    isPlaying={player.isPlaying}
                    onPlay={player.onPlay}
                />

                <StoryQRCard
                    qrImage={story.qrImage}
                    storyLink={story.storyLink}
                    storyCode={story.storyCode}
                    onDownload={onDownload}
                />

            </div>

            {/* Story information and audio player */}
            <div className="flex min-w-0 flex-col justify-between gap-8 p-5 lg:p-8">

                <StoryInfo
                    title={story.title}
                    tags={story.tags}
                    narrator={story.narrator}
                    narratorDescription={story.narratorDescription}
                    isFavorite={story.isFavorite}
                    onFavorite={onFavorite}
                />

                <AudioProgress
                    currentTime={player.currentTime}
                    duration={player.duration ?? story.duration}
                    chapter={player.chapter ?? story.chapter}
                    onSeek={player.onSeek}
                />

                <AudioControls {...player} />

                <AudioSettings {...player} />

            </div>

        </section>
    )
}