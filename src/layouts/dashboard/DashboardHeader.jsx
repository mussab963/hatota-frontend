import {
    Bell,
    CalendarDays,
    UserRound,
    Menu,
    PanelRightClose,
    PanelRightOpen,
} from 'lucide-react'

import ThemeToggle from '../../components/atoms/ThemeToggle'

const iconButtonClass = `
    flex size-9 shrink-0 cursor-pointer items-center
    justify-center rounded-full bg-primary/10 text-primary
    transition-colors duration-200 hover:bg-primary/20
    dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20
    focus-visible:outline-2 focus-visible:outline-gold
`

export default function DashboardHeader({
    onMenuClick,
    onCollapseClick,
    isSidebarOpen,
    isSidebarCollapsed,
}) {
    const CollapseIcon = isSidebarCollapsed
        ? PanelRightOpen
        : PanelRightClose

    return (
        <header className="flex h-20 w-full items-center justify-between gap-4 border-b border-primary/10 bg-white px-4 dark:border-white/10 dark:bg-[#191C30] sm:px-6">

            {/* Navigation Controls */}
            <div className="flex items-center gap-4">

                {/* Mobile Toggle */}
                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label={isSidebarOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                    aria-expanded={isSidebarOpen}
                    aria-controls="dashboard-sidebar"
                    className={`${iconButtonClass} lg:hidden`}
                >
                    <Menu size={22} />
                </button>

                {/* Desktop Toggle */}
                <button
                    type="button"
                    onClick={onCollapseClick}
                    aria-label={isSidebarCollapsed ? 'توسيع القائمة' : 'طي القائمة'}
                    aria-expanded={!isSidebarCollapsed}
                    aria-controls="dashboard-sidebar"
                    title={isSidebarCollapsed ? 'توسيع القائمة' : 'طي القائمة'}
                    className={`${iconButtonClass} hidden lg:flex`}
                >
                    <CollapseIcon size={20} />
                </button>

                {/* System Information */}
                <div className="hidden items-center gap-4 xl:flex">

                    <div className="flex items-center gap-2 text-sm">
                        <span className="size-2 shrink-0 rounded-full bg-teal" />
                        <span>جميع الأنظمة تعمل بكفاءة</span>
                    </div>

                    <div className="flex items-center gap-2 border-s border-primary/10 ps-4 text-xs text-primary/60 dark:border-white/10 dark:text-white/60">
                        <CalendarDays size={16} />
                        <span>آخر تحديث: --</span>
                    </div>

                </div>

            </div>

            {/* Account Actions */}
            <div className="ms-auto flex items-center gap-2 sm:gap-4">

                <ThemeToggle />

                <button
                    type="button"
                    aria-label="الإشعارات"
                    className={iconButtonClass}
                >
                    <Bell size={18} />
                </button>

                <div className="flex items-center gap-2">

                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        <UserRound size={18} />
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm">
                            د. كرم العتيبي
                        </p>

                        <p className="text-xs text-primary/60 dark:text-white/60">
                            مدير النظام
                        </p>
                    </div>

                </div>

            </div>

        </header>
    )
}