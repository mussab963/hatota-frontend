import { useState } from 'react'
import StoryCreationHeader from './sections/StoryCreationHeader'
import ChildDetailsSection from './sections/ChildDetailsSection'
import StoryThemeSection from './sections/StoryThemeSection'
import StoryAudioSection from './sections/StoryAudioSection'
import StoryCoverSection from './sections/StoryCoverSection'
import StoryReviewSection from './sections/StoryReviewSection'
import { storyWorlds, educationalValues } from './data/storyThemeOptions'
import { narrators, musicOptions, durations } from './data/storyAudioOptions'
import { plans } from './data/storyPlanOptions'
import StoryGenerationSection from './sections/StoryGenerationSection'

import {
    artStyles,
    colors,
    hairOptions,
    accessoryOptions,
} from './data/storyCoverOptions'

const initialChildDetails = {
    childName: '',
    childAge: '',
    gender: '',
    friendName: '',
    favoriteAnimal: '',
    city: '',
    interests: [],
}

const initialCoverDetails = {
    artStyle: '',
    color: colors[0].color,
    hair: hairOptions[0].value,
    accessory: accessoryOptions[0].value,
}

export default function StoryCreationPage() {
    const [childDetails, setChildDetails] = useState(initialChildDetails)

    const [selectedWorld, setSelectedWorld] = useState('forest')
    const [selectedValues, setSelectedValues] = useState([])

    const [selectedNarrator, setSelectedNarrator] = useState('')
    const [selectedMusic, setSelectedMusic] = useState('calm')
    const [selectedDuration, setSelectedDuration] = useState('')

    const [coverDetails, setCoverDetails] = useState(initialCoverDetails)

    const [selectedPlan, setSelectedPlan] = useState('single')
    const [demoOrder, setDemoOrder] = useState(null)

    const currentPlan = plans.find(
        plan => plan.value === selectedPlan
    )

    // Validation
    const age = Number(childDetails.childAge)

    const missingFields = [
        !childDetails.childName.trim() && 'اسم الطفل',
        (!Number.isInteger(age) || age < 1) && 'عمر الطفل',
        !childDetails.gender && 'نوع البطل',
        !selectedWorld && 'عالم القصة',
        !selectedNarrator && 'صوت الراوي',
        !selectedDuration && 'مدة القصة',
        !coverDetails.artStyle && 'نمط الرسم',
        !currentPlan && 'الباقة',
    ].filter(Boolean)

    const isComplete = missingFields.length === 0

    // Live summary
    const summary = {
        childName: childDetails.childName.trim(),

        ageLabel: childDetails.childAge
            ? `${childDetails.childAge} سنة`
            : '',

        themeLabel: storyWorlds.find(
            world => world.value === selectedWorld
        )?.title,

        valuesLabel: educationalValues
            .filter(item => selectedValues.includes(item.value))
            .map(item => item.label)
            .join('، '),

        narratorLabel: narrators.find(
            narrator => narrator.value === selectedNarrator
        )?.title,

        musicLabel: musicOptions.find(
            music => music.value === selectedMusic
        )?.label,

        durationLabel: durations.find(
            duration => duration.value === selectedDuration
        )?.label,

        coverSummary: {
            artStyleLabel: artStyles.find(
                style => style.value === coverDetails.artStyle
            )?.title,

            colorLabel: colors.find(
                item => item.color === coverDetails.color
            )?.label,

            color: coverDetails.color,

            hairLabel: hairOptions.find(
                item => item.value === coverDetails.hair
            )?.label,

            accessoryLabel: accessoryOptions.find(
                item => item.value === coverDetails.accessory
            )?.label,
        },

        isComplete,
    }

    function handleConfirmStory() {
        if (!isComplete) return

        setDemoOrder({
            plan: selectedPlan,
            price: currentPlan.price,
            paymentMode: 'mock',
            paymentStatus: 'confirmed',
        })
    }

    if (demoOrder) {
        return <StoryGenerationSection demoOrder={demoOrder} />
    }

    return (
        <>
            <StoryCreationHeader />

            <ChildDetailsSection
                childDetails={childDetails}
                setChildDetails={setChildDetails}
            />

            <StoryThemeSection
                selectedWorld={selectedWorld}
                setSelectedWorld={setSelectedWorld}
                selectedValues={selectedValues}
                setSelectedValues={setSelectedValues}
            />

            <StoryAudioSection
                selectedNarrator={selectedNarrator}
                setSelectedNarrator={setSelectedNarrator}
                selectedMusic={selectedMusic}
                setSelectedMusic={setSelectedMusic}
                selectedDuration={selectedDuration}
                setSelectedDuration={setSelectedDuration}
            />

            <StoryCoverSection
                coverDetails={coverDetails}
                setCoverDetails={setCoverDetails}
            />

            <StoryReviewSection
                summary={summary}
                selectedPlan={selectedPlan}
                setSelectedPlan={setSelectedPlan}
                missingFields={missingFields}
                onConfirm={handleConfirmStory}
            />
        </>
    )
}
