import { useContext } from 'react'
import { Bell, UserRound, LogIn } from 'lucide-react'
import { Link } from 'react-router'

import Button from '../../components/atoms/Button'
import ThemeToggle from '../../components/atoms/ThemeToggle'
import { ThemeContext } from '../../context/ThemeContext'
import { useAuth } from '../../hooks/useAuth'

const iconClass =
    'flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 hover:bg-primary/20 dark:bg-white/10 dark:text-white/80 dark:hover:text-secondary'

export default function NavbarActions({ onNavigate }) {
    const { theme } = useContext(ThemeContext)
    const { isAuthenticated } = useAuth()

    return (
        <div className="flex flex-wrap items-center gap-2">

            <ThemeToggle />

            {isAuthenticated ? (
                <>
                    <button
                        type="button"
                        className={iconClass}
                        aria-label="الإشعارات"
                        title="الإشعارات"
                        disabled
                    >
                        <Bell size={18} />
                    </button>

                    <Link
                        to="/profile"
                        className={iconClass}
                        aria-label="الملف الشخصي"
                        title="الملف الشخصي"
                        onClick={onNavigate}
                    >
                        <UserRound size={18} />
                    </Link>
                </>
            ) : (
                <Link
                    to="/login"
                    className={iconClass}
                    aria-label="تسجيل الدخول"
                    title="تسجيل الدخول"
                    onClick={onNavigate}
                >
                    <LogIn size={18} />
                </Link>
            )}

            <Button
                to="/create-story"
                variant={theme === 'dark' ? 'secondary' : 'primary'}
                className="whitespace-nowrap"
                onClick={onNavigate}
            >
                اصنع قصة الآن
            </Button>

        </div>
    )
}