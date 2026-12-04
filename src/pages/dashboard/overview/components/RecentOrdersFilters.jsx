import { Search } from 'lucide-react'
import { orderFilters } from '../data/recentOrdersData'

export default function RecentOrdersFilters({
    searchQuery,
    onSearchChange,
    activeFilter,
    onFilterChange,
    filterCounts,
}) {
    return (
        <div className="flex w-full min-w-0 flex-col gap-3 @min-[900px]:w-auto">

            {/* Search */}
            <div className="relative">

                <Search
                    size={17}
                    aria-hidden="true"
                    className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-primary/50 dark:text-white/50"
                />

                <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) =>
                        onSearchChange(event.target.value)
                    }
                    placeholder="بحث باسم الطفل، المدرسة، أو الطلب..."
                    aria-label="البحث في الطلبات"
                    className="w-full rounded-xl border border-primary/10
                        bg-primary/5 py-3 pe-3 ps-10 text-xs
                        outline-none transition-colors
                        placeholder:text-primary/50
                        focus:border-primary/40
                        dark:border-white/10 dark:bg-white/5
                        dark:placeholder:text-white/40
                        dark:focus:border-secondary/50"
                />

            </div>

            {/* Filters */}
            <div
                role="group"
                aria-label="فلترة الطلبات"
                className="flex flex-wrap gap-1 rounded-xl bg-primary/5 p-1 dark:bg-white/5"
            >
                {orderFilters.map(({ value, label }) => (
                    <button
                        key={value}
                        type="button"
                        aria-pressed={activeFilter === value}
                        onClick={() => onFilterChange(value)}
                        className={`
                            cursor-pointer whitespace-nowrap
                            rounded-lg px-3 py-2 text-xs
                            transition-colors duration-200
                            focus-visible:outline-2
                            focus-visible:outline-gold

                            ${
                                activeFilter === value
                                    ? 'bg-primary text-white'
                                    : 'text-primary/70 hover:bg-primary/10 dark:text-white/70 dark:hover:bg-white/10'
                            }
                        `}
                    >
                        {label} ({filterCounts[value] ?? 0})
                    </button>
                ))}
            </div>

        </div>
    )
}