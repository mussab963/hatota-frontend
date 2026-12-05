import {
    Search,
    LayoutGrid,
    List,
    ArrowDownUp,
} from "lucide-react";

export default function LibraryFilters({
    filters,
    activeFilter,
    onFilterChange,
    searchQuery,
    onSearchChange,
    sortOrder,
    onSortChange,
    viewMode,
    onViewModeChange,
    visibleCount,
    totalCount,
}) {
    return (
        <div className="space-y-5 rounded-2xl border border-slate-100 bg-white p-4 font-body shadow-sm sm:p-5 dark:border-white/10 dark:bg-[#22263D]">
            {/* Story filters */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                    {filters.map((filter) => {
                        const isActive = activeFilter === filter.id;

                        return (
                            <button
                                key={filter.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => onFilterChange(filter.id)}
                                className={`flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs transition-colors duration-300 ${isActive
                                        ? "bg-primary text-white dark:bg-secondary dark:text-primary"
                                        : "bg-[#EEEFF7] text-primary hover:bg-primary/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                                    }`}
                            >
                                {filter.label}

                                <span
                                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${isActive
                                            ? "bg-white/15 dark:bg-primary/10"
                                            : "bg-white dark:bg-white/10"
                                        }`}
                                >
                                    {filter.count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                    عرض {visibleCount} من أصل {totalCount} حكايات
                </span>
            </div>

            {/* Search, sorting and view mode */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto]">

                {/* Search input */}
                <div className="flex min-w-0 items-center gap-2 rounded-full bg-[#EEEFF7] px-4 py-2.5 dark:bg-white/5">
                    <Search
                        size={17}
                        className="shrink-0 text-slate-500 dark:text-slate-400"
                    />

                    <input
                        type="search"
                        aria-label="البحث عن قصة"
                        value={searchQuery}
                        onChange={(event) =>
                            onSearchChange(event.target.value)
                        }
                        placeholder="ابحث بعنوان القصة، اسم الطفل أو الراوي..."
                        className="w-full min-w-0 bg-transparent text-xs text-primary outline-none placeholder:text-slate-400 dark:text-slate-200"
                    />
                </div>

                {/* Sorting */}
                <div className="flex min-w-0 items-center gap-2 rounded-full bg-[#EEEFF7] px-4 py-2.5 dark:bg-white/5">
                    <ArrowDownUp
                        size={16}
                        className="shrink-0 text-slate-500 dark:text-slate-400"
                    />

                    <select
                        aria-label="ترتيب القصص"
                        value={sortOrder}
                        onChange={(event) =>
                            onSortChange(event.target.value)
                        }
                        className="w-full min-w-0 cursor-pointer bg-transparent text-xs text-primary outline-none dark:text-slate-200"
                    >
                        <option
                            value="newest"
                            className="dark:bg-[#22263D]"
                        >
                            الأحدث أولاً
                        </option>

                        <option
                            value="oldest"
                            className="dark:bg-[#22263D]"
                        >
                            الأقدم أولاً
                        </option>
                    </select>
                </div>

                {/* View mode */}
                <div className="flex w-fit items-center gap-1 rounded-full bg-[#EEEFF7] p-1 dark:bg-white/5">
                    {[
                        {
                            id: "grid",
                            icon: LayoutGrid,
                            label: "عرض البطاقات",
                        },
                        {
                            id: "list",
                            icon: List,
                            label: "عرض القائمة",
                        },
                    ].map(({ id, icon: Icon, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-label={label}
                            aria-pressed={viewMode === id}
                            title={label}
                            onClick={() => onViewModeChange(id)}
                            className={`flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-300 ${viewMode === id
                                    ? "bg-white text-primary shadow-sm dark:bg-secondary"
                                    : "text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-secondary"
                                }`}
                        >
                            <Icon size={17} />
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
