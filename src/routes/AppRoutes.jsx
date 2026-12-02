
import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

import WebsiteLayout from '../layouts/website/WebsiteLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import AuthLayout from '../layouts/AuthLayout'

import HomePage from '../pages/website/home/HomePage'
import DashboardHomePage from '../pages/dashboard/DashboardHomePage'

import ScrollReveal from '../components/ScrollReveal'

// Lazy-loaded pages
const StoryCreationPage = lazy(() =>
    import('../pages/website/story-creation/StoryCreationPage')
)

const LibraryPage = lazy(() =>
    import('../pages/website/library/LibraryPage')
)

const StoryDetailsPage = lazy(() =>
    import('../pages/website/story-details/StoryDetailsPage')
)

const ProfilePage = lazy(() =>
    import('../pages/website/profile/ProfilePage')
)

const SchoolsPage = lazy(() =>
    import('../pages/website/schools/SchoolsPage')
)

const AuthPage = lazy(() =>
    import('../pages/auth/AuthPage')
)

// Loading state
function PageLoading() {
    return (
        <div
            role="status"
            className="flex min-h-64 flex-col items-center justify-center gap-4 font-body"
        >
            <div
                aria-hidden="true"
                className="size-10 animate-spin rounded-full border-4 border-primary/15 border-t-primary motion-reduce:animate-none dark:border-white/15 dark:border-t-secondary"
            />

            <p className="text-sm text-primary dark:text-secondary">
                جاري تحميل الصفحة...
            </p>
        </div>
    )
}

// Wait for page content before initializing scroll animations
function RouteContent({ children }) {
    return (
        <Suspense fallback={<PageLoading />}>
            {children}
            <ScrollReveal />
        </Suspense>
    )
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<WebsiteLayout />}>
                <Route
                    index
                    element={
                        <RouteContent>
                            <HomePage />
                        </RouteContent>
                    }
                />

                <Route
                    path="create-story"
                    element={
                        <RouteContent>
                            <StoryCreationPage />
                        </RouteContent>
                    }
                />

                <Route
                    path="library"
                    element={
                        <RouteContent>
                            <LibraryPage />
                        </RouteContent>
                    }
                />

                <Route
                    path="library/:storyId"
                    element={
                        <RouteContent>
                            <StoryDetailsPage />
                        </RouteContent>
                    }
                />

                <Route
                    path="profile"
                    element={
                        <RouteContent>
                            <ProfilePage />
                        </RouteContent>
                    }
                />

                <Route
                    path="schools"
                    element={
                        <RouteContent>
                            <SchoolsPage />
                        </RouteContent>
                    }
                />
            </Route>

            <Route element={<AuthLayout />}>
                <Route
                    path="/login"
                    element={
                        <RouteContent>
                            <AuthPage mode="login" />
                        </RouteContent>
                    }
                />

                <Route
                    path="/register"
                    element={
                        <RouteContent>
                            <AuthPage mode="register" />
                        </RouteContent>
                    }
                />
            </Route>

            <Route path="/dashboard" element={<DashboardLayout />}>
                <Route
                    index
                    element={
                        <RouteContent>
                            <DashboardHomePage />
                        </RouteContent>
                    }
                />
            </Route>
        </Routes>
    )
}
