import Select from '../../../../components/atoms/Select'
import FormField from '../../../../components/molecules/FormField'

export default function StoryTemplateFields({
    templates,
    selectedTemplate,
    onSelect,
    childDetails,
    setChildDetails,
    selectedWorld,
}) {
    const requiredFields = selectedTemplate?.requiredFields ?? []

    function handleChange(event) {
        const { name, value } = event.target

        setChildDetails(previous => ({
            ...previous,
            [name]: value,
        }))
    }

    const options = [
        { value: '', label: 'اختر قالب القصة' },

        ...templates.map(template => ({
            value: String(template.id),
            label: template.title,
        })),
    ]

    return (
        <div className="space-y-4 border-t border-primary/10 pt-5 dark:border-white/10">

            <label
                htmlFor="storyTemplate"
                className="block font-body text-sm text-primary dark:text-white"
            >
                اختر الحكاية المناسبة لطفلك
                <span className="ms-1 text-red-500">*</span>
            </label>

            <Select
                id="storyTemplate"
                options={options}
                value={String(selectedTemplate?.id ?? '')}
                onChange={event => onSelect(event.target.value)}
                disabled={!templates.length}
            />

            {selectedWorld && !templates.length && (
                <p className="font-body text-xs text-orange">
                    لا توجد قوالب متاحة لهذا العالم تناسب عمر الطفل حالياً.
                </p>
            )}

            {selectedTemplate && (
                <p className="font-body text-sm leading-7 text-primary/70 dark:text-white/70">
                    {selectedTemplate.summary?.replaceAll(
                        '{{child_name}}',
                        childDetails.childName || 'طفلك'
                    )}
                </p>
            )}

            {requiredFields.includes('pet_name') && (
                <FormField
                    label="اسم الحيوان الأليف"
                    name="petName"
                    value={childDetails.petName}
                    onChange={handleChange}
                    maxLength={40}
                    required
                />
            )}

            {requiredFields.includes('dedication') && (
                <FormField
                    label="رسالة إهداء للطفل"
                    name="dedication"
                    value={childDetails.dedication}
                    onChange={handleChange}
                    maxLength={300}
                    placeholder="إلى بطلنا الصغير بكل الحب"
                    required
                />
            )}

        </div>
    )
}