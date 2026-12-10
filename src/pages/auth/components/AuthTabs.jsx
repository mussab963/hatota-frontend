import { Link, useLocation } from 'react-router'

const authTabs = [
    {
        id: 'login',
        label: 'تسجيل الدخول',
        path: '/login',
    },
    {
        id: 'register',
        label: 'إنشاء حساب جديد',
        path: '/register',
    },
]

export default function AuthTabs({ mode }) {
    const location = useLocation()

    return (
        <nav
            aria-label="خيارات المصادقة"
            className="grid grid-cols-2 gap-1 rounded-full bg-[#EEEFF7] p-1 dark:bg-white/10"
        >
            {authTabs.map((tab) => {
                const isActive = mode === tab.id

                return (
                    <Link
                        key={tab.id}
                        to={tab.path}
                        state={location.state}
                        aria-current={isActive ? 'page' : undefined}
                        className={`rounded-full px-3 py-2 text-center text-xs transition-all duration-300 sm:text-sm ${isActive
                            ? 'bg-primary text-white shadow-sm dark:bg-secondary dark:text-primary'
                            : 'text-primary/70 hover:text-primary dark:text-white/70 dark:hover:text-white'
                            }`}
                    >
                        {tab.label}
                    </Link>
                )
            })}
        </nav>
    )
}