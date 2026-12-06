import { useState, useEffect, useRef } from 'react'
import { X, LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../../hooks/useAuth'
import { getAdminStoryRequests } from '../../../../services/adminService'

import RecentOrdersFilters from '../components/RecentOrdersFilters'
import RecentOrdersTable from '../components/RecentOrdersTable'
import RecentOrdersPagination from '../components/RecentOrdersPagination'

import {
    orderStatuses,
    ORDERS_PER_PAGE,
} from '../data/recentOrdersData'

export default function DashboardRecentOrdersSection() {
    const { getAccessToken } = useAuth()

    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [result, setResult] = useState(null)
    const [retryCount, setRetryCount] = useState(0)

    const dialogRef = useRef(null)

    const requestKey = JSON.stringify([
        searchQuery,
        activeFilter,
        currentPage,
        retryCount,
    ])

    const loading = result?.key !== requestKey
    const error = loading ? '' : result?.error
    const orders = loading ? [] : result?.data ?? []
    const meta = loading ? null : result?.meta

    useEffect(() => {
        const controller = new AbortController()

        async function fetchOrders() {
            try {
                const token = await getAccessToken()

                const response = await getAdminStoryRequests(
                    token,
                    {
                        page: currentPage,
                        limit: ORDERS_PER_PAGE,
                        search: searchQuery.trim() || undefined,
                        type: activeFilter === 'all'
                            ? undefined
                            : activeFilter,
                    },
                    { signal: controller.signal }
                )

                if (!controller.signal.aborted) {
                    setResult({
                        key: requestKey,
                        data: response.data,
                        meta: response.meta,
                        error: '',
                    })
                }
            } catch {
                if (!controller.signal.aborted) {
                    setResult({
                        key: requestKey,
                        data: [],
                        meta: null,
                        error: 'تعذر تحميل طلبات القصص.',
                    })
                }
            }
        }

        const timer = setTimeout(fetchOrders, 300)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [
        getAccessToken,
        searchQuery,
        activeFilter,
        currentPage,
        requestKey,
    ])

    function handleSearchChange(value) {
        setSearchQuery(value)
        setCurrentPage(1)
    }

    function handleFilterChange(value) {
        setActiveFilter(value)
        setCurrentPage(1)
    }

    function handleViewOrder(order) {
        setSelectedOrder(order)
        dialogRef.current?.showModal()
    }

    return (
        <section
            aria-labelledby="recent-orders-title"
            aria-busy={loading}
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
                        أحدث طلبات القصص
                    </h2>

                    <p className="mt-2 text-xs leading-relaxed opacity-60">
                        متابعة طلبات القصص العائلية والمدرسية
                        ومراحل تجهيزها.
                    </p>
                </div>

                <RecentOrdersFilters
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    activeFilter={activeFilter}
                    onFilterChange={handleFilterChange}
                />
            </div>

            {/* Loading / Error / Table */}

            {loading ? (
                <div
                    role="status"
                    className="flex items-center justify-center gap-2 py-12 text-sm opacity-60"
                >
                    <LoaderCircle
                        size={18}
                        className="animate-spin"
                    />

                    جارٍ تحميل الطلبات...
                </div>
            ) : error ? (
                <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between
                        gap-3 rounded-xl bg-red-500/10 p-4
                        text-sm text-red-600 dark:text-red-400"
                >
                    <span>{error}</span>

                    <button
                        type="button"
                        onClick={() => setRetryCount(count => count + 1)}
                        className="cursor-pointer font-bold underline"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            ) : (
                <>
                    <RecentOrdersTable
                        orders={orders}
                        onViewOrder={handleViewOrder}
                    />

                    <RecentOrdersPagination
                        currentPage={meta?.page ?? currentPage}
                        totalPages={meta?.totalPages ?? 1}
                        totalItems={meta?.total ?? 0}
                        pageSize={meta?.limit ?? ORDERS_PER_PAGE}
                        onPageChange={setCurrentPage}
                    />
                </>
            )}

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
                                onClick={() => dialogRef.current?.close()}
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
                                    value: selectedOrder.id,
                                },
                                {
                                    label: 'العميل / المدرسة',
                                    value: selectedOrder.customer,
                                },
                                {
                                    label: 'اسم الحكاية',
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
                                        <bdi>{value ?? '—'}</bdi>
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