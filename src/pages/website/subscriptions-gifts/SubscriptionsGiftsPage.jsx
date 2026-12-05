import { useEffect, useState } from 'react'

import { useAuth } from '../../../hooks/useAuth'
import { getLibrarySummary } from '../../../services/profileService'
import { getPlans } from '../../../services/catalogService'

import SubscriptionsHeroSection from './sections/SubscriptionsHeroSection'
import FamilyPlansSection from './sections/FamilyPlansSection'
import GiftSection from './sections/GiftSection'
import SchoolPlansSection from './sections/SchoolPlansSection'
import SubscriptionActionsSection from './sections/SubscriptionActionsSection'

export default function SubscriptionsGiftsPage() {
    const { user, getAccessToken } = useAuth()

    const [activeTab, setActiveTab] = useState('family')

    const [summary, setSummary] = useState(null)
    const [status, setStatus] = useState('loading')
    const [retryCount, setRetryCount] = useState(0)
    const [selectedPlanId, setSelectedPlanId] = useState(null)

    const [plansState, setPlansState] = useState({
        status: 'loading',
        data: [],
    })

    const [plansRetry, setPlansRetry] = useState(0)

    // Fetch current subscription and available credits
    useEffect(() => {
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
    }, [getAccessToken, retryCount])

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
        plan => plan.id === selectedPlanId && plan.isActive
    ) ?? null

    // Select a plan and navigate to the checkout summary
    function handleSelectPlan(plan) {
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
                user={user}
                summary={summary}
                status={status}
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
            <SubscriptionActionsSection
                plan={selectedPlan}
            />
        </div>
    )
}