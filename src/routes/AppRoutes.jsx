import { Routes, Route } from 'react-router'

import WebsiteLayout from '../layouts/WebsiteLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import HomePage from '../pages/website/HomePage'
import DashboardHomePage from '../pages/dashboard/DashboardHomePage'

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<WebsiteLayout />}>
                <Route index element={<HomePage />} />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<DashboardHomePage />} />
            </Route>
        </Routes>
    )
}