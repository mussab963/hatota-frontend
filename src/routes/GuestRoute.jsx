import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'

export default function GuestRoute() {
    const { isAuthenticated } = useAuth()
    const location = useLocation()

    if (!isAuthenticated) {
        return <Outlet />
    }

    const from = location.state?.from
    const pathname = from?.pathname

    const allowedPath =
        [
            '/profile',
            '/library',
            '/create-story',
            '/schools',
            '/subscriptions-gifts',
        ].includes(pathname) ||
        (
            typeof pathname === 'string' &&
            /^\/library\/[^/\\]+$/.test(pathname)
        )

    return (
        <Navigate
            to={
                allowedPath
                    ? {
                        pathname,
                        search: from.search || '',
                        hash: from.hash || '',
                    }
                    : '/'
            }
            replace
        />
    )
}
