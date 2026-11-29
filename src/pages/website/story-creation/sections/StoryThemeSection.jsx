import { Shield, Users, HandHeart, Moon } from 'lucide-react'

import FormSection from '../../../../components/molecules/FormSection'
import StoryThemeOption from '../components/StoryThemeOption'
import StoryValueOption from '../components/StoryValueOption'

import forestImage from '../../../../assets/images/theme-forest.webp'
import spaceImage from '../../../../assets/images/theme-space.webp'
import oceanImage from '../../../../assets/images/theme-ocean.webp'
import schoolImage from '../../../../assets/images/theme-school.webp'

const themes = [
    {
        value: 'forest',
        image: forestImage,
        title: 'مغامرة الغابة والحيوانات السحرية',
        description: 'رحلة للبحث عن كنز مخبأ بين الكائنات اللطيفة وأشجار النور',
    },
    {
        value: 'space',
        image: spaceImage,
        title: 'رحلة استكشاف الفضاء والنجوم',
        description: 'مركبة فضائية تطير بين المجرات الملونة للبحث عن شهاب تائه',
    },
    {
        value: 'ocean',
        image: oceanImage,
        title: 'أعماق البحار والشعاب العجيبة',
        description: 'اكتشاف لؤلؤة الشجاعة مع الدلافين وحراس الشعاب المرجانية',
    },
    {
        value: 'school',
        image: schoolImage,
        title: 'أبطال الروضة والمدرسة والمغامرة',
        description: 'يوم مميز لحل لغز في ساحة اللعب والتعاون',
    },
]

const storyValues = [
    {
        value: 'courage',
        label: 'الشجاعة والثقة بالنفس',
        icon: Shield,
    },
    {
        value: 'cooperation',
        label: 'مساعدة الأصدقاء والتعاون',
        icon: Users,
    },
    {
        value: 'honesty',
        label: 'الصدق والأمانة',
        icon: HandHeart,
    },
    {
        value: 'calmness',
        label: 'الهدوء والنوم المبكر',
        icon: Moon,
    },
]

export default function StoryThemeSection() {
    return (
        <FormSection
            number={2}
            title="نوع القصة وعالمها والقيم التربوية"
            description="مغامرة، فضاء، حيوانات، أو مدرسة؛ والقيم المراد تعزيزها مثل الشجاعة والصدق"
        >
            <div className="space-y-6">

                {/* Story theme */}
                <fieldset>
                    <legend className="mb-4 font-body text-sm text-primary dark:text-white">
                        اختر عالم وموضوع المغامرة
                    </legend>

                    <div className="grid gap-3 md:grid-cols-2">
                        {themes.map(theme => (
                            <StoryThemeOption
                                key={theme.value}
                                {...theme}
                                defaultChecked={theme.value === 'forest'}
                            />
                        ))}
                    </div>
                </fieldset>

                {/* Story values */}
                <fieldset>
                    <legend className="mb-4 font-body text-sm text-primary dark:text-white">
                        القيم التربوية والسلوكية المراد تعزيزها في القصة
                    </legend>

                    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        {storyValues.map(value => (
                            <StoryValueOption
                                key={value.value}
                                {...value}
                            />
                        ))}
                    </div>
                </fieldset>

            </div>
        </FormSection>
    )
}