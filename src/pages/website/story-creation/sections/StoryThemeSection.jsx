import FormSection from '../../../../components/molecules/FormSection'
import Button from '../../../../components/atoms/Button'

import StoryWorldCard from '../components/StoryWorldCard'
import EducationalValueCard from '../components/EducationalValueCard'

export default function StoryThemeSection({
    storyWorlds = [],
    educationalValues = [],
    status,
    onRetry,
    selectedWorld,
    setSelectedWorld,
    selectedValues,
    setSelectedValues,
    children,
}) {

    function handleWorldChange(event) {
        setSelectedWorld(Number(event.target.value))
    }

    function handleValueChange(event) {
        const { value, checked } = event.target
        const id = Number(value)

        setSelectedValues(previous =>
            checked
                ? [...previous, id]
                : previous.filter(item => item !== id)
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

                {status === 'loading' && (
                    <p
                        role="status"
                        className="py-6 text-center font-body text-sm text-primary dark:text-white"
                    >
                        جاري تحميل عوالم القصص والقيم التربوية...
                    </p>
                )}

                {status === 'error' && (
                    <div
                        role="alert"
                        className="space-y-4 py-6 text-center font-body text-sm text-primary dark:text-white"
                    >

                        <p>تعذر تحميل خيارات القصة.</p>

                        <Button
                            variant="outline"
                            onClick={onRetry}
                        >
                            إعادة المحاولة
                        </Button>

                    </div>
                )}

                {status === 'success' && (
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

                            {!storyWorlds.length && (
                                <p className="text-sm text-primary dark:text-white">
                                    لا توجد عوالم متاحة حالياً.
                                </p>
                            )}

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

                            {!educationalValues.length && (
                                <p className="text-sm text-primary dark:text-white">
                                    لا توجد قيم تربوية متاحة حالياً.
                                </p>
                            )}

                        </fieldset>
                        {children}
                    </div>
                )}

            </FormSection>

        </div>
    )
}