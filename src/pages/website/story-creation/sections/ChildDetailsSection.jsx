import FormSection from '../../../../components/molecules/FormSection'
import FormField from '../../../../components/molecules/FormField'

const genderOptions = [
    { value: 'boy', label: 'ولد (بطل شجاع)' },
    { value: 'girl', label: 'بنت (أميرة مغامرة)' },
]

const interests = [
    'محب للاستكشاف والعلوم',
    'عاشق لركوب الدراجة والسباحة',
    'يحب بناء الليغو والفضاء',
    'يحب مساعدة الآخرين والحيوانات',
]

export default function ChildDetailsSection() {
    return (
        <FormSection
            number={1}
            title="بيانات الطفل والبطل"
            description="الاسم، العمر، بطل القصة، الصديق، الحيوان المفضل، المدينة والاهتمامات"
        >
            <div className="space-y-5">

                {/* Child name and age */}
                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        label="اسم الطفل / البطل"
                        name="childName"
                        placeholder="مثال: ريان"
                        required
                    />

                    <FormField
                        label="عمر الطفل"
                        name="childAge"
                        type="number"
                        min={0}
                        placeholder="مثال: 5"
                        required
                    />
                </div>

                {/* Gender */}
                <fieldset className="space-y-2">
                    <legend className="font-body text-sm text-primary dark:text-white">
                        نوع بطل القصة
                        <span className="ms-1 text-red-500">*</span>
                    </legend>

                    <div className="grid gap-3 sm:grid-cols-2">
                        {genderOptions.map(option => (
                            <label
                                key={option.value}
                                className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-primary/10 bg-primary/5 px-4 py-3 font-body text-sm text-primary transition-colors dark:border-white/10 dark:bg-white/5 dark:text-white"
                            >
                                <span>{option.label}</span>

                                <input
                                    type="radio"
                                    name="gender"
                                    value={option.value}
                                    defaultChecked={option.value === 'boy'}
                                    className="size-4 accent-primary dark:accent-secondary"
                                    required
                                />
                            </label>
                        ))}
                    </div>
                </fieldset>

                {/* Additional details */}
                <div className="grid gap-4 md:grid-cols-3">
                    <FormField
                        label="اسم الصديق المقرب"
                        name="friendName"
                        placeholder="فهد"
                    />

                    <FormField
                        label="الحيوان المفضل / الأليف"
                        name="favoriteAnimal"
                        placeholder="التنين الصغير بحور"
                    />

                    <FormField
                        label="المدينة أو الحي"
                        name="city"
                        placeholder="الرياض"
                    />
                </div>

                {/* Interests */}
                <fieldset className="space-y-3">
                    <legend className="font-body text-sm text-primary dark:text-white">
                        ما الشيء الذي يفضله طفلك أكثر؟
                    </legend>

                    <div className="flex flex-wrap gap-2">
                        {interests.map(interest => (
                            <label key={interest} className="cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="interests"
                                    value={interest}
                                    className="peer sr-only"
                                />

                                <span className="inline-flex rounded-full bg-primary/5 px-4 py-2 font-body text-xs text-primary transition-colors duration-300 hover:bg-primary/10 peer-checked:bg-primary peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-primary dark:bg-white/10 dark:text-white dark:peer-checked:bg-secondary dark:peer-checked:text-primary">
                                    {interest}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>

            </div>
        </FormSection>
    )
}