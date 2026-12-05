
import { useState } from "react";
import { BookOpen } from "lucide-react";

import LibraryFilters from "../components/LibraryFilters";
import LibraryStoryCard from "../components/LibraryStoryCard";

export default function LibraryStoriesSection({
    stories,
    onShowQR,
    onShare,
    onResume,
}) {
    const [activeFilter, setActiveFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortOrder, setSortOrder] = useState("newest");
    const [viewMode, setViewMode] = useState("grid");

    // Generate child filters dynamically
    const childrenNames = [
        ...new Set(stories.map((story) => story.childName)),
    ];

    const filters = [
        {
            id: "all",
            label: "جميع القصص",
            count: stories.length,
        },

        ...childrenNames.map((name) => ({
            id: `child:${name}`,
            label: name,
            count: stories.filter(
                (story) => story.childName === name
            ).length,
        })),

        {
            id: "completed",
            label: "مكتملة",
            count: stories.filter(
                (story) => story.status === "completed"
            ).length,
        },

        {
            id: "draft",
            label: "مسودة",
            count: stories.filter(
                (story) => story.status === "draft"
            ).length,
        },
    ];

    const normalizedQuery = searchQuery.trim().toLowerCase();

    // Filter and search stories
    const visibleStories = stories
        .filter((story) => {
            if (activeFilter === "all") return true;

            if (activeFilter.startsWith("child:")) {
                return activeFilter === `child:${story.childName}`;
            }

            return story.status === activeFilter;
        })
        .filter((story) => {
            const searchableText = [
                story.title,
                story.childName,
                story.narrator,
                story.category,
            ]
                .join(" ")
                .toLowerCase();

            return searchableText.includes(normalizedQuery);
        })
        .sort((a, b) =>
            sortOrder === "newest"
                ? b.createdAt.localeCompare(a.createdAt)
                : a.createdAt.localeCompare(b.createdAt)
        );

    function resetFilters() {
        setActiveFilter("all");
        setSearchQuery("");
    }

    return (
        <section className="space-y-5 font-body">
            {/* Library filters */}
            <LibraryFilters
                filters={filters}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortOrder={sortOrder}
                onSortChange={setSortOrder}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                visibleCount={visibleStories.length}
                totalCount={stories.length}
            />

            {/* Stories */}
            {visibleStories.length > 0 ? (
                <div
                    className={`grid gap-5 ${viewMode === "grid"
                            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                            : "grid-cols-1"
                        }`}
                >
                    {visibleStories.map((story) => (
                        <LibraryStoryCard
                            key={story.id}
                            story={story}
                            viewMode={viewMode}
                            onShowQR={onShowQR}
                            onShare={onShare}
                            onResume={onResume}
                        />
                    ))}
                </div>
            ) : (
                /* Empty state */
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-200 bg-white px-4 py-12 text-center dark:border-white/10 dark:bg-[#22263D]">
                    <BookOpen
                        size={40}
                        className="text-primary/50 dark:text-secondary/50"
                    />

                    <h3 className="font-display text-lg text-primary dark:text-secondary">
                        لا توجد قصص مطابقة
                    </h3>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        جرّب البحث بكلمات أخرى أو تغيير الفلتر المحدد.
                    </p>

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="cursor-pointer rounded-full bg-primary px-5 py-2.5 text-xs text-white transition-colors hover:bg-primary/85 dark:bg-secondary dark:text-primary"
                    >
                        عرض جميع القصص
                    </button>
                </div>
            )}
        </section>
    );
}
