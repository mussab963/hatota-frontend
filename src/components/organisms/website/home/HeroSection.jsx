import { useContext } from 'react'
import { ThemeContext } from '../../../../context/ThemeContext'
import Navbar from '../Navbar'
import HeroContent from '../../../molecules/HeroContent'

import heroDark from '../../../../assets/images/hero-dark.jpeg'
import heroLight from '../../../../assets/images/hero-light.jpeg'

export default function HeroSection() {
    const { theme } = useContext(ThemeContext)
    const heroImage = theme === 'dark' ? heroDark : heroLight

    return (
        <section
            className="flex min-h-svh flex-col bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
        >
            <Navbar />

            <div className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-8">
                <HeroContent />
            </div>
        </section>
    )
}