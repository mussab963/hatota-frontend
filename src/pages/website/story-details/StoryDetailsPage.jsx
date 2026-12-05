import { Link, useParams } from "react-router";

import StoryPageActions from "./components/StoryPageActions";
import StoryPlayerSection from "./sections/StoryPlayerSection";
import StoryChaptersSection from "./sections/StoryChaptersSection";
import CreateStoryCTA from "./sections/CreateStoryCTA";

import MagicStars from "../../../components/atoms/MagicStars";

import { libraryStories } from "../library/data/libraryStories";

const demoChapters = [
    {
        id: 1,
        number: "١",
        title: "في أطراف الغابة الوردية",
        timeRange: "00:00 - 02:45",
        description: "بداية هادئة",
        startTime: 0,
    },
    {
        id: 2,
        number: "٢",
        title: "لقاء أصدقاء النور",
        timeRange: "02:45 - 08:15",
        description: "منتصف المغامرة",
        startTime: 165,
    },
    {
        id: 3,
        number: "٣",
        title: "جسر النجوم ونوم عميق",
        timeRange: "08:15 - 12:25",
        description: "نهاية الحكاية",
        startTime: 495,
    },
];

const libraryStars = [
    { top: "5%", left: "6px", size: 16, delay: 0 },
    { top: "14%", left: "calc(100% - 22px)", size: 14, delay: 1.5 },
    { top: "32%", left: "8px", size: 12, delay: 2.5 },
    { top: "48%", left: "calc(100% - 22px)", size: 16, delay: 0.8 },
    { top: "68%", left: "6px", size: 14, delay: 3 },
    { top: "87%", left: "calc(100% - 20px)", size: 12, delay: 2 },
];

export default function StoryDetailsPage() {
    const { storyId } = useParams();

    // Find the selected story
    const selectedStory = libraryStories.find(
        (story) => String(story.id) === storyId
    );

    // Handle unavailable or incomplete stories
    if (!selectedStory || selectedStory.status !== "completed") {
        return (
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-4 py-20 text-center font-body">
                <h1 className="font-display text-2xl text-primary dark:text-secondary">
                    {selectedStory
                        ? "هذه الحكاية غير مكتملة"
                        : "الحكاية غير موجودة"}
                </h1>

                <p className="text-sm text-slate-500 dark:text-slate-400">
                    يمكنك العودة إلى مكتبتك واختيار حكاية أخرى.
                </p>

                <Link
                    to="/library"
                    className="rounded-xl bg-primary px-6 py-3 text-sm text-white transition-colors hover:bg-primary/85 dark:bg-secondary dark:text-primary"
                >
                    العودة إلى مكتبتي
                </Link>
            </div>
        );
    }

    // Temporary chapter data for the first story only
    const chapters = selectedStory.id === 1 ? demoChapters : [];

    // Adapt library data to the existing player components
    const story = {
        ...selectedStory,
        image: selectedStory.cover,
        badge: `${selectedStory.category} • ${selectedStory.badge}`,
        tags: [
            `البطل: ${selectedStory.childName} (${selectedStory.childAge} سنوات)`,
            selectedStory.category,
        ],
        narrator: `بصوت ${selectedStory.narrator}`,
        narratorDescription: selectedStory.description,
        duration: selectedStory.durationSeconds ?? 0,
        chapter: chapters[0]?.title ?? "الفصول غير متوفرة حالياً",
        isFavorite: false,
    };

    return (
        <div className="relative isolate w-full font-body">
            <MagicStars
                stars={libraryStars}
                className="mx-auto hidden max-w-[85rem] sm:block"
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl space-y-10 px-4 py-6 sm:px-6 lg:py-8">
                <StoryPageActions />

                <StoryPlayerSection
                    key={story.id}
                    story={story}
                />

                {chapters.length > 0 ? (
                    <StoryChaptersSection
                        chapters={chapters}
                        activeChapterId={chapters[0]?.id}
                    />
                ) : (
                    <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-[#22263D]">
                        <h2 className="font-display text-lg text-primary dark:text-secondary">
                            فصول الحكاية
                        </h2>

                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            ستتوفر فصول هذه الحكاية عند ربط بياناتها الفعلية.
                        </p>
                    </section>
                )}

                <CreateStoryCTA />
            </div>
        </div>
    );
}
