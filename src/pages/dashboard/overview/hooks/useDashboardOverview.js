import { useEffect, useState } from 'react'
import { useAuth } from '../../../../hooks/useAuth'
import { getAdminOverview } from '../../../../services/adminService'

export default function useDashboardOverview(period) {
  const { getAccessToken } = useAuth()
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    async function loadOverview() {
      try {
        const token = await getAccessToken()

        const data = await getAdminOverview(token, period, {
          signal: controller.signal,
        })

        if (!controller.signal.aborted) {
          setResult({ period, attempt, data, error: '' })
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({
            period,
            attempt,
            data: null,
            error: 'تعذر تحميل بيانات لوحة التحكم.',
          })
        }
      }
    }

    loadOverview()

    return () => controller.abort()
  }, [period, attempt, getAccessToken])

  const isCurrent =
    result?.period === period && result?.attempt === attempt

  return {
    data: isCurrent ? result.data : null,
    error: isCurrent ? result.error : '',
    loading: !isCurrent,
    retry: () => setAttempt(previous => previous + 1),
  }
}