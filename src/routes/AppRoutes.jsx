import { Routes, Route } from 'react-router'
import DashboardProfilePage from '../pages/dashboard/profile/DashboardProfilePage'
import DashboardLoginPage from '../pages/dashboard/login/DashboardLoginPage'
import WebsiteLayout from '../layouts/website/WebsiteLayout'
import DashboardLayout from '../layouts/dashboard/DashboardLayout'
import HomePage from '../pages/website/home/HomePage'
import DashboardHomePage from '../pages/dashboard/overview/DashboardHomePage'
import DashboardStoriesPage from '../pages/dashboard/stories/DashboardStoriesPage'
import DashboardUsersPage from '../pages/dashboard/users/DashboardUsersPage'
import DashboardSubscriptionsPage from '../pages/dashboard/subscriptions/DashboardSubscriptionsPage'
import DashboardSettingsPage from '../pages/dashboard/settings/DashboardSettingsPage'
import StoryCreationPage from '../pages/website/story-creation/StoryCreationPage'
import LibraryPage from '../pages/website/library/LibraryPage'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/dashboard/login" element={<DashboardLoginPage />} />
            <Route path="/" element={<WebsiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="create-story" element={<StoryCreationPage />} />
                <Route path='library' element={<LibraryPage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>

    <Route index element={<DashboardHomePage />} />

    <Route path="stories" element={<DashboardStoriesPage />} />

    <Route path="users" element={<DashboardUsersPage />} />

    <Route
        path="subscriptions"
        element={<DashboardSubscriptionsPage />}
    />

    <Route path="settings" element={<DashboardSettingsPage />} />
    <Route path="profile" element={<DashboardProfilePage />} />
</Route>
        </Routes>
    )
}
