import {
    Bell,
    CalendarDays,
    UserRound,
    Menu,
} from 'lucide-react'

import ThemeToggle from '../../components/atoms/ThemeToggle'

export default function DashboardHeader({
    onMenuClick,
    isSidebarOpen,
}) {
    return (
        <header className="flex h-20 w-full items-center justify-between gap-4 border-b border-primary/10 bg-white px-4 dark:border-white/10 dark:bg-[#191C30] sm:px-6">

            {/* Mobile Menu Button */}
            <button
                type="button"
                onClick={onMenuClick}
                aria-label={isSidebarOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                aria-expanded={isSidebarOpen}
                aria-controls="dashboard-sidebar"
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20 dark:bg-white/10 dark:text-secondary lg:hidden"
            >
                <Menu size={22} />
            </button>

            {/* System Information */}
            <div className="hidden h-[35px] items-center gap-4 lg:flex">

                <div className="flex items-center gap-2 text-sm">
                    <span className="size-2 shrink-0 rounded-full bg-teal" />
                    <span>جميع الأنظمة تعمل بكفاءة</span>
                </div>

                <div className="flex items-center gap-2 border-s border-primary/10 ps-4 text-xs text-primary/60 dark:border-white/10 dark:text-white/60">
                    <CalendarDays size={16} />
                    <span>آخر تحديث: --</span>
                </div>

            </div>

            {/* Account Actions */}
            <div className="ms-auto flex h-[50px] items-center gap-2 sm:gap-4">

                <ThemeToggle />

                {/* Notifications */}
                <button
                    type="button"
                    aria-label="الإشعارات"
                    className="relative flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition-colors hover:bg-primary/20 dark:bg-white/10 dark:text-secondary"
                >
                    <Bell size={18} />
                </button>

                {/* User Account */}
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