import { Timer, Paintbrush } from "lucide-react";

export default function LibraryStoryCover({ story }) {
    const isDraft = story.status === "draft";

    const duration = story.durationSeconds ?? 0;
    const minutes = Math.floor(duration / 60);
    const seconds = duration % 60;

    const formattedDuration = `${minutes}:${String(seconds).padStart(2, "0")}`;

    return (
        <div className="group relative aspect-[3/2] overflow-hidden rounded-t-2xl font-body">
            {/* Story cover image */}
            <img
                src={story.cover}
                alt={story.title}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-500 ${isDraft
                    ? "opacity-60 blur-[1px]"
                    : "group-hover:scale-105"
                    }`}
            />

            {/* Draft overlay */}
            {isDraft && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-primary/20">
                    <div className="flex size-12 items-center justify-center rounded-full bg-white text-primary shadow-md">
                        <Paintbrush size={22} />
                    </div>

                    <span className="rounded-full bg-primary px-4 py-1.5 text-xs text-white">
                        بانتظار تأكيد الغلاف الفني
                    </span>
                </div>
            )}

            {/* Story badge */}
            <span
                className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[10px] ${isDraft || story.isGift
                    ? "bg-orange text-primary"
                    : "bg-primary text-white"
                    }`}
            >
                {story.badge}
            </span>

            {/* Child badge */}
            <span className="absolute bottom-3 right-3 rounded-full bg-secondary px-3 py-1.5 text-[10px] text-primary">
                {story.childName}

                {!isDraft && ` (${story.childAge} سنوات)`}
            </span>

            {/* Story duration */}
            {!isDraft && story.durationSeconds != null && (
                <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white px-2.5 py-1.5 text-[10px] text-primary shadow-sm">
                    <Timer size={13} />

                    <span dir="ltr">{formattedDuration}</span>
                </span>
            )}
        </div>
    );
}
