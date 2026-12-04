import { NavLink } from 'react-router'

import {
    LayoutDashboard,
    BookOpen,
    UsersRound,
    CreditCard,
    Settings,
    UserRound,
    CircleCheck,
    X,
} from 'lucide-react'

const navigationItems = [
    {
        label: 'نظرة عامة',
        icon: LayoutDashboard,
        to: '/dashboard',
        end: true,
    },
    {
        label: 'القصص والمحتوى',
        icon: BookOpen,
        to: '/dashboard/stories',
    },
    {
        label: 'المستخدمون والمدارس',
        icon: UsersRound,
        to: '/dashboard/users',
    },
    {
        label: 'الاشتراكات والنظام',
        icon: CreditCard,
        to: '/dashboard/subscriptions',
    },
    {
        label: 'الإعدادات والخصوصية',
        icon: Settings,
        to: '/dashboard/settings',
    },
]

const navigationClass = `
    group relative flex w-full items-center gap-3
    overflow-hidden rounded-xl px-4 py-3 text-sm
    transition-all duration-200 ease-out
    active:scale-[0.97]
    focus-visible:outline-2
    focus-visible:outline-secondary
    motion-reduce:transition-none
    motion-reduce:transform-none
`

export default function DashboardSidebar({
    isOpen,
    isCollapsed,
    onClose,
}) {
    const labelClass = isCollapsed ? 'lg:hidden' : ''

    const alignmentClass = isCollapsed
        ? 'lg:justify-center lg:px-0'
        : ''

    return (
        <aside
            id="dashboard-sidebar"
            className={`
                fixed inset-y-0 right-0 z-50
                flex h-dvh w-72 max-w-[85vw] shrink-0
                flex-col gap-6 overflow-y-auto overflow-x-hidden
                rounded-b-2xl bg-primary p-4 text-white
                transition-[width,translate,visibility]
                duration-300 ease-in-out
                motion-reduce:transition-none
                dark:bg-[#151F40]

                lg:sticky lg:top-0
                lg:visible lg:translate-x-0

                ${isCollapsed ? 'lg:w-20' : 'lg:w-72'}

                ${isOpen
                    ? 'visible translate-x-0'
                    : 'invisible translate-x-full'}
            `}
        >
            {/* Mobile Close Button */}

            <div className="flex justify-end lg:hidden">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="إغلاق القائمة"
                    className="flex size-9 cursor-pointer
                        items-center justify-center rounded-lg
                        transition-colors hover:bg-white/10"
                >
                    <X size={20} />
                </button>
            </div>

            {/* System Version */}

            <div
                title="نسخة النظام v2.4 — متصل"
                className={`
                    flex items-center justify-between gap-2
                    rounded-full bg-white px-3 py-2
                    text-xs text-primary

                    ${isCollapsed
                        ? 'lg:justify-center lg:px-0'
                        : ''}
                `}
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

                <span
                    className={`rounded-full bg-secondary
                        px-2 py-1 ${labelClass}`}
                >
                    متصل
                </span>
            </div>

            {/* Navigation */}

            <nav aria-label="القائمة الرئيسية للوحة التحكم">

                <ul className="flex flex-col gap-2">

                    {navigationItems.map(({
                        label,
                        icon: Icon,
                        to,
                        end,
                    }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                end={end}
                                onClick={onClose}
                                title={label}
                                aria-label={label}
                                className={({ isActive }) =>
                                    `${navigationClass}
                                    ${alignmentClass}

                                    ${isActive
                                        ? 'bg-black/30 text-secondary'
                                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-y-3
                                                    inset-s-0 w-1 rounded-full
                                                    bg-secondary"
                                            />
                                        )}

                                        <Icon
                                            size={20}
                                            aria-hidden="true"
                                            className="shrink-0 transition-transform
                                                duration-200 group-hover:scale-110
                                                motion-reduce:transform-none"
                                        />

                                        <span
                                            className={`whitespace-nowrap
                                                ${labelClass}`}
                                        >
                                            {label}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        </li>
                    ))}

                </ul>

            </nav>

            {/* Account */}

            <div
                title="د. كرم العتيبي — مدير النظام"
                className={`
                    mt-auto flex items-center gap-3 rounded-xl
                    bg-white p-3 text-primary
                    dark:bg-white/10 dark:text-white

                    ${isCollapsed
                        ? 'lg:justify-center lg:p-1'
                        : ''}
                `}
            >
                <div
                    className="flex size-10 shrink-0 items-center
                        justify-center rounded-full
                        bg-orange/20 text-orange"
                >
                    <UserRound size={20} />
                </div>

                <div className={`min-w-0 ${labelClass}`}>

                    <p className="truncate text-sm">
                        د. كرم العتيبي
                    </p>

                    <p className="text-xs opacity-60">
                        مدير النظام
                    </p>

                </div>
            </div>

        </aside>
    )
}