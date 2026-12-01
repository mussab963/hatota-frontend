
import FormSection from '../../../../components/molecules/FormSection'
import Select from '../../../../components/atoms/Select'

import NarratorCard from '../components/NarratorCard'
import DurationOption from '../components/DurationOption'

import { narrators, musicOptions, durations } from '../data/storyAudioOptions'

export default function StoryAudioSection({
    selectedNarrator,
    setSelectedNarrator,
    selectedMusic,
    setSelectedMusic,
    selectedDuration,
    setSelectedDuration,
}) {
    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">

            <FormSection
                number={3}
                total={5}
                title="الصوت والراوي والموسيقى"
                description="اختيار صوت الراوي، عينات الاستماع، الموسيقى الهادئة أو الحماسية، ومدة الحكاية"
            >
                <div className="space-y-6">

                    {/* Narrator selection */}
                    <fieldset className="min-w-0">

                        <legend className="mb-3 font-body text-sm text-primary dark:text-white">
                            اختر نبرة الراوي المعتمدة (مع عينات استماع)
                        </legend>

                        <div className="space-y-3">

                            {narrators.map(narrator => (
                                <NarratorCard
                                    key={narrator.value}
                                    {...narrator}
                                    checked={selectedNarrator === narrator.value}
                                    onChange={event => setSelectedNarrator(event.target.value)}
                                />
                            ))}

                        </div>

                    </fieldset>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                        {/* Background music */}
                        <div className="min-w-0 space-y-3">

                            <label
                                htmlFor="backgroundMusic"
                                className="block font-body text-sm text-primary dark:text-white"
                            >
                                نوع الموسيقى التصويرية المرافقة
                            </label>

                            <Select
                                id="backgroundMusic"
                                name="backgroundMusic"
                                options={musicOptions}
                                value={selectedMusic}
                                onChange={event => setSelectedMusic(event.target.value)}
                            />

                        </div>

                        {/* Story duration */}
                        <fieldset className="min-w-0">

                            <legend className="mb-3 font-body text-sm text-primary dark:text-white">
                                مدة القصة الصوتية
                            </legend>

                            <div className="grid grid-cols-3 gap-2">

                                {durations.map(duration => (
                                    <DurationOption
                                        key={duration.value}
                                        {...duration}
                                        checked={selectedDuration === duration.value}
                                        onChange={event => setSelectedDuration(event.target.value)}
                                    />
                                ))}

                            </div>

                        </fieldset>

                    </div>

                </div>
            </FormSection>

        </div>
    )
}
