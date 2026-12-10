import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { useAuth } from '../../../hooks/useAuth'
import { getLibrarySummary } from '../../../services/profileService'
import { getPlans } from '../../../services/catalogService'

import SubscriptionsHeroSection from './sections/SubscriptionsHeroSection'
import FamilyPlansSection from './sections/FamilyPlansSection'
import GiftSection from './sections/GiftSection'
import SchoolPlansSection from './sections/SchoolPlansSection'
import SubscriptionActionsSection from './sections/SubscriptionActionsSection'

export default function SubscriptionsGiftsPage() {
    const { user, getAccessToken, isAuthenticated } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [activeTab, setActiveTab] = useState('family')

    const [summary, setSummary] = useState(null)
    const [status, setStatus] = useState('loading')
    const [retryCount, setRetryCount] = useState(0)
    const [selectedPlanId, setSelectedPlanId] = useState(
        () => new URLSearchParams(location.search).get('plan')
    )
    const [plansState, setPlansState] = useState({
        status: 'loading',
        data: [],
    })

    const [plansRetry, setPlansRetry] = useState(0)

    // Scroll to the requested subscription section
    useEffect(() => {
        const tab = location.hash.slice(1)

        if (!['family', 'gifts', 'schools'].includes(tab)) return

        const frame = requestAnimationFrame(() => {
            setActiveTab(tab)

            document.getElementById(tab)?.scrollIntoView({
                behavior: 'instant',
                block: 'start',
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [location.hash, location.key])

    // Fetch current subscription for authenticated users only
    useEffect(() => {
        if (!isAuthenticated) return

        const controller = new AbortController()

        async function loadSummary() {
            try {
                const accessToken = await getAccessToken()

                if (controller.signal.aborted) return

                const data = await getLibrarySummary(accessToken, {
                    signal: controller.signal,
                })

                if (controller.signal.aborted) return

                setSummary(data)
                setStatus('success')
            } catch {
                if (!controller.signal.aborted) {
                    setStatus('error')
                }
            }
        }

        loadSummary()

        return () => controller.abort()
    }, [getAccessToken, retryCount, isAuthenticated])

    // Load available plans for all subscription categories
    useEffect(() => {
        const controller = new AbortController()

        getPlans({ signal: controller.signal })
            .then(data => {
                if (!controller.signal.aborted) {
                    setPlansState({
                        status: 'success',
                        data,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setPlansState({
                        status: 'error',
                        data: [],
                    })
                }
            })

        return () => controller.abort()
    }, [plansRetry])

    function handleRetry() {
        setStatus('loading')
        setRetryCount(count => count + 1)
    }

    function handleRetryPlans() {
        setPlansState({
            status: 'loading',
            data: [],
        })

        setPlansRetry(count => count + 1)
    }

    // Navigate smoothly to the selected section
    function handleTabChange(tab) {
        const section = document.getElementById(tab)

        if (!section) return

        setActiveTab(tab)

        const reducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches

        section.scrollIntoView({
            behavior: reducedMotion ? 'instant' : 'smooth',
            block: 'start',
        })
    }
    // Resolve the selected plan from the available backend plans
    const selectedPlan = plansState.data.find(
        plan =>
            String(plan.id) === String(selectedPlanId) &&
            plan.isActive
    ) ?? null

    // Scroll to the selected plan after authentication
    useEffect(() => {
        const requestedPlanId = new URLSearchParams(
            location.search
        ).get('plan')

        if (
            !isAuthenticated ||
            !selectedPlan ||
            requestedPlanId !== String(selectedPlan.id)
        ) return

        const frame = requestAnimationFrame(() => {
            document.getElementById('checkout')?.scrollIntoView({
                behavior: 'instant',
                block: 'start',
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [isAuthenticated, selectedPlan, location.search])

    // Require authentication before proceeding to checkout
    function handleSelectPlan(plan) {
        if (!isAuthenticated) {
            navigate('/login', {
                state: {
                    from: {
                        pathname: '/subscriptions-gifts',
                        search: `?plan=${encodeURIComponent(plan.id)}`,
                    },
                },
            })

            return
        }

        setSelectedPlanId(plan.id)

        document.getElementById('checkout')?.scrollIntoView({
            behavior: window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches ? 'instant' : 'smooth',
            block: 'start',
        })
    }
    return (
        <div className="mx-auto w-full max-w-6xl space-y-10 px-4 py-6 font-body sm:px-6 lg:space-y-12 lg:py-8">

            {/* Hero section */}
            <SubscriptionsHeroSection
                user={isAuthenticated ? user : null}
                summary={isAuthenticated ? summary : null}
                status={isAuthenticated ? status : 'idle'}
                isAuthenticated={isAuthenticated}
                activeTab={activeTab}
                onTabChange={handleTabChange}
                onRetry={handleRetry}
            />

            {/* Family subscription plans */}
            <div id="family" className="scroll-mt-28">
                <FamilyPlansSection
                    plans={plansState.data}
                    status={plansState.status}
                    onRetry={handleRetryPlans}
                    onSelectPlan={handleSelectPlan}
                />
            </div>

            {/* Gift customization and live preview */}
            <div id="gifts" className="scroll-mt-28">
                <GiftSection
                    plans={plansState.data}
                    status={plansState.status}
                    onRetry={handleRetryPlans}
                />
            </div>

            {/* School subscription plans */}
            <div id="schools" className="scroll-mt-28">
                <SchoolPlansSection
                    plans={plansState.data}
                    status={plansState.status}
                    onRetry={handleRetryPlans}
                    onSelectPlan={handleSelectPlan}
                />
            </div>
            {isAuthenticated && (
                <SubscriptionActionsSection
                    plan={selectedPlan}
                />
            )}
        </div>
    )
}