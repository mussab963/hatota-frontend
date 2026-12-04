import { Routes, Route } from 'react-router'
import WebsiteLayout from '../layouts/website/WebsiteLayout'
import DashboardLayout from '../layouts/dashboard/DashboardLayout'
import HomePage from '../pages/website/home/HomePage'
import DashboardHomePage from '../pages/dashboard/overview/DashboardHomePage'
import StoryCreationPage from '../pages/website/story-creation/StoryCreationPage'
import LibraryPage from '../pages/website/library/LibraryPage'
export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<WebsiteLayout />}>
                <Route index element={<HomePage />} />
                <Route path="create-story" element={<StoryCreationPage />} />
                <Route path='library' element={<LibraryPage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHomePage />} />
            </Route>
        </Routes>
    )
}
