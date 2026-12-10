import { useState, useEffect, useRef } from 'react'
import { X, LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../../hooks/useAuth'
import { getAdminStoryRequests } from '../../../../services/adminService'

import RecentOrdersFilters from '../components/RecentOrdersFilters'
import RecentOrdersTable from '../components/RecentOrdersTable'
import RecentOrdersPagination from '../components/RecentOrdersPagination'

import {
    orderStatuses,
    orderFilters,
    ORDERS_PER_PAGE,
    recentOrders,
} from '../data/recentOrdersData'

// Normalize search text
function normalizeText(value) {
    return String(value ?? '')
        .trim()
        .toLowerCase()
}

// Filter demo orders
function filterDemoOrders(searchQuery, activeFilter) {
    const query = normalizeText(searchQuery)

    return recentOrders.filter(order => {
        const matchesFilter =
            activeFilter === 'all' ||
            order.type === activeFilter

        const searchableFields = [
            order.id,
            order.customer,
            order.customerDetails,
            order.product,
            order.narrator,
        ]

        const matchesSearch = searchableFields.some(field =>
            normalizeText(field).includes(query)
        )

        return matchesFilter && matchesSearch
    })
}

const reviewStatuses = ['recording', 'script_review', 'audio_review', 'media_review', 'generating_script', 'generating_media', 'التسجيل الصوتي', 'مراجعة السيناريو', 'مراجعة الصوت']

// Prepare demo orders for the table
function prepareDemoOrders(orders) {
    return orders.map(order => ({
        ...order,
        status: reviewStatuses.includes(order.status) ? 'script_review' : order.status,

        customerDetails:
            order.customerDetails ??
            (order.type === 'school'
                ? 'حساب مدرسي'
                : 'طلب عائلي'),

        actions: order.actions ?? ['view'],
    }))
}

// Main Section
export default function DashboardRecentOrdersSection() {

    const { getAccessToken } = useAuth()

    // Search and filters
    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)

    // Selected order
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [demoStatuses, setDemoStatuses] = useState({})

    // API result
    const [result, setResult] = useState(null)

    // Data source:
    // null = checking API
    // api = real backend data
    // demo = demo data
    const [sourceMode, setSourceMode] = useState(null)

    const [connectionError, setConnectionError] = useState('')
    const [retryCount, setRetryCount] = useState(0)

    const dialogRef = useRef(null)

    // Request key
    const requestKey = JSON.stringify([
        searchQuery,
        activeFilter,
        currentPage,
        sourceMode,
        retryCount,
    ])

    // Current state
    const loading = result?.key !== requestKey

    const isDemo = !loading && result?.isDemo === true
    const pageOrders = loading ? [] : result?.data ?? []
    const orders = isDemo
        ? pageOrders.map(order => ({
            ...order,
            status: demoStatuses[order.id] ?? order.status,
        }))
        : pageOrders

    const meta = loading ? null : result?.meta
    const canReviewDemoOrder = isDemo &&
        selectedOrder?.status === 'script_review'

    // Load Orders
    useEffect(() => {

        const controller = new AbortController()

        async function fetchOrders() {

            // --------------------------------
            // Demo Mode
            // --------------------------------

            if (sourceMode === 'demo') {

                const filteredOrders = filterDemoOrders(
                    searchQuery,
                    activeFilter
                )

                const totalPages = Math.max(
                    1,
                    Math.ceil(
                        filteredOrders.length / ORDERS_PER_PAGE
                    )
                )

                const safePage = Math.min(
                    currentPage,
                    totalPages
                )

                // Correct page if necessary
                if (safePage !== currentPage) {
                    setCurrentPage(safePage)
                    return
                }

                const startIndex =
                    (safePage - 1) * ORDERS_PER_PAGE

                const visibleOrders = filteredOrders.slice(
                    startIndex,
                    startIndex + ORDERS_PER_PAGE
                )

                if (!controller.signal.aborted) {
                    setResult({
                        key: requestKey,

                        data: prepareDemoOrders(visibleOrders),

                        meta: {
                            page: safePage,
                            limit: ORDERS_PER_PAGE,
                            total: filteredOrders.length,
                            totalPages,
                        },

                        isDemo: true,
                    })
                }

                return
            }

            // --------------------------------
            // API Mode
            // --------------------------------

            try {

                const token = await getAccessToken()

                if (controller.signal.aborted) return

                // Initial check:
                // Determine whether the database contains orders.

                const params = sourceMode === null
                    ? {
                        page: 1,
                        limit: 1,
                    }
                    : {
                        page: currentPage,
                        limit: ORDERS_PER_PAGE,

                        search: searchQuery.trim() || undefined,

                        type: activeFilter === 'all'
                            ? undefined
                            : activeFilter,
                    }

                const response = await getAdminStoryRequests(
                    token,
                    params,
                    {
                        signal: controller.signal,
                    }
                )

                if (controller.signal.aborted) return

                const apiOrders = Array.isArray(response?.data)
                    ? response.data
                    : []

                // First API check
                if (sourceMode === null) {

                    const total = Number(
                        response?.meta?.total ?? apiOrders.length
                    )

                    setConnectionError('')

                    setSourceMode(
                        total > 0 ? 'api' : 'demo'
                    )

                    return
                }

                // Real API response
                const total = Number(
                    response?.meta?.total ?? apiOrders.length
                )

                const totalPages = Number(
                    response?.meta?.totalPages ??
                    Math.max(
                        1,
                        Math.ceil(total / ORDERS_PER_PAGE)
                    )
                )

                if (!controller.signal.aborted) {

                    setResult({
                        key: requestKey,

                        data: apiOrders,

                        meta: {
                            page: Number(
                                response?.meta?.page ?? currentPage
                            ),

                            limit: Number(
                                response?.meta?.limit ?? ORDERS_PER_PAGE
                            ),

                            total,
                            totalPages,
                        },

                        isDemo: false,
                    })

                }

            } catch {

                // If API fails, switch to demo mode

                if (!controller.signal.aborted) {

                    setConnectionError(
                        'تعذر الاتصال بالباك إند. يتم عرض بيانات تجريبية.'
                    )

                    setSourceMode('demo')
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
        sourceMode,
        retryCount,
        requestKey,
    ])

    // --------------------------------
    // Search
    // --------------------------------

    function handleSearchChange(value) {
        setSearchQuery(value)
        setCurrentPage(1)
        setSelectedOrder(null)
    }

    // --------------------------------
    // Filters
    // --------------------------------

    function handleFilterChange(value) {
        setActiveFilter(value)
        setCurrentPage(1)
        setSelectedOrder(null)
    }

    // --------------------------------
    // Pagination
    // --------------------------------

    function handlePageChange(page) {
        setCurrentPage(page)
        setSelectedOrder(null)
    }

    // --------------------------------
    // Order Details
    // --------------------------------

    function handleViewOrder(order) {
        setSelectedOrder(order)
        dialogRef.current?.showModal()
    }

    function handleCloseOrder() {
        dialogRef.current?.close()
    }

    // Local demo actions — no backend requests.
    function handleDemoAction(action) {
        if (!canReviewDemoOrder) return

        const { id } = selectedOrder
        const nextStatus = action === 'cancel'
            ? 'cancelled'
            : 'ready'

        if (action === 'cancel' && !window.confirm('هل تريد إلغاء هذا الطلب التجريبي؟')) return

        setDemoStatuses(previous => ({ ...previous, [id]: nextStatus }))
        setSelectedOrder(previous => ({ ...previous, status: nextStatus }))
    }

    // --------------------------------
    // Retry API
    // --------------------------------

    function handleRetry() {
        setResult(null)
        setConnectionError('')
        setSourceMode(null)
        setCurrentPage(1)

        setRetryCount(previous => previous + 1)
    }

    // --------------------------------
    // Filter Counts
    // --------------------------------

    const demoFilterCounts = recentOrders.reduce(
        (counts, order) => {

            counts[order.type] =
                (counts[order.type] ?? 0) + 1

            return counts

        },
        {
            all: recentOrders.length,
        }
    )

    // API only provides the count for the active filter.
    // Other category counts require a dedicated backend endpoint.

    const apiFilterCounts = Object.fromEntries(
        orderFilters.map(({ value }) => [
            value,
            value === activeFilter
                ? meta?.total ?? 0
                : '—',
        ])
    )

    const filterCounts = isDemo
        ? demoFilterCounts
        : apiFilterCounts

    // --------------------------------
    // Render
    // --------------------------------

    return (

        <section
            aria-labelledby="recent-orders-title"
            aria-busy={loading}
            className="@container flex min-w-0 flex-col gap-6
                rounded-2xl bg-white p-5 text-primary
                sm:p-6 dark:bg-white/5 dark:text-white"
        >

            {/* Section Header */}

            <div
                className="flex flex-col gap-5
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

                    <p className="mt-2 text-xs leading-relaxed
                        text-primary/60 dark:text-white/60"
                    >
                        متابعة طلبات القصص العائلية والمدرسية
                        ومراحل تجهيزها.
                    </p>

                </div>

                {/* Search and Filters */}

                <RecentOrdersFilters
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    activeFilter={activeFilter}
                    onFilterChange={handleFilterChange}
                    filterCounts={filterCounts}
                />

            </div>

            {isDemo && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs opacity-70">
                    <span role="status">{connectionError || 'وضع العرض التجريبي'}</span>
                    <button type="button" onClick={handleRetry} className="cursor-pointer underline">
                        إعادة الفحص
                    </button>
                </div>
            )}

            {/* Loading */}

            {loading ? (

                <div
                    role="status"
                    className="flex items-center justify-center
                        gap-2 py-12 text-sm opacity-60"
                >

                    <LoaderCircle
                        size={18}
                        className="animate-spin motion-reduce:animate-none"
                    />

                    جارٍ تحميل الطلبات...

                </div>

            ) : (

                <>

                    {/* Orders Table */}

                    <RecentOrdersTable
                        orders={orders}
                        onViewOrder={handleViewOrder}
                    />

                    {/* Pagination */}

                    <RecentOrdersPagination
                        currentPage={meta?.page ?? currentPage}
                        totalPages={meta?.totalPages ?? 1}
                        totalItems={meta?.total ?? 0}
                        pageSize={meta?.limit ?? ORDERS_PER_PAGE}
                        onPageChange={handlePageChange}
                    />

                </>

            )}

            {/* Order Details Dialog */}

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

                        {/* Dialog Header */}

                        <div className="flex items-center
                            justify-between gap-4"
                        >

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
                                    items-center justify-center
                                    rounded-full bg-primary/5
                                    transition-colors hover:bg-primary/10
                                    dark:bg-white/10
                                    dark:hover:bg-white/20"
                            >
                                <X size={20} />
                            </button>

                        </div>

                        {/* Order Information */}

                        <dl
                            className="flex flex-col divide-y
                                divide-primary/10
                                dark:divide-white/10"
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
                                    value:
                                        selectedOrder.status === 'cancelled'
                                            ? 'ملغى'
                                            : isDemo && selectedOrder.status === 'script_review'
                                                ? 'مراجعة المحتوى'
                                                : orderStatuses[selectedOrder.status] ?? selectedOrder.status,
                                },
                                {
                                    label: 'التوقيت',
                                    value: selectedOrder.time,
                                },
                            ].map(({ label, value }) => (

                                <div
                                    key={label}
                                    className="flex items-start
                                        justify-between gap-4
                                        py-3 text-sm"
                                >

                                    <dt className="shrink-0 opacity-60">
                                        {label}
                                    </dt>

                                    <dd className="text-end">
                                        <bdi>{value ?? '—'}</bdi>
                                    </dd>

                                </div>

                            ))}

                        </dl>

                        {canReviewDemoOrder && (
                            <div className="rounded-xl bg-primary/5 p-4 dark:bg-white/5">
                                <h4 className="mb-2 text-sm font-bold">نص القصة — نموذج تجريبي</h4>
                                <p className="text-sm leading-loose">
                                    في يوم جميل، بدأ بطل حكاية «{selectedOrder.product}» رحلة جديدة، وتعلّم خلالها أن التعاون والشجاعة يساعدانه على تجاوز الصعوبات ومساعدة أصدقائه.
                                </p>
                            </div>
                        )}

                        {isDemo && (
                            <div className="flex flex-col gap-3 border-t border-primary/10 pt-4 dark:border-white/10">
                                <p className="text-xs opacity-70" role="status">
                                    إجراءات تجريبية فقط، لا تُحفظ في قاعدة البيانات.
                                </p>
                                {canReviewDemoOrder && (
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => handleDemoAction('approve')}
                                            className="flex-1 cursor-pointer rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                                        >
                                            الموافقة على المحتوى
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDemoAction('cancel')}
                                            className="flex-1 cursor-pointer rounded-xl bg-red-500/10 px-4 py-3 text-sm font-bold text-red-700 transition-colors hover:bg-red-500/20 dark:text-red-400"
                                        >
                                            إلغاء الطلب
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                )}

            </dialog>

        </section>

    )
}