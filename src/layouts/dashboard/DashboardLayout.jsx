import { useState, useEffect } from 'react'
import { Outlet } from 'react-router'

import DashboardHeader from './DashboardHeader'
import DashboardSidebar from './DashboardSidebar'
import DashboardFooter from './DashboardFooter'

export default function DashboardLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)

    const toggleSidebar = () => {
        setIsSidebarOpen(prev => !prev)
    }

    const closeSidebar = () => {
        setIsSidebarOpen(false)
    }

    const toggleSidebarCollapse = () => {
        setIsSidebarCollapsed(prev => !prev)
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

            <DashboardSidebar
                isOpen={isSidebarOpen}
                isCollapsed={isSidebarCollapsed}
                onClose={closeSidebar}
            />

            <div className="flex min-w-0 flex-1 flex-col">

                <DashboardHeader
                    onMenuClick={toggleSidebar}
                    onCollapseClick={toggleSidebarCollapse}
                    isSidebarOpen={isSidebarOpen}
                    isSidebarCollapsed={isSidebarCollapsed}
                />

                <main className="flex min-w-0 flex-1 flex-col gap-8 p-4 sm:p-6 xl:p-10">
                    <Outlet />
                </main>
               <DashboardFooter /> 
            </div>
        </div>
    )
}