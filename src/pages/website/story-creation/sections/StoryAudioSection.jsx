import FormSection from '../../../../components/molecules/FormSection'
import NarratorOption from '../components/NarratorOption'
import RadioOption from '../../../../components/molecules/RadioOption'
import Select from '../../../../components/atoms/Select'

const narrators = [
    {
        value: 'noura',
        initial: 'ن',
        name: 'ماما نورة (صوت دافئ وحنون)',
        description: 'عربية فصحى ناعمة وهادئة تجعل الطفل يشعر بالسكينة والأمان',
    },
    {
        value: 'ahmad',
        initial: 'أ',
        name: 'عمو أحمد (صوت حماسي ومشوق)',
        description: 'تلوين صوتي رائع وحركات تمثيلية تجسد الحيوانات والشخصيات',
    },
    {
        value: 'hakim',
        initial: 'ع',
        name: 'الجد حكيم (صوت خيالي دافئ وأسطوري)',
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
    return (
        <FormSection
            number={3}
            title="الصوت والراوي والموسيقى"
            description="اختيار صوت الراوي، عينات الاستماع، الموسيقى الهادئة أو الحماسية، ومدة الحكاية"
        >
            <div className="space-y-6">

                {/* Narrator selection */}
                <fieldset>
                    <legend className="mb-4 font-body text-sm text-primary dark:text-white">
                        اختر نبرة الراوي المعتمدة (مع عينات استماع)
                    </legend>

                    <div className="space-y-3">
                        {narrators.map(narrator => (
                            <NarratorOption
                                key={narrator.value}
                                {...narrator}
                            />
                        ))}
                    </div>
                </fieldset>

                <div className="grid gap-5 md:grid-cols-2">

                    {/* Background music */}
                    <div className="space-y-3">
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
                            defaultValue="calm"
                        />
                    </div>

                    {/* Story duration */}
                    <fieldset>
                        <legend className="mb-3 font-body text-sm text-primary dark:text-white">
                            مدة القصة الصوتية
                        </legend>

                        <div className="grid grid-cols-3 gap-2">
                            {durations.map(duration => (
                                <RadioOption
                                    key={duration.value}
                                    name="storyDuration"
                                    {...duration}
                                    required
                                />
                            ))}
                        </div>
                    </fieldset>

                </div>
            </div>
        </FormSection>
    )
}