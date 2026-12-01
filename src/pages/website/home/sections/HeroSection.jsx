
import { useContext } from 'react'
import { ThemeContext } from '../../../../context/ThemeContext'
import MagicStars from '../../../../components/atoms/MagicStars'
import HeroContent from '../components/HeroContent'

import heroDark from '../../../../assets/images/hero-dark.jpeg'
import heroLight from '../../../../assets/images/hero-light.jpeg'

export default function HeroSection() {
    const { theme } = useContext(ThemeContext)
    const heroImage = theme === 'dark' ? heroDark : heroLight

    return (
        <section
            className="relative isolate flex min-h-svh flex-col overflow-hidden bg-cover bg-center pt-24"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <MagicStars />

            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-8">
                <HeroContent />
            </div>
        </section>
    )
}
