import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import {
    Bell,
    CalendarDays,
    UserRound,
    Menu,
    ChevronDown,
    LogOut,
} from 'lucide-react'

import ThemeToggle from '../../components/atoms/ThemeToggle'
import { useAuth } from '../../hooks/useAuth'

const iconButtonClass = `
    flex size-9 shrink-0 cursor-pointer items-center justify-center
    rounded-full bg-primary/10 text-primary transition-colors
    hover:bg-primary/20 dark:bg-white/10 dark:text-secondary
    dark:hover:bg-white/20 focus-visible:outline-2
    focus-visible:outline-gold
`

const dropdownItemClass = `
    flex w-full items-center gap-3 rounded-lg px-3 py-3
    text-sm transition-colors hover:bg-primary/5
    dark:hover:bg-white/10
`

export default function DashboardHeader({ onMenuClick, isSidebarOpen }) {
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    const { user, signOut } = useAuth()
    const navigate = useNavigate()

    const closeProfile = () => setIsProfileOpen(false)

    // بيانات المستخدم من API
    const displayName =
        user?.name?.trim() || user?.email || 'مدير النظام'

    const roleLabel =
        user?.role === 'admin'
            ? 'مدير النظام'
            : user?.role || 'مستخدم'

    // تسجيل الخروج
    const handleLogout = async () => {
        closeProfile()

        try {
            await signOut()
        } catch (error) {
            console.error('Logout failed:', error)
        } finally {
            navigate('/dashboard/login', { replace: true })
        }
    }

    return (
        <header className="flex h-20 w-full items-center justify-between gap-4 border-b border-primary/10 bg-white px-4 dark:border-white/10 dark:bg-[#191C30] sm:px-6">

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

            <div className="ms-auto flex items-center gap-2 sm:gap-4">

                <ThemeToggle />

                <button
                    type="button"
                    aria-label="الإشعارات"
                    className={iconButtonClass}
                >
                    <Bell size={18} />
                </button>

                <div
                    className="relative"
                    onKeyDown={event => {
                        if (event.key === 'Escape') closeProfile()
                    }}
                >
                    <button
                        type="button"
                        onClick={() => setIsProfileOpen(prev => !prev)}
                        aria-label="قائمة الحساب"
                        aria-expanded={isProfileOpen}
                        aria-controls="profile-dropdown"
                        className="flex cursor-pointer items-center gap-2 rounded-xl focus-visible:outline-2 focus-visible:outline-gold"
                    >
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                            <UserRound size={18} />
                        </span>

                        <span className="hidden text-start sm:block">
                            <span className="block max-w-40 truncate text-sm">
                                {displayName}
                            </span>

                            <span className="block text-xs opacity-60">
                                {roleLabel}
                            </span>
                        </span>

                        <ChevronDown
                            size={14}
                            className={`transition-transform ${
                                isProfileOpen ? 'rotate-180' : ''
                            }`}
                        />
                    </button>

                    {isProfileOpen && (
                        <>
                            <div
                                aria-hidden="true"
                                onClick={closeProfile}
                                className="fixed inset-0 z-30"
                            />

                            <div
                                id="profile-dropdown"
                                className="absolute end-0 top-full z-40 mt-3 w-56 rounded-2xl border border-primary/10 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#24283F]"
                            >
                                <div className="border-b border-primary/10 px-3 py-3 dark:border-white/10">

                                    <p className="truncate text-sm font-bold">
                                        {displayName}
                                    </p>

                                    <p className="mt-1 text-xs opacity-60">
                                        {roleLabel}
                                    </p>

                                    <p
                                        className="mt-1 truncate text-xs opacity-50"
                                        dir="ltr"
                                    >
                                        {user?.email}
                                    </p>

                                </div>

                                <Link
                                    to="/dashboard/profile"
                                    onClick={closeProfile}
                                    className={dropdownItemClass}
                                >
                                    <UserRound size={18} />
                                    الملف الشخصي
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className={`${dropdownItemClass} text-red-500`}
                                >
                                    <LogOut size={18} />
                                    تسجيل الخروج
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}