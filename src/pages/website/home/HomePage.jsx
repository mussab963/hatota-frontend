import HeroSection from './sections/HeroSection'
import HowItWorksSection from './sections/HowItWorksSection'
import StorySamplesSection from './sections/StorySamplesSection'
import FeaturesSection from './sections/FeaturesSection'
import AudienceSection from './sections/AudienceSection'
import PricingSection from './sections/PricingSection'
import TestimonialsSection from './sections/TestimonialsSection'
import FAQSection from './sections/FAQSection'

export default function HomePage() {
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