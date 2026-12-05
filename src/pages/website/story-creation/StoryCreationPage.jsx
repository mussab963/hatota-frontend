import { useEffect, useState } from 'react'

import { useAuth } from '../../../hooks/useAuth'

import StoryCreationHeader from './sections/StoryCreationHeader'
import ChildDetailsSection from './sections/ChildDetailsSection'
import StoryThemeSection from './sections/StoryThemeSection'
import StoryAudioSection from './sections/StoryAudioSection'
import StoryCoverSection from './sections/StoryCoverSection'
import StoryReviewSection from './sections/StoryReviewSection'

import StoryTemplateFields from './components/StoryTemplateFields'

import {
    getCategories,
    getTemplates,
    getNarrators,
    getMusic,
    getArtStyles,
} from '../../../services/catalogService'

import {
    previewStoryRequest,
    createStoryRequest,
} from '../../../services/storyRequestService'

import StoryGenerationSection from './sections/StoryGenerationSection'
import { mapStoryCategories } from './data/storyThemeOptions'

import {
    mapNarrators,
    mapMusicOptions,
    durations,
} from './data/storyAudioOptions'

import {
    mapArtStyles,
    colors,
    hairOptions,
    accessoryOptions,
} from './data/storyCoverOptions'

import { plans } from './data/storyPlanOptions'

const initialChildDetails = {
    childId: null,
    childName: '',
    childAge: '',
    gender: '',
    friendName: '',
    favoriteAnimal: '',
    city: '',
    interests: [],
    interestName: '',
    petName: '',
    dedication: '',
}

const initialCoverDetails = {
    artStyle: '',
    color: colors[0].color,
    hair: hairOptions[0].value,
    accessory: accessoryOptions[0].value,
}

const fieldLabels = {
    city: 'المدينة',
    friend_name: 'اسم الصديق',
    pet_type: 'نوع الحيوان',
    pet_name: 'اسم الحيوان الأليف',
    interest: 'اهتمامات الطفل',
    dedication: 'رسالة الإهداء',
}

export default function StoryCreationPage() {
    const { getAccessToken } = useAuth()

    const [childDetails, setChildDetails] = useState(initialChildDetails)

    const [selectedWorld, setSelectedWorld] = useState(null)
    const [selectedValues, setSelectedValues] = useState([])
    const [selectedTemplateId, setSelectedTemplateId] = useState('')

    const [themeCatalog, setThemeCatalog] = useState({
        status: 'loading',
        data: [],
        templates: [],
    })

    const [themeRetry, setThemeRetry] = useState(0)
    const [createdRequest, setCreatedRequest] = useState(null)

    const [submission, setSubmission] = useState({
        status: 'idle',
        error: '',
    })

    const [selectedNarrator, setSelectedNarrator] = useState('')
    const [selectedMusic, setSelectedMusic] = useState('none')
    const [selectedDuration, setSelectedDuration] = useState('')

    const [audioCatalog, setAudioCatalog] = useState({
        status: 'loading',
        narrators: [],
        music: [],
    })

    const [audioRetry, setAudioRetry] = useState(0)

    const [coverDetails, setCoverDetails] = useState(initialCoverDetails)

    const [coverCatalog, setCoverCatalog] = useState({
        status: 'loading',
        data: [],
    })
    const [coverRetry, setCoverRetry] = useState(0)
    const [selectedPlan, setSelectedPlan] = useState('single')
    const [preview, setPreview] = useState({
        status: 'idle',
        error: '',
        key: '',
    })
    // Load story categories and templates
    useEffect(() => {
        const controller = new AbortController()

        Promise.all([
            getCategories({ signal: controller.signal }),
            getTemplates({}, { signal: controller.signal }),
        ])
            .then(([categories, templates]) => {
                if (!controller.signal.aborted) {
                    setThemeCatalog({
                        status: 'success',
                        data: categories,
                        templates,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setThemeCatalog({
                        status: 'error',
                        data: [],
                        templates: [],
                    })
                }
            })

        return () => controller.abort()
    }, [themeRetry])
    // Load narrators and background music
    useEffect(() => {

        const controller = new AbortController()

        Promise.all([
            getNarrators({ signal: controller.signal }),
            getMusic({ signal: controller.signal }),
        ])
            .then(([narrators, music]) => {
                if (!controller.signal.aborted) {
                    setAudioCatalog({
                        status: 'success',
                        narrators,
                        music,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setAudioCatalog({
                        status: 'error',
                        narrators: [],
                        music: [],
                    })
                }
            })

        return () => controller.abort()
    }, [audioRetry])

    // Load available art styles
    useEffect(() => {
        const controller = new AbortController()

        getArtStyles({ signal: controller.signal })
            .then(data => {
                if (!controller.signal.aborted) {
                    setCoverCatalog({
                        status: 'success',
                        data,
                    })
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setCoverCatalog({
                        status: 'error',
                        data: [],
                    })
                }
            })

        return () => controller.abort()
    }, [coverRetry])

    function handleRetryThemes() {
        setThemeCatalog({
            status: 'loading',
            data: [],
            templates: [],
        })

        setThemeRetry(count => count + 1)
    }

    function handleRetryAudio() {
        setAudioCatalog({
            status: 'loading',
            narrators: [],
            music: [],
        })

        setAudioRetry(count => count + 1)
    }

    function handleRetryCover() {
        setCoverCatalog({
            status: 'loading',
            data: [],
        })

        setCoverRetry(count => count + 1)
    }

    // Adapt backend data to existing UI components
    const { storyWorlds, educationalValues } = mapStoryCategories(
        themeCatalog.data
    )

    const narrators = mapNarrators(audioCatalog.narrators)
    const musicOptions = mapMusicOptions(audioCatalog.music)
    const artStyles = mapArtStyles(coverCatalog.data)

    const currentPlan = plans.find(
        plan => plan.value === selectedPlan
    )

    const age = Number(childDetails.childAge)

    // Filter templates by story world, language and child age
    const availableTemplates = themeCatalog.templates.filter(
        template =>
            template.category?.id === selectedWorld &&
            template.locale === 'ar' &&
            age >= template.ageMin &&
            age <= template.ageMax
    )

    const selectedTemplate = availableTemplates.find(
        template => String(template.id) === selectedTemplateId
    )

    function handleWorldChange(world) {
        setSelectedWorld(world)
        setSelectedTemplateId('')
    }

    // Map personalization fields to template requirements
    const templateFields = {
        city: childDetails.city,
        friend_name: childDetails.friendName,
        pet_type: childDetails.favoriteAnimal,
        pet_name: childDetails.petName,
        interest: childDetails.interestName,
        dedication: childDetails.dedication,
    }

    const missingTemplateFields = (
        selectedTemplate?.requiredFields ?? []
    )
        .filter(field => !templateFields[field]?.trim())
        .map(field => fieldLabels[field] ?? field)

    // Validate required story details
    const missingFields = [
        !childDetails.childId && 'اختيار الطفل',

        (!Number.isInteger(age) || age < 1) && 'عمر الطفل',

        !childDetails.gender && 'نوع بطل القصة',

        !storyWorlds.some(
            world => world.value === selectedWorld
        ) && 'عالم القصة',

        !selectedTemplate && 'قالب القصة',

        ...missingTemplateFields,

        (
            audioCatalog.status !== 'success' ||
            !narrators.some(
                narrator => narrator.value === selectedNarrator
            )
        ) && 'صوت الراوي',

        !musicOptions.some(
            music => music.value === selectedMusic
        ) && 'الموسيقى',

        !durations.some(
            duration => duration.value === selectedDuration
        ) && 'مدة القصة',

        (
            coverCatalog.status !== 'success' ||
            !artStyles.some(
                style => style.value === coverDetails.artStyle
            )
        ) && 'نمط الرسم',

        !currentPlan && 'الباقة',
    ].filter(Boolean)

    const isComplete = missingFields.length === 0

    // Build the live story summary
    const summary = {
        childName: childDetails.childName.trim(),

        ageLabel: childDetails.childAge
            ? `${childDetails.childAge} سنة`
            : '',

        themeLabel: storyWorlds.find(
            world => world.value === selectedWorld
        )?.title,

        templateLabel: selectedTemplate?.title,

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

    // Build the request using supported backend fields
    function buildStoryPayload() {
        const payload = {
            childId: Number(childDetails.childId),
            templateId: selectedTemplate.id,
            narratorId: Number(selectedNarrator),

            ...(selectedMusic !== 'none' && {
                musicId: Number(selectedMusic),
            }),

            durationMinutes: Number(selectedDuration),
            valueIds: selectedValues.map(Number),
            artStyleId: Number(coverDetails.artStyle),
            coverColor: coverDetails.color,

            submit: false,
        }

        const personalization = {
            friendName: childDetails.friendName,
            petName: childDetails.petName,
            petType: childDetails.favoriteAnimal,
            city: childDetails.city,
            interest: childDetails.interestName,
            dedication: childDetails.dedication,
        }

        Object.entries(personalization).forEach(([key, value]) => {
            if (value?.trim()) {
                payload[key] = value.trim()
            }
        })

        return payload
    }

    const payload = isComplete ? buildStoryPayload() : null
    const payloadKey = payload ? JSON.stringify(payload) : ''

    // Invalidate previous preview results when request data changes
    const previewStatus = preview.status === 'loading'
        ? 'loading'
        : preview.key === payloadKey
            ? preview.status
            : 'idle'

    const previewError = previewStatus === 'error'
        ? preview.error
        : ''

    // Preview story data without submitting it to production
    async function handleConfirmStory() {
        if (!payload || preview.status === 'loading') return

        setPreview({
            status: 'loading',
            error: '',
            key: payloadKey,
        })

        try {
            const accessToken = await getAccessToken()

            await previewStoryRequest(accessToken, payload)

            setPreview({
                status: 'success',
                error: '',
                key: payloadKey,
            })
        } catch (error) {
            const message = error.response?.data?.message

            setPreview({
                status: 'error',
                error: Array.isArray(message)
                    ? message.join('، ')
                    : typeof message === 'string'
                        ? message
                        : 'تعذر معاينة القصة. يرجى المحاولة مجدداً.',
                key: payloadKey,
            })
        }
    }

    // Submit the validated story request to production
    async function handleSubmitStory() {
        if (
            !payload ||
            previewStatus !== 'success' ||
            submission.status === 'loading' ||
            submission.status === 'unknown' ||
            createdRequest
        ) return

        setSubmission({
            status: 'loading',
            error: '',
        })

        try {
            const accessToken = await getAccessToken()

            const data = await createStoryRequest(accessToken, {
                ...payload,
                submit: true,
            })

            setCreatedRequest(data ?? {})

            setSubmission({
                status: 'success',
                error: '',
            })
        } catch (error) {
            const status = error.response?.status
            const message = error.response?.data?.message

            const rejected = [400, 401, 402, 403, 422].includes(status)

            setSubmission({
                status: rejected ? 'error' : 'unknown',

                error: rejected
                    ? Array.isArray(message)
                        ? message.join('، ')
                        : message || 'تعذر إرسال الطلب.'
                    : 'تعذر التأكد من نتيجة الإرسال. تحقق من طلباتك قبل إعادة المحاولة.',
            })
        }
    }

    if (createdRequest) {
        return (
            <StoryGenerationSection
                request={createdRequest}
            />
        )
    }
    return (
        <>
            <StoryCreationHeader />

            <ChildDetailsSection
                childDetails={childDetails}
                setChildDetails={setChildDetails}
            />

            <StoryThemeSection
                storyWorlds={storyWorlds}
                educationalValues={educationalValues}
                status={themeCatalog.status}
                onRetry={handleRetryThemes}
                selectedWorld={selectedWorld}
                setSelectedWorld={handleWorldChange}
                selectedValues={selectedValues}
                setSelectedValues={setSelectedValues}
            >
                <StoryTemplateFields
                    templates={availableTemplates}
                    selectedTemplate={selectedTemplate}
                    onSelect={setSelectedTemplateId}
                    childDetails={childDetails}
                    setChildDetails={setChildDetails}
                    selectedWorld={selectedWorld}
                />
            </StoryThemeSection>

            <StoryAudioSection
                narrators={narrators}
                musicOptions={musicOptions}
                status={audioCatalog.status}
                onRetry={handleRetryAudio}
                selectedNarrator={selectedNarrator}
                setSelectedNarrator={setSelectedNarrator}
                selectedMusic={selectedMusic}
                setSelectedMusic={setSelectedMusic}
                selectedDuration={selectedDuration}
                setSelectedDuration={setSelectedDuration}
            />

            <StoryCoverSection
                artStyles={artStyles}
                status={coverCatalog.status}
                onRetry={handleRetryCover}
                coverDetails={coverDetails}
                setCoverDetails={setCoverDetails}
            />

            <StoryReviewSection
                summary={summary}
                selectedPlan={selectedPlan}
                setSelectedPlan={setSelectedPlan}
                missingFields={missingFields}
                onConfirm={handleConfirmStory}
                previewStatus={previewStatus}
                previewError={previewError}
                onSubmit={handleSubmitStory}
                submission={submission}
            />
        </>
    )
}