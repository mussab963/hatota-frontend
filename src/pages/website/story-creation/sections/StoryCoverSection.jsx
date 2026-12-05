import FormSection from '../../../../components/molecules/FormSection'
import Select from '../../../../components/atoms/Select'
import Button from '../../../../components/atoms/Button'
import ArtStyleCard from '../components/ArtStyleCard'
import CoverColorOption from '../components/CoverColorOption'

import {
    colors,
    hairOptions,
    accessoryOptions,
} from '../data/storyCoverOptions'

export default function StoryCoverSection({
    artStyles = [],
    status,
    onRetry,
    coverDetails,
    setCoverDetails,
}) {
    function updateCover(field, value) {
        setCoverDetails(previous => ({
            ...previous,
            [field]: value,
        }))
    }

    return (
        <div className="mx-auto w-full max-w-7xl px-6 pb-6">

            <FormSection
                number={4}
                total={5}
                title="ستايل الرسم والغلاف الفني"
                description="اختيار نمط الرسم: سحري ثلاثي الأبعاد، كرتوني لطيف، ألوان مائية حالمة، أو واقعي خيالي مع لون الثيم"
            >
                <div className="space-y-6">

                    {/* Art style */}
                    <fieldset className="min-w-0">

                        <legend className="sr-only">
                            اختر نمط الرسم
                        </legend>

                        {status === 'loading' && (
                            <p
                                role="status"
                                className="py-6 text-center font-body text-sm text-primary dark:text-white"
                            >
                                جاري تحميل أنماط الرسم...
                            </p>
                        )}

                        {status === 'error' && (
                            <div
                                role="alert"
                                className="space-y-4 py-6 text-center font-body text-sm text-primary dark:text-white"
                            >
                                <p>تعذر تحميل أنماط الرسم.</p>

                                <Button
                                    variant="outline"
                                    onClick={onRetry}
                                >
                                    إعادة المحاولة
                                </Button>

                            </div>
                        )}

                        {status === 'success' && (
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                                {artStyles.map(style => (
                                    <ArtStyleCard
                                        key={style.value}
                                        {...style}
                                        checked={coverDetails.artStyle === style.value}
                                        onChange={event =>
                                            updateCover('artStyle', event.target.value)
                                        }
                                    />
                                ))}

                                {!artStyles.length && (
                                    <p className="text-sm text-primary dark:text-white">
                                        لا توجد أنماط رسم متاحة حالياً.
                                    </p>
                                )}

                            </div>
                        )}

                    </fieldset>

                    {/* Cover color */}
                    <fieldset className="min-w-0 border-b border-primary/10 py-4 dark:border-white/10">

                        <legend className="sr-only">
                            لون الغلاف
                        </legend>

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
                                    <CoverColorOption
                                        key={option.color}
                                        {...option}
                                        checked={coverDetails.color === option.color}
                                        onChange={event =>
                                            updateCover('color', event.target.value)
                                        }
                                    />
                                ))}

                            </div>

                        </div>

                    </fieldset>

                    {/* Character appearance */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                        <div className="min-w-0 space-y-3">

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
                                value={coverDetails.hair}
                                onChange={event =>
                                    updateCover('hair', event.target.value)
                                }
                            />

                        </div>

                        <div className="min-w-0 space-y-3">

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
                                value={coverDetails.accessory}
                                onChange={event =>
                                    updateCover('accessory', event.target.value)
                                }
                            />

                        </div>

                    </div>

                </div>

            </FormSection>

        </div>
    )
}