import { Outlet, useLocation } from 'react-router'
import Navbar from '../components/organisms/website/Navbar'

export default function WebsiteLayout() {
    const { pathname } = useLocation()
    const isHome = pathname === '/'

    return (
        <div className="flex min-h-svh flex-col bg-slate-50 dark:bg-[#191C30]">
            <Navbar />

            <main className={`flex-1 ${isHome ? '' : 'pt-28'}`}>
                <Outlet />
            </main>

            {/* Footer */}
        </div>
    )
}