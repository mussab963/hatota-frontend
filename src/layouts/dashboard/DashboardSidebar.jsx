import { NavLink } from 'react-router'

import {
    LayoutDashboard,
    QrCode,
    UsersRound,
    GraduationCap,
    Gift,
    ChartNoAxesCombined,
    ShieldCheck,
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
    },
    {
        label: 'القصص ورموز QR',
        icon: QrCode,
    },
    {
        label: 'المستخدمون والاشتراكات',
        icon: UsersRound,
    },
    {
        label: 'المدارس والفعاليات',
        icon: GraduationCap,
    },
    {
        label: 'الباقات والهدايا',
        icon: Gift,
    },
    {
        label: 'أداء القصص والإحصائيات',
        icon: ChartNoAxesCombined,
    },
    {
        label: 'الخصوصية والأمان',
        icon: ShieldCheck,
    },
    {
        label: 'الإعدادات',
        icon: Settings,
    },
]

const navigationClass =
    'flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition-colors duration-200'

export default function DashboardSidebar({ isOpen, onClose }) {
    return (
        <aside
            id="dashboard-sidebar"
            className={`
                fixed inset-y-0 right-0 z-50
                flex h-dvh w-72 max-w-[85vw] shrink-0
                flex-col gap-6 overflow-y-auto
                rounded-b-2xl bg-primary p-4 text-white
                transition-transform duration-300
                motion-reduce:transition-none
                dark:bg-[#151F40]
                lg:sticky lg:top-0 lg:visible lg:translate-x-0
                ${
                    isOpen
                        ? 'visible translate-x-0'
                        : 'invisible translate-x-full'
                }
            `}
        >
            {/* Brand */}
            <div className="flex items-center justify-between gap-2 px-3 py-2">

                

                {/* Mobile Close Button */}
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="إغلاق القائمة"
                    className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10 lg:hidden"
                >
                    <X size={20} />
                </button>

            </div>

            {/* System Version */}
            <div className="flex items-center justify-between gap-2 rounded-full bg-white px-3 py-2 text-xs text-primary">

                <div className="flex items-center gap-2">
                    <CircleCheck
                        size={16}
                        className="shrink-0 text-orange"
                    />
                    <span>نسخة النظام v2.4</span>
                </div>

                <span className="rounded-full bg-secondary px-2 py-1">
                    متصل
                </span>

            </div>

            {/* Navigation */}
            <nav aria-label="القائمة الرئيسية للوحة التحكم">
                <ul className="flex flex-col gap-2">

                    {navigationItems.map(({ label, icon: Icon, to }) => (
                        <li key={label}>
                            {to ? (
                                <NavLink
                                    to={to}
                                    end
                                    onClick={onClose}
                                    className={({ isActive }) =>
                                        `${navigationClass} ${
                                            isActive
                                                ? 'bg-black/30 text-white'
                                                : 'text-white/80 hover:bg-white/10'
                                        }`
                                    }
                                >
                                    <Icon size={18} className="shrink-0" />
                                    <span>{label}</span>
                                </NavLink>
                            ) : (
                                <button
                                    type="button"
                                    disabled
                                    className={`${navigationClass} text-white/70`}
                                >
                                    <Icon size={18} className="shrink-0" />
                                    <span>{label}</span>
                                </button>
                            )}
                        </li>
                    ))}

                </ul>
            </nav>

            {/* Account */}
            <div className="mt-auto flex items-center gap-3 rounded-xl bg-white p-3 text-primary dark:bg-white/10 dark:text-white">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange">
                    <UserRound size={20} />
                </div>

                <div className="min-w-0">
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