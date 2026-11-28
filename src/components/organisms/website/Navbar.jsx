import { useState } from 'react'
import { Link } from 'react-router'
import { Menu, X } from 'lucide-react'

import NavLinks from '../../molecules/NavLinks'
import NavbarActions from '../../molecules/NavbarActions'
import logo from '../../../assets/images/logo.svg'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const closeMenu = () => setIsOpen(false)

    return (
        <header className="relative z-20 px-4 pt-4">
            <nav
                aria-label="التنقل الرئيسي"
                className="mx-auto max-w-7xl rounded-2xl border border-white/50 bg-white/40 px-4 py-3 backdrop-blur-md"
            >
                <div className="flex items-center justify-between gap-4">

                    <Link to="/" onClick={closeMenu} className="shrink-0">
                        <img
                            src={logo}
                            alt="حتوتة"
                            className="h-13 w-auto object-contain md:h-13"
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
                        className="cursor-pointer text-primary lg:hidden"
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>

                </div>

                {isOpen && (
                    <div className="mt-4 space-y-4 border-t border-primary/10 pt-4 lg:hidden">
                        <NavLinks onNavigate={closeMenu} />
                        <NavbarActions onNavigate={closeMenu} />
                    </div>
                )}
            </nav>
        </header>
    )
}