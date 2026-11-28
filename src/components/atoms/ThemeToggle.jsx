import { useContext } from 'react'
import { Sun, Moon } from 'lucide-react'
import { ThemeContext } from '../../context/ThemeContext'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const isDark = theme === 'dark'

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل الوضع الليلي'}
            className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/10 text-primary transition-colors duration-300 hover:bg-primary/20 dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20"
        >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    )
}