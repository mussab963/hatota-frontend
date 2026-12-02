
import { Routes, Route } from 'react-router'

import WebsiteLayout from '../layouts/website/WebsiteLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import AuthLayout from '../layouts/AuthLayout'

import HomePage from '../pages/website/home/HomePage'
import StoryCreationPage from '../pages/website/story-creation/StoryCreationPage'
import LibraryPage from '../pages/website/library/LibraryPage'
import StoryDetailsPage from '../pages/website/story-details/StoryDetailsPage'
import ProfilePage from '../pages/website/profile/ProfilePage'
import SchoolsPage from '../pages/website/schools/SchoolsPage'

import AuthPage from '../pages/auth/AuthPage'

import DashboardHomePage from '../pages/dashboard/DashboardHomePage'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<WebsiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="create-story" element={<StoryCreationPage />} />
                <Route path="library" element={<LibraryPage />} />
                <Route path="library/:storyId" element={<StoryDetailsPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="schools" element={<SchoolsPage />} />
            </Route>

            <Route element={<AuthLayout />}>
                <Route path="/login" element={<AuthPage mode="login" />} />
                <Route path="/register" element={<AuthPage mode="register" />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHomePage />} />
            </Route>
        </Routes>
    )
}
