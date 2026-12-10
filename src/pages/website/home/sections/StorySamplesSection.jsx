import StoryCard from '../components/StoryCard'
import { useRef } from 'react'

// Local story samples until backend integration is completed
const videoBase = `${import.meta.env.BASE_URL}videos/samples/`

const storySamples = [
    {
        id: 1,
        title: 'مغامرة في الفضاء',
        description: 'رحلة ساحرة بين النجوم والكواكب.',
        videoSrc: `${videoBase}space.mp4`,
    },
    {
        id: 2,
        title: 'مغامرة في الغابة',
        description: 'رحلة مليئة بالاكتشافات والأصدقاء.',
        videoSrc: `${videoBase}forest.mp4`,
    },
    {
        id: 3,
        title: 'مغامرة في المدرسة',
        description: 'حكاية جميلة عن الصداقة والتعاون.',
        videoSrc: `${videoBase}school.mp4`,
    },
    {
        id: 4,
        title: 'نور ورحلة اللؤلؤة المضيئة',
        description: 'مغامرة ساحرة في أعماق المحيط.',
        videoSrc: `${videoBase}ocean.mp4`,
    },
]

export default function StorySamplesSection() {
    const activeVideoRef = useRef(null)

    // Pause the previous video when another one starts
    function handleVideoPlay(video) {
        if (activeVideoRef.current && activeVideoRef.current !== video) {
            activeVideoRef.current.pause()
        }

        activeVideoRef.current = video
    }
    return (
        <section
            id="story-samples"
            className="w-full scroll-mt-28 bg-slate-50 py-12 transition-colors duration-300 dark:bg-[#191C30] lg:py-16"
        >
            <div className="mx-auto max-w-7xl px-6">

                <div className="mb-10 space-y-3 text-center">
                    <h2 className="font-display text-2xl text-primary dark:text-white md:text-3xl">
                        اسمع نماذج من حكاياتنا
                    </h2>

                    <p className="font-body text-base text-primary/80 dark:text-white/80">
                        قصص صنعناها بحب
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {storySamples.map(story => (
                        <StoryCard
                            key={story.id}
                            title={story.title}
                            description={story.description}
                            videoSrc={story.videoSrc}
                            onVideoPlay={handleVideoPlay}
                        />
                    ))}
                </div>

            </div>
        </section>
    )
}