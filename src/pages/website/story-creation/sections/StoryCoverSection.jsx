import FormSection from '../../../../components/molecules/FormSection'
import ArtStyleOption from '../components/ArtStyleOption'
import ColorOption from '../components/ColorOption'
import Select from '../../../../components/atoms/Select'

import realisticImage from '../../../../assets/images/art-realistic.webp'
import cartoonImage from '../../../../assets/images/art-cartoon.webp'
import watercolorImage from '../../../../assets/images/art-watercolor.webp'
import threeDImage from '../../../../assets/images/art-3d.webp'

const artStyles = [
    {
        value: 'realistic',
        image: realisticImage,
        title: 'واقعي خيالي فاخر',
        description: 'تفاصيل حية تأسر العين مستوحاة من الحياة',
    },
    {
        value: 'cartoon',
        image: cartoonImage,
        title: 'كرتوني لطيف ومرح',
        description: 'ألوان مشرقة وأشكال مرحة بسيطة',
    },
    {
        value: 'watercolor',
        image: watercolorImage,
        title: 'ألوان مائية حالمة',
        description: 'كلاسيكي دافئ ولمسات ريشة هادئة للنوم',
    },
    {
        value: '3d',
        image: threeDImage,
        title: 'سحري ثلاثي الأبعاد (Pixar)',
        description: 'إضاءة حية وأبعاد عميقة محببة للأطفال',
    },
]

const colors = [
    { color: '#273D88', label: 'أزرق' },
    { color: '#F59E0B', label: 'برتقالي' },
    { color: '#EC20D8', label: 'وردي' },
    { color: '#22C55E', label: 'أخضر' },
]

const hairOptions = [
    { value: 'brown-short', label: 'بني غامق ناعم / قصير' },
    { value: 'black-short', label: 'أسود قصير' },
    { value: 'blonde-long', label: 'أشقر طويل' },
    { value: 'curly', label: 'شعر مجعد' },
]

const accessoryOptions = [
    { value: 'headphones', label: 'سماعات رأس ملونة سحرية' },
    { value: 'glasses', label: 'نظارات مميزة' },
    { value: 'crown', label: 'تاج سحري' },
    { value: 'cape', label: 'عباءة البطل' },
    { value: 'none', label: 'بدون إضافات' },
]

export default function StoryCoverSection() {
    return (
        <FormSection
            number={4}
            title="ستايل الرسم والغلاف الفني"
            description="اختيار نمط الرسم: سحري ثلاثي الأبعاد، كرتوني لطيف، ألوان مائية حالمة، أو واقعي خيالي مع لون الثيم"
        >
            <div className="space-y-6">

                {/* Art style */}
                <fieldset>
                    <legend className="sr-only">اختر نمط الرسم</legend>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {artStyles.map(style => (
                            <ArtStyleOption
                                key={style.value}
                                {...style}
                            />
                        ))}
                    </div>
                </fieldset>

                {/* Cover color */}
                <fieldset className="border-b border-primary/10 py-4 dark:border-white/10">
                    <legend className="sr-only">لون الغلاف</legend>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-2 font-body">
                            <h3 className="text-sm text-primary dark:text-white">
                                لون ثيم الغلاف والهوية البصرية
                            </h3>

                            <p className="text-xs text-primary/70 dark:text-white/70">
                                حدد تدرجات الغلاف والبطاقة الصوتية
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            {colors.map(option => (
                                <ColorOption
                                    key={option.color}
                                    {...option}
                                    defaultChecked={option.color === '#273D88'}
                                />
                            ))}
                        </div>
                    </div>
                </fieldset>

                {/* Character appearance */}
                <div className="grid gap-4 md:grid-cols-2">

                    <div className="space-y-3">
                        <label
                            htmlFor="hairStyle"
                            className="block font-body text-sm text-primary dark:text-white"
                        >
                            لون الشعر والتسريحة للبطل
                        </label>

                        <Select
                            id="hairStyle"
                            name="hairStyle"
                            options={hairOptions}
                        />
                    </div>

                    <div className="space-y-3">
                        <label
                            htmlFor="coverAccessory"
                            className="block font-body text-sm text-primary dark:text-white"
                        >
                            إضافة ميزة للبطل على الغلاف
                        </label>

                        <Select
                            id="coverAccessory"
                            name="coverAccessory"
                            options={accessoryOptions}
                        />
                    </div>

                </div>
            </div>
        </FormSection>
    )
}