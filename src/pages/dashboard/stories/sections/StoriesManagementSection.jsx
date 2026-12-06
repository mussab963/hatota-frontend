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

import {
    STORIES_PER_PAGE,
    demoStories,
} from '../data/storiesData'

function getDemoPage(search, filter, page) {
    const query = search.trim().toLowerCase()

    const filtered = demoStories.filter(story =>
        (filter === 'all' || story.type === filter) &&
        `${story.title} ${story.childName} ${story.id}`
            .toLowerCase().includes(query)
    )

    const total = filtered.length
    const totalPages = Math.max(1, Math.ceil(total / STORIES_PER_PAGE))

    return {
        data: filtered.slice(
            (page - 1) * STORIES_PER_PAGE,
            page * STORIES_PER_PAGE
        ),
        meta: {
            page,
            limit: STORIES_PER_PAGE,
            total,
            totalPages,
        },
    }
}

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
        searchQuery, activeFilter, currentPage, revision,
    ])

    const loading = result?.key !== requestKey
    const isDemo = !loading && result?.isDemo
    const stories = loading ? [] : result?.data ?? []
    const meta = loading ? null : result?.meta

    const detailKey = JSON.stringify([selectedStoryId, revision])

    const detailLoading =
        selectedStoryId !== null &&
        !isDemo &&
        detailResult?.key !== detailKey

    const selectedStory = isDemo
        ? demoStories.find(story => story.id === selectedStoryId)
        : !detailLoading ? detailResult?.data : null

    const detailError = detailLoading ? '' : detailResult?.error

    // تحميل القصص من الباك إند أو استخدام البيانات التجريبية
    useEffect(() => {
        const controller = new AbortController()

        async function loadStories() {
            try {
                const token = await getAccessToken()

                const response = await getAdminStories(token, {
                    page: currentPage,
                    limit: STORIES_PER_PAGE,
                    search: searchQuery.trim() || undefined,
                    type: activeFilter === 'all' ? undefined : activeFilter,
                }, { signal: controller.signal })

                if (controller.signal.aborted) return

                const data = Array.isArray(response.data)
                    ? response.data
                    : []

                const total = Number(response.meta?.total ?? data.length)

                if (!data.length && !total) {
                    const demo = getDemoPage(
                        searchQuery, activeFilter, currentPage
                    )

                    setResult({
                        key: requestKey,
                        ...demo,
                        isDemo: true,
                        message: 'لا توجد بيانات كافية، يتم عرض بيانات تجريبية.',
                    })
                } else {
                    setResult({
                        key: requestKey,
                        data,
                        meta: response.meta,
                        isDemo: false,
                    })
                }
            } catch {
                if (controller.signal.aborted) return

                setResult({
                    key: requestKey,
                    ...getDemoPage(searchQuery, activeFilter, currentPage),
                    isDemo: true,
                    message: 'تعذر الاتصال بالباك إند، يتم عرض بيانات تجريبية.',
                })
            }
        }

        const timer = setTimeout(loadStories, 300)

        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [
        getAccessToken,
        requestKey,
        currentPage,
        searchQuery,
        activeFilter,
    ])

    // تحميل تفاصيل القصة الحقيقية
    useEffect(() => {
        if (selectedStoryId === null || isDemo) return

        const controller = new AbortController()

        async function loadDetails() {
            try {
                const token = await getAccessToken()
                const data = await getAdminStory(
                    token, selectedStoryId,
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

        loadDetails()
        return () => controller.abort()
    }, [getAccessToken, selectedStoryId, detailKey, isDemo])

    function resetPage() {
        setCurrentPage(1)
        setSelectedStoryId(null)
        setUpdateError('')
    }

    function handleSelectStory(id) {
        if (updatingRef.current) return

        setDetailResult(null)
        setUpdateError('')
        setSelectedStoryId(previous => previous === id ? null : id)
    }

    async function handleToggleQr(id, enabled) {
        if (updatingRef.current || isDemo) return

        updatingRef.current = true
        setUpdating(true)
        setUpdateError('')

        try {
            const token = await getAccessToken()
            await updateAdminStoryLink(token, id, enabled)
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
                onSearchChange={value => {
                    setSearchQuery(value)
                    resetPage()
                }}
                onFilterChange={value => {
                    setActiveFilter(value)
                    resetPage()
                }}
            />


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
                        isDemo={isDemo}
                        onToggleQr={handleToggleQr}
                    />
                )}
            </div>
        </section>
    )
}