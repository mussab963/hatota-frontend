import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from '../../../hooks/useAuth'

import {
    getChildren,
    getLibrarySummary,
} from '../../../services/profileService'

import { getAllLibrary } from '../../../services/storyService'
import { mapLibraryStory } from './utils/mapLibraryStory'
import LibraryOverviewSection from './sections/LibraryOverviewSection'
import LibraryStoriesSection from './sections/LibraryStoriesSection'
import LibraryBenefitsSection from './sections/LibraryBenefitsSection'

export default function LibraryPage() {
    const { user, getAccessToken } = useAuth()
    const navigate = useNavigate()

    const [summaryState, setSummaryState] = useState({
        status: 'loading',
        data: null,
    })

    const [childrenState, setChildrenState] = useState({
        status: 'loading',
        data: [],
    })

    const [libraryState, setLibraryState] = useState({
        status: 'loading',
        data: null,
    })

    const [retryCount, setRetryCount] = useState(0)

    // Load library resources independently
    useEffect(() => {
        const controller = new AbortController()

        async function loadResource(fetchData, setState, fallback) {
            try {
                const accessToken = await getAccessToken()

                if (controller.signal.aborted) return

                const data = await fetchData(accessToken, {
                    signal: controller.signal,
                })

                if (!controller.signal.aborted) {
                    setState({
                        status: 'success',
                        data,
                    })
                }
            } catch {
                if (!controller.signal.aborted) {
                    setState({
                        status: 'error',
                        data: fallback,
                    })
                }
            }
        }

        loadResource(getLibrarySummary, setSummaryState, null)
        loadResource(getChildren, setChildrenState, [])

        loadResource(getAllLibrary, setLibraryState, [])

        return () => controller.abort()
    }, [getAccessToken, retryCount])

    function handleRetry() {
        setSummaryState({
            status: 'loading',
            data: null,
        })

        setChildrenState({
            status: 'loading',
            data: [],
        })

        setLibraryState({
            status: 'loading',
            data: null,
        })

        setRetryCount(count => count + 1)
    }

    // Adapt confirmed account information
    const summary = summaryState.data
    const children = childrenState.data

    const remaining = summary?.credits?.remaining

    const remainingStories =
        Number.isInteger(remaining) && remaining >= 0
            ? remaining
            : null

    const subscription = {
        name: summary?.plan?.name ??
            (summary?.plan === null
                ? 'لا يوجد اشتراك'
                : 'معلومات الباقة غير متاحة'),

        status: summary?.plan?.status ??
            (summary?.plan === null ? 'inactive' : 'unknown'),

        renewalDate: summary?.plan?.renewsAt
            ? new Date(summary.plan.renewsAt).toLocaleDateString('ar')
            : 'غير متاح', totalStories: summary?.credits?.granted ?? null,
        usedPercent: summary?.credits?.usedPercent ?? null,
        remainingStories,
    }

    const stats = {
        listeningHours: Number.isFinite(summary?.listeningMinutes)
            ? Number((summary.listeningMinutes / 60).toFixed(2))
            : '—',

        childrenCount: summary?.children ??
            (childrenState.status === 'success'
                ? children.length
                : '—'),

        childrenNames: children
            .map(child => child.name)
            .filter(Boolean),
    }

    const libraryUser = {
        name: user?.name || 'ولي الأمر',
    }
    const stories = (libraryState.data ?? []).map(mapLibraryStory)
    return (
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 font-body sm:px-6 lg:space-y-12 lg:px-8 lg:py-8">

            <LibraryOverviewSection
                user={libraryUser}
                subscription={subscription}
                stats={stats}
                gift={null}
                onManageSubscription={() =>
                    navigate('/subscriptions-gifts')
                }
                onUpgradePlan={() =>
                    navigate('/subscriptions-gifts#family')
                }
            />

            {(summaryState.status === 'error' ||
                childrenState.status === 'error') && (
                    <button
                        type="button"
                        onClick={handleRetry}
                        className="text-sm text-orange underline"
                    >
                        تعذر تحميل بعض بيانات الحساب. إعادة المحاولة
                    </button>
                )}
            <LibraryStoriesSection
                stories={stories}
                status={libraryState.status}
                onRetry={handleRetry}
            />
            <LibraryBenefitsSection
                remainingStories={remainingStories}
                onViewPrivacyPolicy={() => navigate('/profile#privacy-settings')}
                onBuyGift={() => navigate('/subscriptions-gifts#gifts')} />

        </div>
    )
}