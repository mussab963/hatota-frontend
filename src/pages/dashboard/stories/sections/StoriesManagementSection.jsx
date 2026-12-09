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

const CACHE_TIME = 60 * 1000

export default function StoriesManagementSection() {
    const { getAccessToken } = useAuth()

    const [searchQuery, setSearchQuery] = useState('')
    const [submittedSearch, setSubmittedSearch] = useState('')
    const [activeFilter, setActiveFilter] = useState('all')
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedStoryId, setSelectedStoryId] = useState(null)

    const [result, setResult] = useState(null)
    const [detailResult, setDetailResult] = useState(null)
    const [revision, setRevision] = useState(0)
    const [updating, setUpdating] = useState(false)
    const [updateError, setUpdateError] = useState('')

    const cache = useRef(new Map())
    const updatingRef = useRef(false)

    const requestKey = JSON.stringify([
        submittedSearch,
        activeFilter,
        currentPage,
        revision,
    ])

    const loading = result?.key !== requestKey
    const stories = loading ? [] : result?.data ?? []
    const meta = loading ? null : result?.meta
    const error = loading ? '' : result?.error

    const detailKey = JSON.stringify([selectedStoryId, revision])
    const detailLoading =
        selectedStoryId !== null && detailResult?.key !== detailKey

    const selectedStory = detailLoading ? null : detailResult?.data
    const detailError = detailLoading ? '' : detailResult?.error

    // جلب القصص مع استخدام الكاش
    useEffect(() => {
        const controller = new AbortController()

        async function loadStories() {
            const cached = cache.current.get(requestKey)

            if (cached && Date.now() - cached.time < CACHE_TIME) {
                setResult({ key: requestKey, ...cached })
                return
            }

            cache.current.delete(requestKey)

            try {
                const token = await getAccessToken()

                const response = await getAdminStories(token, {
                    page: currentPage,
                    limit: STORIES_PER_PAGE,
                    search: submittedSearch || undefined,
                    type: activeFilter === 'all' ? undefined : activeFilter,
                }, { signal: controller.signal })

                if (controller.signal.aborted) return

                const payload = response.data ?? []
                const data = Array.isArray(payload)
                    ? payload
                    : payload.stories ?? payload.items ?? payload.results ?? []

                const meta = response.meta ??
                    payload.meta ??
                    payload.pagination ?? {}

                const entry = {
                    data,
                    meta,
                    time: Date.now(),
                }

                cache.current.set(requestKey, entry)
                setResult({ key: requestKey, ...entry })
            } catch {
                if (!controller.signal.aborted) {
                    setResult({
                        key: requestKey,
                        data: [],
                        meta: null,
                        error: 'تعذر تحميل القصص. تحققي من الاتصال وحاولي مجدداً.',
                    })
                }
            }
        }

        loadStories()

        return () => controller.abort()
    }, [
        getAccessToken,
        requestKey,
        currentPage,
        submittedSearch,
        activeFilter,
    ])

    // تفاصيل القصة
    useEffect(() => {
        if (selectedStoryId === null) return

        const controller = new AbortController()

        async function loadDetails() {
            try {
                const token = await getAccessToken()
                const data = await getAdminStory(
                    token,
                    selectedStoryId,
                    { signal: controller.signal }
                )

                if (!controller.signal.aborted) {
                    setDetailResult({ key: detailKey, data })
                }
            } catch {
                if (!controller.signal.aborted) {
                    setDetailResult({
                        key: detailKey,
                        data: null,
                        error: 'تعذر تحميل تفاصيل القصة.',
                    })
                }
            }
        }

        loadDetails()
        return () => controller.abort()
    }, [getAccessToken, selectedStoryId, detailKey])

    function resetPage() {
        setCurrentPage(1)
        setSelectedStoryId(null)
        setUpdateError('')
    }

    function handleSearchSubmit() {
        const value = searchQuery.trim()

        setSubmittedSearch(value)
        resetPage()
    }

    function handleSelectStory(id) {
        if (updatingRef.current) return

        setDetailResult(null)
        setUpdateError('')
        setSelectedStoryId(previous => previous === id ? null : id)
    }

    async function handleToggleQr(id, enabled) {
        if (updatingRef.current) return

        updatingRef.current = true
        setUpdating(true)
        setUpdateError('')

        try {
            const token = await getAccessToken()

            await updateAdminStoryLink(token, id, enabled)

            cache.current.clear()
            setRevision(value => value + 1)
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
                onSearchChange={setSearchQuery}
                onSubmitSearch={handleSearchSubmit}
                onFilterChange={value => {
                    setActiveFilter(value)
                    resetPage()
                }}
            />

            {error && (
                <div className="flex items-center justify-between gap-3 rounded-xl bg-red-500/10 p-4 text-sm text-red-500">
                    <p role="alert">{error}</p>
                    <button
                        type="button"
                        onClick={() => {
                            cache.current.delete(requestKey)
                            setRevision(value => value + 1)
                        }}
                        className="font-bold underline"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            )}

            <div className={`grid min-w-0 items-start gap-5 ${
                selectedStoryId !== null
                    ? '@min-[1000px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
                    : 'grid-cols-1'
            }`}>
                <div className="flex min-w-0 flex-col gap-4">
                    {loading ? (
                        <div className="flex items-center justify-center gap-2 rounded-2xl bg-white py-12 text-sm dark:bg-white/5">
                            <LoaderCircle size={18} className="animate-spin" />
                            جارٍ تحميل القصص...
                        </div>
                    ) : (
                        <>
                            <StoriesTable
                                stories={stories}
                                selectedStoryId={selectedStoryId}
                                onSelectStory={handleSelectStory}
                            />

                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 text-xs dark:bg-white/5">
                                <p className="opacity-60">
                                    عرض {total ? (page - 1) * pageSize + 1 : 0}
                                    {' - '}
                                    {Math.min(page * pageSize, total)}
                                    {' '}من {total} قصة
                                </p>

                                {totalPages > 1 && (
                                    <nav aria-label="صفحات القصص" className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            disabled={page <= 1}
                                            onClick={() => {
                                                setCurrentPage(page - 1)
                                                setSelectedStoryId(null)
                                            }}
                                            className="rounded-lg border px-3 py-2 disabled:opacity-30"
                                        >
                                            السابق
                                        </button>

                                        <span>{page} / {totalPages}</span>

                                        <button
                                            type="button"
                                            disabled={page >= totalPages}
                                            onClick={() => {
                                                setCurrentPage(page + 1)
                                                setSelectedStoryId(null)
                                            }}
                                            className="rounded-lg border px-3 py-2 disabled:opacity-30"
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