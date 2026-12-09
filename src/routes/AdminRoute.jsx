import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../hooks/useAuth'

export default function AdminRoute() {
    const { isAuthenticated, user } = useAuth()
    const location = useLocation()

    // إذا لم يكن المستخدم مسجلاً للدخول
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/dashboard/login"
                state={{ from: location }}
                replace
            />
        )
    }

    // إذا لم يكن مدير النظام
    if (user?.role !== 'admin') {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}