import FormSection from '../../../../components/molecules/FormSection'
import StoryWorldCard from '../components/StoryWorldCard'
import EducationalValueCard from '../components/EducationalValueCard'
import { storyWorlds, educationalValues } from '../data/storyThemeOptions'

export default function StoryThemeSection({
    selectedWorld,
    setSelectedWorld,
    selectedValues,
    setSelectedValues,
}) {

    const handleWorldChange = (event) => {
        setSelectedWorld(event.target.value)
    }

    const handleValueChange = (event) => {
        const { value, checked } = event.target

        setSelectedValues(prev =>
            checked
                ? [...prev, value]
                : prev.filter(item => item !== value)
        )
    }

    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">

            <FormSection
                number={2}
                total={5}
                title="نوع القصة وعالمها والقيم التربوية"
                description="مغامرة، فضاء، حيوانات، أو مدرسة؛ والقيم المراد تعزيزها مثل الشجاعة والصدق"
            >
                <div className="space-y-6">

                    {/* Story worlds */}
                    <fieldset className="min-w-0">

                        <legend className="mb-3 font-body text-sm text-primary dark:text-white">
                            اختر عالم وموضوع المغامرة
                        </legend>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                            {storyWorlds.map(world => (
                                <StoryWorldCard
                                    key={world.value}
                                    {...world}
                                    checked={selectedWorld === world.value}
                                    onChange={handleWorldChange}
                                />
                            ))}

                        </div>

                    </fieldset>

                    {/* Educational values */}
                    <fieldset className="min-w-0">

                        <legend className="mb-3 font-body text-sm text-primary dark:text-white">
                            القيم التربوية والسلوكية المراد تعزيزها في القصة
                        </legend>

                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                            {educationalValues.map(item => (
                                <EducationalValueCard
                                    key={item.value}
                                    {...item}
                                    checked={selectedValues.includes(item.value)}
                                    onChange={handleValueChange}
                                />
                            ))}

                        </div>

                    </fieldset>

                </div>
            </FormSection>

        </div>
    )
}