import { useState } from 'react'

import FormSection from '../../../../components/molecules/FormSection'
import Select from '../../../../components/atoms/Select'

import NarratorCard from '../components/NarratorCard'
import DurationOption from '../components/DurationOption'

const narrators = [
    {
        value: 'noura',
        initial: 'ن',
        title: 'ماما نورة (صوت دافئ وحنون)',
        description: 'عربية فصحى ناعمة وهادئة تجعل الطفل يشعر بالسكينة والأمان',
    },
    {
        value: 'ahmad',
        initial: 'أ',
        title: 'عمو أحمد (صوت حماسي ومشوق)',
        description: 'تلوين صوتي رائع وحركات تمثيلية تجسد الحيوانات والشخصيات',
    },
    {
        value: 'hakim',
        initial: 'ع',
        title: 'الجد حكيم (صوت خيالي دافئ وأسطوري)',
        description: 'نبرة حكواتي أصيلة تنقل دفء الأجداد وذكريات الحكايات القديمة',
    },
]

const musicOptions = [
    { value: 'calm', label: 'تهويدة نوم هادئة (بيانو وقيثارة ناعمة)' },
    { value: 'adventure', label: 'موسيقى مغامرات حماسية' },
    { value: 'fantasy', label: 'موسيقى خيالية وسحرية' },
    { value: 'none', label: 'بدون موسيقى' },
]

const durations = [
    { value: '5', label: '5 دقائق' },
    { value: '10', label: '10 دقائق' },
    { value: '15', label: '15 دقيقة' },
]

export default function StoryAudioSection() {
    const [selectedNarrator, setSelectedNarrator] = useState('')
    const [selectedMusic, setSelectedMusic] = useState('calm')
    const [selectedDuration, setSelectedDuration] = useState('')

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