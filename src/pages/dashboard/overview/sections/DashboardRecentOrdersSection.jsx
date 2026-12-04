import { useState, useRef } from 'react'
import { X } from 'lucide-react'

import RecentOrdersFilters from '../components/RecentOrdersFilters'
import RecentOrdersTable from '../components/RecentOrdersTable'
import RecentOrdersPagination from '../components/RecentOrdersPagination'

import {
    recentOrders,
    orderStatuses,
    ORDERS_PER_PAGE,
} from '../data/recentOrdersData'

const filterCounts = recentOrders.reduce(
    (counts, order) => {
        counts[order.type] = (counts[order.type] ?? 0) + 1
        return counts
    },
    { all: recentOrders.length }
)

function normalizeText(value) {
    return String(value ?? '')
        .trim()
        .toLowerCase()
}

export default function DashboardRecentOrdersSection() {
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedOrder, setSelectedOrder] = useState(null)

    const dialogRef = useRef(null)

    const normalizedQuery = normalizeText(searchQuery)

    const filteredOrders = recentOrders.filter((order) => {
        const matchesFilter =
            activeFilter === 'all' ||
            order.type === activeFilter

        const searchableFields = [
            order.id,
            `#${order.id}`,
            order.customer,
            order.customerDetails,
            order.product,
            order.narrator,
        ]

        const matchesSearch = searchableFields.some((field) =>
            normalizeText(field).includes(normalizedQuery)
        )

        return matchesFilter && matchesSearch
    })

    const totalPages = Math.ceil(
        filteredOrders.length / ORDERS_PER_PAGE
    )

    const startIndex =
        (currentPage - 1) * ORDERS_PER_PAGE

    const visibleOrders = filteredOrders.slice(
        startIndex,
        startIndex + ORDERS_PER_PAGE
    )

    const handleSearchChange = (value) => {
        setSearchQuery(value)
        setCurrentPage(1)
    }

    const handleFilterChange = (value) => {
        setActiveFilter(value)
        setCurrentPage(1)
    }

    const handleViewOrder = (order) => {
        setSelectedOrder(order)
        dialogRef.current?.showModal()
    }

    const handleCloseOrder = () => {
        dialogRef.current?.close()
    }

    return (
        <section
            aria-labelledby="recent-orders-title"
            className="@container flex min-w-0 flex-col gap-6
                rounded-2xl bg-white p-5 text-primary
                sm:p-6 dark:bg-white/5 dark:text-white"
        >
            {/* Section Header */}
            <div className="flex flex-col gap-5
                @min-[900px]:flex-row
                @min-[900px]:items-center
                @min-[900px]:justify-between"
            >
                <div>
                    <h2
                        id="recent-orders-title"
                        className="font-display text-xl"
                    >
                        أحدث طلبات القصص واشتراكات المدارس
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed
                        text-primary/60 dark:text-white/60"
                    >
                        متابعة فورية للطلبات والاشتراكات
                        وحالات الصوت ورموز QR.
                    </p>
                </div>

                <RecentOrdersFilters
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    activeFilter={activeFilter}
                    onFilterChange={handleFilterChange}
                    filterCounts={filterCounts}
                />

            </div>

            {/* Orders Table */}
            <RecentOrdersTable
                orders={visibleOrders}
                onViewOrder={handleViewOrder}
            />

            {/* Pagination */}
            <RecentOrdersPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={filteredOrders.length}
                pageSize={ORDERS_PER_PAGE}
                onPageChange={setCurrentPage}
            />

            {/* Order Details */}
            <dialog
                ref={dialogRef}
                onClose={() => setSelectedOrder(null)}
                aria-labelledby="order-details-title"
                className="fixed inset-0 m-auto max-h-[85dvh]
                    w-[calc(100%-2rem)] max-w-md overflow-y-auto
                    rounded-2xl bg-white p-6 text-primary
                    shadow-xl backdrop:bg-black/50
                    dark:bg-[#191C30] dark:text-white"
            >
                {selectedOrder && (
                    <div className="flex flex-col gap-6">

                        <div className="flex items-center justify-between gap-4">

                            <h3
                                id="order-details-title"
                                className="font-display text-lg"
                            >
                                تفاصيل الطلب
                            </h3>

                            <button
                                type="button"
                                onClick={handleCloseOrder}
                                aria-label="إغلاق تفاصيل الطلب"
                                className="flex size-9 cursor-pointer
                                    items-center justify-center rounded-full
                                    bg-primary/5 transition-colors
                                    hover:bg-primary/10
                                    dark:bg-white/10 dark:hover:bg-white/20"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        <dl className="flex flex-col divide-y
                            divide-primary/10 dark:divide-white/10"
                        >
                            {[
                                {
                                    label: 'رقم الطلب',
                                    value: `#${selectedOrder.id}`,
                                },
                                {
                                    label: 'العميل / المدرسة',
                                    value: selectedOrder.customer,
                                },
                                {
                                    label: 'الحكاية أو الباقة',
                                    value: selectedOrder.product,
                                },
                                {
                                    label: 'الراوي الصوتي',
                                    value: selectedOrder.narrator,
                                },
                                {
                                    label: 'الحالة',
                                    value: orderStatuses[selectedOrder.status],
                                },
                                {
                                    label: 'التوقيت',
                                    value: selectedOrder.time,
                                },
                            ].map(({ label, value }) => (
                                <div
                                    key={label}
                                    className="flex items-start
                                        justify-between gap-4 py-3 text-sm"
                                >
                                    <dt className="shrink-0 opacity-60">
                                        {label}
                                    </dt>

                                    <dd>
                                        <bdi>{value}</bdi>
                                    </dd>
                                </div>
                            ))}
                        </dl>

                    </div>
                )}
            </dialog>

        </section>
    )
}