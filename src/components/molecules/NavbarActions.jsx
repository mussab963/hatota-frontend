import { Bell, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import Button from '../atoms/Button'
import ThemeToggle from './../atoms/ThemeToggle';

const iconClass =
    'flex size-9 shrink-0 items-center justify-center rounded-full bg-white/80 text-primary/70 transition-colors hover:bg-white hover:text-primary'

export default function NavbarActions({ onNavigate }) {
    return (
        <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
                type="button"
                className={iconClass}
                aria-label="الإشعارات"
                disabled
            >
                <Bell size={18} />
            </button>

            <Link
                to="/profile"
                className={iconClass}
                aria-label="الملف الشخصي"
                onClick={onNavigate}
            >
                <UserRound size={18} />
            </Link>

            <Button
                to="/create-story"
                className="whitespace-nowrap"
                onClick={onNavigate}
            >
                اصنع قصة الآن
            </Button>
        </div>
    )
}