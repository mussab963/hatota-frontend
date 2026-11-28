import { useState, useEffect } from 'react'
import { ThemeContext } from './ThemeContext'

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() =>
        localStorage.getItem('hatota-theme') === 'light'
            ? 'light'
            : 'dark'
    )

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
        localStorage.setItem('hatota-theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark')
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}