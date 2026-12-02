
import { useState } from "react";
import { Download } from "lucide-react";

import SchoolStoryCard from "../components/SchoolStoryCard";

export default function SchoolStoriesSection({
    stories,
    filters,
    onPlay,
    onDownloadQR,
    onShare,
    onPrint,
    onCopyLibraryLink,
    onDownloadPDF,
}) {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredStories =
        activeFilter === "all"
            ? stories
            : stories.filter((story) =>
                story.filters.includes(activeFilter)
            );

    const secondaryButtonClass =
        "rounded-xl border border-slate-200 px-3 py-2.5 text-xs text-primary transition-colors duration-300 hover:bg-primary/10 disabled:cursor-not-allowed dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/10";

    return (
        <section className="space-y-6 font-body">
            {/* Section header */}
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="space-y-3">
                    <span className="text-xs text-primary dark:text-secondary">
                        تقنية الفصل الذكي والربط الصوتي
                    </span>

                    <h2 className="font-display text-xl leading-relaxed text-primary sm:text-2xl dark:text-secondary">
                        بطاقات الـ QR المدرسية الجاهزة للاستماع والطباعة
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        اطبعي البطاقات وضعيها في أركان الصف، أو ألصقيها
                        في مذكرة الطفل لتستمع إليها الأم في المنزل.
                    </p>
                </div>

                {/* Section actions */}
                <div className="flex flex-wrap gap-2 xl:shrink-0">
                    <button
                        type="button"
                        onClick={onPrint}
                        disabled={!onPrint}
                        className={secondaryButtonClass}
                    >
                        طباعة ملصقات الخزائن
                    </button>

                    <button
                        type="button"
                        onClick={onCopyLibraryLink}
                        disabled={!onCopyLibraryLink}
                        className={secondaryButtonClass}
                    >
                        نسخ رابط مكتبة الصف
                    </button>

                    <button
                        type="button"
                        onClick={onDownloadPDF}
                        disabled={!onDownloadPDF}
                        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs text-white transition-colors duration-300 hover:bg-primary/85 disabled:cursor-not-allowed dark:bg-secondary dark:text-primary dark:hover:bg-gold"
                    >
                        تحميل PDF جماعي للطباعة (A4 / A5)

                        <Download size={15} />
                    </button>
                </div>
            </div>

            {/* Story filters */}
            <div className="flex flex-wrap items-center gap-2">
                {filters.map((filter) => {
                    const isActive = activeFilter === filter.id;

                    return (
                        <button
                            key={filter.id}
                            type="button"
                            aria-pressed={isActive}
                            onClick={() => setActiveFilter(filter.id)}
                            className={`cursor-pointer rounded-full px-4 py-2 text-xs transition-colors duration-300 ${isActive
                                    ? "bg-secondary text-primary"
                                    : "bg-[#EEEFF7] text-slate-600 hover:bg-primary/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                                }`}
                        >
                            {filter.label}

                            {filter.id === "all" &&
                                ` (${stories.length} قصة)`}
                        </button>
                    );
                })}
            </div>

            {/* Stories grid */}
            {filteredStories.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredStories.map((story) => (
                        <SchoolStoryCard
                            key={story.id}
                            story={story}
                            onPlay={onPlay}
                            onDownloadQR={onDownloadQR}
                            onShare={onShare}
                        />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
                    لا توجد قصص ضمن هذا التصنيف حالياً.
                </div>
            )}
        </section>
    );
}
