import { Mic, BookOpen } from "lucide-react";

import LibraryStoryCover from "./LibraryStoryCover";
import LibraryStoryActions from "./LibraryStoryActions";

export default function LibraryStoryCard({
    story,
    viewMode = "grid",
    onShowQR,
    onShare,
    onResume,
}) {

    const isDraft = story.status === "draft";
    const isCompleted = story.status === "completed";
    const isInProduction = story.status === "in_production";
    const isList = viewMode === "list";

    const statusLabels = {
        draft: "مسودة",
        completed: "مكتملة",
        in_production: "قيد الإنتاج",
        failed: "فشل الإنتاج",
        cancelled: "ملغاة",
    };

    const statusLabel =
        statusLabels[story.status] ?? "غير محددة";

    // Display the current production phase returned by the API
    const hasPhase =
        (isDraft || isInProduction) &&
        Number.isInteger(story.currentStep) &&
        Number.isInteger(story.totalSteps) &&
        story.totalSteps > 0 &&
        story.currentStep >= 1 &&
        story.currentStep <= story.totalSteps;

    const progress = hasPhase
        ? (story.currentStep / story.totalSteps) * 100
        : 0;

    return (
        <article
            className={`flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white font-body shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-[#22263D] ${isList ? "sm:flex-row" : ""
                }`}
        >
            {/* Story cover */}
            <div className={isList ? "shrink-0 sm:w-64" : "w-full"}>
                <LibraryStoryCover story={story} />
            </div>

            {/* Story content */}
            <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">

                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {story.category}
                    </span>

                    <span
                        className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] ${isCompleted
                            ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                            : "bg-orange/15 text-orange"
                            }`}
                    >
                        <span
                            className={`size-1.5 rounded-full ${isCompleted ? "bg-green-500" : "bg-orange"
                                }`}
                        />

                        {statusLabel}
                    </span>
                </div>

                <h3 className="font-display text-base leading-relaxed text-primary dark:text-secondary">
                    {story.title}
                </h3>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">

                    <span className="flex items-center gap-1.5">
                        <Mic size={14} />
                        {story.narrator}
                    </span>

                    <span className="flex items-center gap-1.5">
                        <BookOpen size={14} />
                        {story.childName}
                    </span>

                </div>

                <p className="flex-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    {story.description}
                </p>

                {/* Production phase */}
                {hasPhase && (
                    <div className="space-y-2 rounded-xl bg-[#EEEFF7] p-3 dark:bg-white/5">

                        <div className="flex items-center justify-between gap-2 text-xs text-primary dark:text-secondary">

                            <span>مرحلة إنتاج القصة</span>

                            <span>
                                {story.currentStep} من {story.totalSteps}
                            </span>

                        </div>

                        <div
                            role="progressbar"
                            aria-label="مرحلة إنتاج القصة"
                            aria-valuemin={0}
                            aria-valuemax={story.totalSteps}
                            aria-valuenow={story.currentStep}
                            className="h-2 overflow-hidden rounded-full bg-white dark:bg-white/10"
                        >
                            <div
                                className="h-full rounded-full bg-orange transition-all duration-500"
                                style={{ width: `${progress}%` }}
                            />
                        </div>

                    </div>
                )}

                {/* Story actions */}
                <div className="mt-auto">
                    <LibraryStoryActions
                        story={story}
                        onShowQR={onShowQR}
                        onShare={onShare}
                        onResume={onResume}
                    />
                </div>

            </div>
        </article>
    );
}