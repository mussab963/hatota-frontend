import { useState, useEffect } from 'react'
import { Outlet } from 'react-router'
import DashboardHeader from './DashboardHeader'
import DashboardSidebar from './DashboardSidebar'

export default function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const toggleSidebar = () => {
        setIsSidebarOpen(prev => !prev)
    }

    const closeSidebar = () => {
        setIsSidebarOpen(false)
    }

    useEffect(() => {
        if (!isSidebarOpen) return

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setIsSidebarOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [isSidebarOpen])

    return (
        <div
            dir="rtl"
            className="flex min-h-screen bg-primary/5 font-body text-primary dark:bg-[#191C30] dark:text-white"
        >
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <div
                    aria-hidden="true"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-black/50 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <DashboardSidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            {/* Main Layout */}
            <div className="flex min-w-0 flex-1 flex-col">

                <DashboardHeader
                    onMenuClick={toggleSidebar}
                    isSidebarOpen={isSidebarOpen}
                />

                <main className="min-w-0 flex-1">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}