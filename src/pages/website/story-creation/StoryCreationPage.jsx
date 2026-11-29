import StoryCreationHeader from './sections/StoryCreationHeader'
import ChildDetailsSection from './sections/ChildDetailsSection'
import StoryThemeSection from './sections/StoryThemeSection'
import StoryAudioSection from './sections/StoryAudioSection'
import StoryCoverSection from './sections/StoryCoverSection'

export default function StoryCreationPage() {
    return (
        <>
            <StoryCreationHeader />
            <ChildDetailsSection />
            <StoryThemeSection />
            <StoryAudioSection />
            <StoryCoverSection />
        </>
    )
}