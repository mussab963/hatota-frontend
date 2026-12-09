import { NavLink, Link } from 'react-router'
import logo from '../../assets/images/logo.svg'
import { useAuth } from '../../hooks/useAuth'

import {
    LayoutDashboard,
    BookOpen,
    UsersRound,
    CreditCard,
    Settings,
    UserRound,
    CircleCheck,
    PanelRightOpen,
    PanelRightClose,
    X,
} from 'lucide-react'

const navigationItems = [
    { label: 'نظرة عامة', icon: LayoutDashboard, to: '/dashboard', end: true },
    { label: 'القصص والمحتوى', icon: BookOpen, to: '/dashboard/stories' },
    { label: 'المستخدمون والمدارس', icon: UsersRound, to: '/dashboard/users' },
    { label: 'الاشتراكات والنظام', icon: CreditCard, to: '/dashboard/subscriptions' },
    { label: 'الإعدادات والخصوصية', icon: Settings, to: '/dashboard/settings' },
]

const navigationClass = `
    group relative flex w-full items-center gap-3 overflow-hidden
    rounded-xl px-4 py-3 text-sm transition-all duration-200
    motion-safe:active:scale-[0.97] focus-visible:outline-2
    focus-visible:outline-secondary motion-reduce:transition-none
`

const controlButtonClass = `
    size-10 shrink-0 cursor-pointer items-center justify-center
    rounded-xl bg-white/10 transition-colors hover:bg-white/20
    focus-visible:outline-2 focus-visible:outline-secondary
`

export default function DashboardSidebar({
    isOpen,
    isCollapsed,
    onClose,
    onCollapse,
}) {
    const { user } = useAuth()

    const CollapseIcon = isCollapsed
        ? PanelRightOpen
        : PanelRightClose

    const collapseLabel = isCollapsed
        ? 'توسيع القائمة'
        : 'طي القائمة'

    const labelClass = isCollapsed ? 'lg:hidden' : ''

    const alignmentClass = isCollapsed
        ? 'lg:justify-center lg:px-0'
        : ''

    // بيانات المدير من AuthProvider
    const displayName =
        user?.name?.trim() || user?.email || 'مدير النظام'

    const roleLabel =
        user?.role === 'admin'
            ? 'مدير النظام'
            : user?.role || 'مستخدم'

    return (
        <aside
            id="dashboard-sidebar"
            className={`
                fixed inset-y-0 right-0 z-50 flex h-dvh w-72
                max-w-[85vw] shrink-0 flex-col gap-6
                overflow-y-auto overflow-x-hidden rounded-b-2xl
                bg-primary p-4 text-white dark:bg-[#151F40]
                transition-[width,translate,visibility] duration-300
                ease-in-out motion-reduce:transition-none
                lg:sticky lg:top-0 lg:self-start lg:visible lg:translate-x-0
                ${isCollapsed ? 'lg:w-20' : 'lg:w-72'}
                ${isOpen ? 'visible translate-x-0' : 'invisible translate-x-full'}
            `}
        >

            {/* Logo and Controls */}
            <div
                className={`flex shrink-0 items-center justify-between gap-3 ${
                    isCollapsed ? 'lg:flex-col' : ''
                }`}
            >
                <Link
                    to="/dashboard"
                    onClick={onClose}
                    aria-label="حدوتة - النظرة العامة"
                    className="flex min-w-0 items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-secondary"
                >
                    <img
                        src={logo}
                        alt="حدوتة"
                        className={`h-12 w-28 object-contain ${
                            isCollapsed ? 'lg:h-10 lg:w-10' : ''
                        }`}
                    />
                </Link>

                <button
                    type="button"
                    onClick={onClose}
                    aria-label="إغلاق القائمة"
                    className={`${controlButtonClass} flex lg:hidden`}
                >
                    <X size={20} />
                </button>

                <button
                    type="button"
                    onClick={onCollapse}
                    aria-label={collapseLabel}
                    aria-expanded={!isCollapsed}
                    aria-controls="dashboard-sidebar"
                    title={collapseLabel}
                    className={`${controlButtonClass} hidden lg:flex`}
                >
                    <CollapseIcon size={20} />
                </button>
            </div>

            {/* System Status */}
            <div
                title="نسخة النظام v2.4 — متصل"
                className={`flex items-center justify-between gap-2 rounded-full bg-white px-3 py-2 text-xs text-primary ${alignmentClass}`}
            >
                <div className="flex items-center gap-2">
                    <CircleCheck
                        size={18}
                        className="shrink-0 text-orange"
                    />

                    <span className={`whitespace-nowrap ${labelClass}`}>
                        نسخة النظام v2.4
                    </span>
                </div>

                <span className={`rounded-full bg-secondary px-2 py-1 ${labelClass}`}>
                    متصل
                </span>
            </div>

            {/* Navigation */}
            <nav aria-label="القائمة الرئيسية للوحة التحكم">
                <ul className="flex flex-col gap-2">
                    {navigationItems.map(({ label, icon: Icon, to, end }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end={end}
                                onClick={onClose}
                                title={label}
                                aria-label={label}
                                className={({ isActive }) => `
                                    ${navigationClass} ${alignmentClass}
                                    ${isActive
                                        ? 'bg-black/30 text-secondary'
                                        : 'text-white/80 hover:bg-white/10 hover:text-white'}
                                `}
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-y-3 start-0 w-1 rounded-full bg-secondary"
                                            />
                                        )}

                                        <Icon
                                            size={20}
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform motion-safe:group-hover:scale-110 motion-reduce:transition-none"
                                        />

                                        <span className={`whitespace-nowrap ${labelClass}`}>
                                            {label}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Admin Profile */}
            <div
                title={`${displayName} — ${roleLabel}`}
                className={`mt-auto flex items-center gap-3 rounded-xl bg-white p-3 text-primary dark:bg-white/10 dark:text-white ${
                    isCollapsed ? 'lg:justify-center lg:p-1' : ''
                }`}
            >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange">
                    <UserRound size={20} />
                </div>

                <div className={`min-w-0 ${labelClass}`}>
                    <p className="truncate text-sm">
                        {displayName}
                    </p>

                    <p className="text-xs opacity-60">
                        {roleLabel}
                    </p>
                </div>
            </div>

        </aside>
    )
}