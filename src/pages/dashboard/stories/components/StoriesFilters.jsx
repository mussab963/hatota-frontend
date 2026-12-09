import { Search } from 'lucide-react'

const filters = [
    { value: 'all', label: 'الكل' },
    { value: 'family', label: 'عائلي' },
    { value: 'school', label: 'مدارس' },
]

export default function StoriesFilters({
    searchQuery,
    activeFilter,
    onSearchChange,
    onSubmitSearch,
    onFilterChange,
}) {
    return (
        <div className="@container rounded-2xl bg-white p-4 dark:bg-white/5">
            <div className="flex flex-col gap-4 @min-[650px]:flex-row @min-[650px]:items-center @min-[650px]:justify-between">

                <form
                    onSubmit={event => {
                        event.preventDefault()
                        onSubmitSearch()
                    }}
                    className="relative w-full @min-[650px]:max-w-md"
                >
                    <Search
                        size={18}
                        aria-hidden="true"
                        className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 opacity-50"
                    />

                    <input
                        type="search"
                        value={searchQuery}
                        onChange={event => onSearchChange(event.target.value)}
                        placeholder="ابحث باسم الطفل، عنوان القصة، أو رمز QR..."
                        aria-label="البحث عن قصة"
                        className="min-h-11 w-full rounded-xl border border-transparent bg-primary/5 ps-11 pe-4 text-sm outline-none transition-colors placeholder:text-current/50 focus:border-primary/40 dark:bg-white/5 dark:focus:border-secondary/50"
                    />
                </form>

                <div
                    role="group"
                    aria-label="تصفية القصص حسب النوع"
                    className="flex flex-wrap items-center gap-2"
                >
                    <span className="text-xs opacity-60">
                        تصفية حسب النوع:
                    </span>

                    {filters.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={activeFilter === value}
                            onClick={() => onFilterChange(value)}
                            className={`min-h-10 cursor-pointer rounded-full px-4 text-xs transition-colors ${
                                activeFilter === value
                                    ? 'bg-primary text-white dark:bg-secondary dark:text-primary'
                                    : 'bg-primary/5 hover:bg-primary/10 dark:bg-white/5 dark:hover:bg-white/10'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    )
}