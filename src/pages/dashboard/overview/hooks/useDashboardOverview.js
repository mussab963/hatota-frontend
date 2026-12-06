import { useEffect, useState } from 'react'

import { useAuth } from '../../../../hooks/useAuth'
import { getAdminOverview } from '../../../../services/adminService'

import {
    getDemoOverview,
    hasOverviewData,
} from '../data/analyticsData'

export default function useDashboardOverview(period) {
    const { getAccessToken } = useAuth()

    const [result, setResult] = useState(null)
    const [attempt, setAttempt] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        async function loadOverview() {
            try {
                const token = await getAccessToken()

                const response = await getAdminOverview(
                    token,
                    period,
                    {
                        signal: controller.signal,
                    }
                )

                if (controller.signal.aborted) return

                const hasRealData = hasOverviewData(response)

                const demoData = getDemoOverview(period)

                const data = hasRealData
                    ? {
                        ...demoData,
                        ...response,

                        series: response.series?.length
                            ? response.series
                            : demoData.series,

                        topThemes: response.topThemes?.length
                            ? response.topThemes
                            : demoData.topThemes,
                    }
                    : demoData

                const isDemo =
                    !hasRealData ||
                    !response.series?.length

                setResult({
                    period,
                    attempt,
                    data,
                    isDemo,
                    error: '',
                })

            } catch {
                if (!controller.signal.aborted) {
                    setResult({
                        period,
                        attempt,
                        data: getDemoOverview(period),
                        isDemo: true,
                        error: 'تعذر الاتصال بالباك إند، يتم عرض بيانات تجريبية.',
                    })
                }
            }
        }

        loadOverview()

        return () => controller.abort()

    }, [period, attempt, getAccessToken])

    const isCurrent =
        result?.period === period &&
        result?.attempt === attempt

    return {
        data: isCurrent ? result.data : null,
        error: isCurrent ? result.error : '',
        isDemo: isCurrent ? result.isDemo : false,
        loading: !isCurrent,
        retry: () => setAttempt(previous => previous + 1),
    }
}