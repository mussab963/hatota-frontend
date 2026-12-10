import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import StorySamplesSection from './sections/StorySamplesSection'
import FeaturesSection from './sections/FeaturesSection'
import AudienceSection from './sections/AudienceSection'
import PricingSection from './sections/PricingSection'
import TestimonialsSection from './sections/TestimonialsSection'
import FAQSection from './sections/FAQSection'
import { useEffect } from 'react'
import { useLocation } from 'react-router'

export default function HomePage() {
    const { hash, key } = useLocation()

    // Scroll to the requested home section
    useEffect(() => {
        if (hash !== '#faq') return

        const frame = requestAnimationFrame(() => {
            document.getElementById('faq')?.scrollIntoView({
                behavior: 'instant',
                block: 'start',
            })
        })

        return () => cancelAnimationFrame(frame)
    }, [hash, key])

    return (
        <>
            <HeroSection />
            <HowItWorksSection />
            <StorySamplesSection />
            <FeaturesSection />
            <AudienceSection />
            <PricingSection />
            <TestimonialsSection />
            <FAQSection />
        </>
    )
}