import { Outlet } from 'react-router'
import DashboardHeader from './DashboardHeader'

export default function DashboardLayout() {
    return (
        <div
            dir="rtl"
            className="flex min-h-screen bg-primary/5 font-body text-primary dark:bg-[#191C30] dark:text-white"
        >
            <div className="flex min-w-0 flex-1 flex-col">

                <DashboardHeader />

                <main className="flex-1">
                    <Outlet />
                </main>

            </div>
        </div>
    )
}