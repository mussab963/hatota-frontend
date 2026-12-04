import DashboardWelcomeSection from './sections/DashboardWelcomeSection'
import DashboardStatsSection from './sections/DashboardStatsSection'
import DashboardAnalyticsSection from './sections/DashboardAnalyticsSection'
import DashboardRecentOrdersSection from './sections/DashboardRecentOrdersSection'
import DashboardPopularWorldsSection from './sections/DashboardPopularWorldsSection'
export default function DashboardHomePage() {
  return (
    <>
      <DashboardWelcomeSection />
      <DashboardStatsSection />
      <DashboardAnalyticsSection />
      <DashboardRecentOrdersSection />
      <DashboardPopularWorldsSection />
    </>
  )
}