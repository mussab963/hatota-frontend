import { ChevronLeft, ChevronRight } from 'lucide-react'

const paginationButtonClass = `
    flex min-h-9 min-w-9 items-center justify-center
    gap-1 rounded-lg px-2 text-xs
    transition-colors duration-200
    focus-visible:outline-2
    focus-visible:outline-gold
    disabled:cursor-not-allowed
    disabled:opacity-40
`

const defaultButtonClass = `
    cursor-pointer bg-primary/5 text-primary
    hover:bg-primary/10
    dark:bg-white/5 dark:text-white
    dark:hover:bg-white/10
`

export default function RecentOrdersPagination({
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    onPageChange,
}) {
    const firstItem =
        totalItems === 0
            ? 0
            : (currentPage - 1) * pageSize + 1

    const lastItem = Math.min(
        currentPage * pageSize,
        totalItems
    )

    const firstPage = Math.max(
        1,
        Math.min(currentPage - 1, totalPages - 2)
    )

    const pages = Array.from(
        { length: Math.min(3, totalPages) },
        (_, index) => firstPage + index
    )

    return (
        <div className="flex flex-wrap items-center justify-between gap-4">

            {/* Results Information */}
            <p
                aria-live="polite"
                className="text-xs text-primary/60 dark:text-white/60"
            >
                عرض {firstItem} إلى {lastItem} من أصل {totalItems} عملية مسجلة
            </p>

            {/* Pagination Controls */}
            {totalPages > 1 && (
                <nav
                    aria-label="صفحات الطلبات"
                    className="flex flex-wrap items-center gap-2"
                >
                    <button
                        type="button"
                        disabled={currentPage === 1}
                        onClick={() => onPageChange(currentPage - 1)}
                        aria-label="الصفحة السابقة"
                        className={`${paginationButtonClass} ${defaultButtonClass}`}
                    >
                        <ChevronRight size={15} />
                        السابق
                    </button>

                    {pages.map((page) => (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onPageChange(page)}
                            aria-label={`الصفحة ${page}`}
                            aria-current={
                                currentPage === page
                                    ? 'page'
                                    : undefined
                            }
                            className={`
                                ${paginationButtonClass}
                                ${
                                    currentPage === page
                                        ? 'bg-primary text-white'
                                        : defaultButtonClass
                                }
                            `}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        type="button"
                        disabled={currentPage >= totalPages}
                        onClick={() => onPageChange(currentPage + 1)}
                        aria-label="الصفحة التالية"
                        className={`${paginationButtonClass} ${defaultButtonClass}`}
                    >
                        التالي
                        <ChevronLeft size={15} />
                    </button>

                </nav>
            )}

        </div>
    )
}