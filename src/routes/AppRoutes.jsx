import { Routes, Route } from 'react-router'
import StoryDetailsPage from '../pages/website/story-details/StoryDetailsPage'

import WebsiteLayout from '../layouts/website/WebsiteLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import SchoolsPage from '../pages/website/schools/SchoolsPage'
import HomePage from '../pages/website/home/HomePage'
import StoryCreationPage from '../pages/website/story-creation/StoryCreationPage'
import LibraryPage from '../pages/website/library/LibraryPage'
import ProfilePage from '../pages/website/profile/ProfilePage'
import DashboardHomePage from '../pages/dashboard/DashboardHomePage'

export default function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<WebsiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="create-story" element={<StoryCreationPage />} />
                <Route path="library" element={<LibraryPage />} />
                <Route path="library/:storyId" element={<StoryDetailsPage />} />                <Route path="profile" element={<ProfilePage />} />
                <Route path="schools" element={<SchoolsPage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHomePage />} />
            </Route>

        </Routes>
    )
}
