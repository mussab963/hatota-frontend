import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'

import WebsiteLayout from '../layouts/website/WebsiteLayout'
import HomePage from '../pages/website/home/HomePage'
import ScrollReveal from '../components/ScrollReveal'

import ProtectedRoute from './ProtectedRoute'
import GuestRoute from './GuestRoute'
import AdminRoute from './AdminRoute'

// Layouts
const AuthLayout = lazy(() =>
    import('../layouts/AuthLayout')
)

const DashboardLayout = lazy(() =>
    import('../layouts/dashboard/DashboardLayout')
)

// Website pages
const NotFoundPage = lazy(() =>
    import('../pages/website/not-found/NotFoundPage')
)

const StoryCreationPage = lazy(() =>
    import('../pages/website/story-creation/StoryCreationPage')
)

const SubscriptionsGiftsPage = lazy(() =>
    import('../pages/website/subscriptions-gifts/SubscriptionsGiftsPage')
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

// Dashboard pages
const DashboardHomePage = lazy(() =>
    import('../pages/dashboard/overview/DashboardHomePage')
)

const DashboardStoriesPage = lazy(() =>
    import('../pages/dashboard/stories/DashboardStoriesPage')
)

const DashboardUsersPage = lazy(() =>
    import('../pages/dashboard/users/DashboardUsersPage')
)

const DashboardSubscriptionsPage = lazy(() =>
    import('../pages/dashboard/subscriptions/DashboardSubscriptionsPage')
)

const DashboardSettingsPage = lazy(() =>
    import('../pages/dashboard/settings/DashboardSettingsPage')
)

const DashboardLoginPage = lazy(() =>
    import('../pages/dashboard/login/DashboardLoginPage')
)

const DashboardProfilePage = lazy(() =>
    import('../pages/dashboard/profile/DashboardProfilePage')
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
                جارٍ تحميل الصفحة...
            </p>
        </div>
    )
}

// Website scroll animations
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
        <Suspense fallback={<PageLoading />}>
            <Routes>

                {/* Website routes */}
                <Route path="/" element={<WebsiteLayout />}>

                    <Route
                        index
                        element={
                            <RouteContent>
                                <HomePage />
                            </RouteContent>
                        }
                    />

                    {/* Protected website routes */}
                    <Route element={<ProtectedRoute />}>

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
                            path="subscriptions-gifts"
                            element={
                                <RouteContent>
                                    <SubscriptionsGiftsPage />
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

                    <Route
                        path="*"
                        element={
                            <RouteContent>
                                <NotFoundPage />
                            </RouteContent>
                        }
                    />

                </Route>

                {/* Website authentication */}
                <Route element={<GuestRoute />}>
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
                </Route>

                {/* Dashboard authentication */}
                <Route
                    path="/dashboard/login"
                    element={<DashboardLoginPage />}
                />

                {/* Dashboard routes */}
      {/* Dashboard routes - Admin Protected */}
                {/* Dashboard authentication */}
                <Route
                    path="/dashboard/login"
                    element={<DashboardLoginPage />}
                />

                {/* Dashboard routes - Admin Protected */}
                <Route element={<AdminRoute />}>
                    <Route
                        path="/dashboard"
                        element={<DashboardLayout />}
                    >
                        <Route index element={<DashboardHomePage />} />

                        <Route
                            path="stories"
                            element={<DashboardStoriesPage />}
                        />

                        <Route
                            path="users"
                            element={<DashboardUsersPage />}
                        />

                        <Route
                            path="subscriptions"
                            element={<DashboardSubscriptionsPage />}
                        />

                        <Route
                            path="settings"
                            element={<DashboardSettingsPage />}
                        />

                        <Route
                            path="profile"
                            element={<DashboardProfilePage />}
                        />
                    </Route>
                </Route>

            </Routes>
        </Suspense>
    )
}