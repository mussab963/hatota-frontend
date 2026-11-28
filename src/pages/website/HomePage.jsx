import HeroSection from '../../components/organisms/website/home/HeroSection'
import HowItWorksSection from '../../components/organisms/website/home/HowItWorksSection'
import StorySamplesSection from '../../components/organisms/website/home/StorySamplesSection'
import FeaturesSection from './../../components/organisms/website/home/FeaturesSection';
import AudienceSection from './../../components/organisms/website/home/AudienceSection';
import PricingSection from './../../components/organisms/website/home/PricingSection';
import TestimonialsSection from './../../components/organisms/website/home/TestimonialsSection';
import FAQSection from './../../components/organisms/website/home/FAQSection';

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