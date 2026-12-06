import { useState, useEffect, useRef } from 'react'
import { LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../../hooks/useAuth'

import {
    getAdminStories,
    getAdminStory,
    updateAdminStoryLink,
} from '../../../../services/adminService'

import StoriesFilters from '../components/StoriesFilters'
import StoriesTable from '../components/StoriesTable'
import StoryPreview from '../components/StoryPreview'

import { STORIES_PER_PAGE } from '../data/storiesData'

const paginationButtonClass = `
    cursor-pointer rounded-lg border border-primary/10 px-3 py-2
    transition-colors hover:bg-primary/5
    disabled:cursor-not-allowed disabled:opacity-30
    dark:border-white/10 dark:hover:bg-white/10
`

export default function StoriesManagementSection() {
    const { getAccessToken } = useAuth()

    const [searchQuery, setSearchQuery] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)

    const [selectedStoryId, setSelectedStoryId] = useState(null)
    const [result, setResult] = useState(null)
    const [detailResult, setDetailResult] = useState(null)

    const [revision, setRevision] = useState(0)
    const [updating, setUpdating] = useState(false)
    const [updateError, setUpdateError] = useState('')

    const updatingRef = useRef(false)

    const requestKey = JSON.stringify([
        searchQuery,
        activeFilter,
        currentPage,
        revision,
    ])

    const loading = result?.key !== requestKey
    const stories = loading ? [] : result?.data ?? []
    const meta = loading ? null : result?.meta
    const error = loading ? '' : result?.error

    const detailKey = JSON.stringify([
        selectedStoryId,
        revision,
    ])

    const detailLoading =
        selectedStoryId !== null &&
        detailResult?.key !== detailKey

    const selectedStory =
        !detailLoading && selectedStoryId !== null
            ? detailResult?.data
            : null

    const detailError = detailLoading
        ? ''
        : detailResult?.error

    // Fetch stories
    useEffect(() => {
        const controller = new AbortController()

        async function fetchStories() {
            try {
                const token = await getAccessToken()

                const response = await getAdminStories(
                    token,
                    {
                        page: currentPage,
                        limit: STORIES_PER_PAGE,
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
                        error: 'تعذر تحميل القصص.',
                    })
                }
            }
        }

        const timer = setTimeout(fetchStories, 300)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [
        getAccessToken,
        currentPage,
        activeFilter,
        searchQuery,
        requestKey,
    ])

    // Fetch selected story
    useEffect(() => {
        if (selectedStoryId === null) return

        const controller = new AbortController()

        async function fetchDetails() {
            try {
                const token = await getAccessToken()

                const data = await getAdminStory(
                    token,
                    selectedStoryId,
                    { signal: controller.signal }
                )

                if (!controller.signal.aborted) {
                    setDetailResult({
                        key: detailKey,
                        data,
                        error: '',
                    })
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setDetailResult({
                        key: detailKey,
                        data: null,
                        error: error.response?.status === 404
                            ? 'القصة غير موجودة.'
                            : 'تعذر تحميل تفاصيل القصة.',
                    })
                }
            }
        }

        fetchDetails()

        return () => controller.abort()
    }, [
        getAccessToken,
        selectedStoryId,
        detailKey,
    ])

    function handlePageChange(page) {
        setCurrentPage(page)
        setSelectedStoryId(null)
        setUpdateError('')
    }

    function handleSearchChange(value) {
        setSearchQuery(value)
        handlePageChange(1)
    }

    function handleFilterChange(value) {
        setActiveFilter(value)
        handlePageChange(1)
    }

    function handleSelectStory(id) {
        if (updatingRef.current) return

        setDetailResult(null)
        setUpdateError('')

        setSelectedStoryId(previous =>
            previous === id ? null : id
        )
    }

    async function handleToggleQr(id, enabled) {
        if (updatingRef.current) return

        updatingRef.current = true
        setUpdating(true)
        setUpdateError('')

        try {
            const token = await getAccessToken()

            await updateAdminStoryLink(token, id, enabled)

            setRevision(previous => previous + 1)
        } catch {
            setUpdateError('تعذر تحديث حالة رابط القصة.')
        } finally {
            updatingRef.current = false
            setUpdating(false)
        }
    }

    const page = meta?.page ?? currentPage
    const total = meta?.total ?? 0
    const totalPages = meta?.totalPages ?? 1
    const pageSize = meta?.limit ?? STORIES_PER_PAGE

    return (
        <section
            aria-label="إدارة القصص والمحتوى"
            aria-busy={loading}
            className="@container flex min-w-0 flex-col gap-5"
        >
            <StoriesFilters
                searchQuery={searchQuery}
                activeFilter={activeFilter}
                onSearchChange={handleSearchChange}
                onFilterChange={handleFilterChange}
            />

            <div
                className={`grid min-w-0 items-start gap-5 ${
                    selectedStoryId !== null
                        ? '@min-[1000px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
                        : 'grid-cols-1'
                }`}
            >
                <div className="flex min-w-0 flex-col gap-4">

                    {loading ? (
                        <div
                            role="status"
                            className="flex items-center justify-center gap-2
                                rounded-2xl bg-white py-12 text-sm
                                dark:bg-white/5"
                        >
                            <LoaderCircle
                                size={18}
                                className="animate-spin"
                            />

                            جارٍ تحميل القصص...
                        </div>
                    ) : error ? (
                        <div
                            role="alert"
                            className="flex flex-wrap items-center
                                justify-between gap-3 rounded-xl
                                bg-red-500/10 p-4 text-sm
                                text-red-600 dark:text-red-400"
                        >
                            {error}

                            <button
                                type="button"
                                onClick={() => setRevision(value => value + 1)}
                                className="cursor-pointer font-bold underline"
                            >
                                إعادة المحاولة
                            </button>
                        </div>
                    ) : (
                        <>
                            <StoriesTable
                                stories={stories}
                                selectedStoryId={selectedStoryId}
                                onSelectStory={handleSelectStory}
                            />

                            <div className="flex flex-wrap items-center
                                justify-between gap-3 rounded-xl bg-white
                                p-4 text-xs dark:bg-white/5"
                            >
                                <p className="opacity-60" aria-live="polite">
                                    عرض {total === 0
                                        ? 0
                                        : (page - 1) * pageSize + 1}
                                    {' - '}
                                    {Math.min(page * pageSize, total)}
                                    {' '}من {total} قصة
                                </p>

                                {totalPages > 1 && (
                                    <nav
                                        aria-label="صفحات القصص"
                                        className="flex items-center gap-2"
                                    >
                                        <button
                                            type="button"
                                            disabled={page <= 1}
                                            onClick={() => handlePageChange(page - 1)}
                                            className={paginationButtonClass}
                                        >
                                            السابق
                                        </button>

                                        <span className="tabular-nums">
                                            {page} / {totalPages}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={page >= totalPages}
                                            onClick={() => handlePageChange(page + 1)}
                                            className={paginationButtonClass}
                                        >
                                            التالي
                                        </button>
                                    </nav>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {selectedStoryId !== null && (
                    <StoryPreview
                        story={selectedStory}
                        loading={detailLoading}
                        updating={updating}
                        error={updateError || detailError}
                        onToggleQr={handleToggleQr}
                    />
                )}
            </div>
        </section>
    )
}