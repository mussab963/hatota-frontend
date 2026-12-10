import { useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'

import NavLinks from './NavLinks'
import NavbarActions from './NavbarActions'
import logo from '../../assets/images/logo.svg'
import logoDark from '../../assets/images/logo-dark.svg'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    return (
        <header className="fixed inset-x-0 top-0 z-50 mx-auto w-full max-w-7xl px-6 pt-4">        <nav
            aria-label="التنقل الرئيسي"
            className="w-full rounded-2xl border border-primary/20 bg-white/60 px-4 py-3 backdrop-blur-md transition-colors duration-300 dark:border-primary/60 dark:bg-primary/20"            >
            <div className="flex items-center justify-between gap-4">

                <Link to="/" onClick={closeMenu} className="shrink-0">
                    {/* Light mode logo */}
                    <img
                        src={logoDark}
                        alt="حتوتة"
                        className="h-13 w-auto object-contain md:h-16 dark:hidden"
                    />

                    {/* Dark mode logo */}
                    <img
                        src={logo}
                        alt="حتوتة"
                        className="hidden h-13 w-auto object-contain md:h-16 dark:block"
                    />
                </Link>

                <div className="hidden lg:block">
                    <NavLinks />
                </div>

                <div className="hidden lg:block">
                    <NavbarActions />
                </div>

                <button
                    type="button"
                    aria-label={isOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(prev => !prev)}
                    className="cursor-pointer text-primary dark:text-secondary lg:hidden"
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Animated mobile menu */}
            <div
                inert={!isOpen}
                className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                    }`}
            >
                <div className="min-h-0 overflow-hidden">
                    <div className="mt-4 space-y-4 border-t border-primary/10 pt-4 dark:border-white/10">
                        <NavLinks onNavigate={closeMenu} />
                        <NavbarActions onNavigate={closeMenu} />
                    </div>
                </div>
            </div>
        </nav>
        </header>
    )
}