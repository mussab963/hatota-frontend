import DashboardWelcomeSection from './sections/DashboardWelcomeSection'
import DashboardStatsSection from './sections/DashboardStatsSection'
import DashboardAnalyticsSection from './sections/DashboardAnalyticsSection'
export default function DashboardHomePage() {
  return (
    <>
      <DashboardWelcomeSection />
      <DashboardStatsSection />
      <DashboardAnalyticsSection />
    </>
  )
}