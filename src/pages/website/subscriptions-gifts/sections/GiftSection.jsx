import { useState } from 'react'
import {
    Moon,
    Trees,
    Waves,
    Send,
    MailCheck,
} from 'lucide-react'
import GiftCardPreview from '../components/GiftCardPreview'
import Button from '../../../../components/atoms/Button'
import FormField from '../../../../components/molecules/FormField'

const giftTypes = [
    { code: 'single', label: 'قصة فردية مهداة' },
    { code: 'single-3', label: 'صندوق 3 حكايات' },
    { code: 'family-yearly', label: 'اشتراك سنوي كامل' },
]

const themes = [
    { id: 'stars', label: 'سماء النجوم', icon: Moon },
    { id: 'forest', label: 'غابة الأصدقاء', icon: Trees },
    { id: 'ocean', label: 'أعماق البحار', icon: Waves },
]

// Shared appearance for selectable options
function optionClass(selected) {
    return `flex flex-col items-center justify-center gap-2
        rounded-2xl p-4 text-center text-xs
        transition-colors duration-300
        motion-safe:hover:-translate-y-0.5
        motion-safe:transition-all ${selected
            ? 'bg-primary text-white'
            : 'bg-primary/5 text-primary hover:bg-primary/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
        }`
}

export default function GiftSection({
    plans = [],
    status,
    onRetry,
}) {
    const [giftCode, setGiftCode] = useState('single')
    const [theme, setTheme] = useState('stars')

    const [details, setDetails] = useState({
        childName: '',
        senderName: '',
        message: '',
    })

    // Update the form and preview together
    function handleChange(event) {
        const { name, value } = event.target

        setDetails(previous => ({
            ...previous,
            [name]: value,
        }))
    }

    const availableGifts = giftTypes.map(gift => ({
        ...gift,
        plan: plans.find(plan =>
            plan.code === gift.code && plan.isActive
        ),
    })).filter(gift => gift.plan)

    const selectedGift = availableGifts.find(
        gift => gift.code === giftCode
    ) ?? availableGifts[0]

    return (
        <section className="space-y-10 font-body text-primary dark:text-white">

            {/* Section heading */}
            <div className="space-y-4 text-center">

                <h2 className="font-display text-2xl md:text-3xl">
                    أهدِ حكاية تدوم ببطاقة QR ذهبية
                </h2>

                <p className="mx-auto max-w-4xl text-sm leading-7 opacity-80">
                    اختر الهدية، وخصص اسم الصغير ورسالتك الدافئة،
                    وشاهد بطاقة الهدية تتشكل أمامك مباشرة.
                </p>

            </div>

            <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">

                {/* Gift customization form */}
                <form
                    onSubmit={event => event.preventDefault()}
                    className="min-w-0 space-y-6 rounded-3xl bg-white p-5 shadow-lg shadow-primary/5 dark:bg-primary/20 sm:p-6"
                >

                    <div className="space-y-3">

                        <h3 className="text-sm">
                            اختر نوع الهدية:
                        </h3>

                        {status === 'loading' && (
                            <p role="status" className="text-sm">
                                جاري تحميل الهدايا...
                            </p>
                        )}

                        {status === 'error' && (
                            <div role="alert" className="space-y-2 text-sm">
                                <p>تعذر تحميل الهدايا.</p>

                                <Button
                                    variant="outline"
                                    onClick={onRetry}
                                >
                                    إعادة المحاولة
                                </Button>
                            </div>
                        )}

                        {status === 'success' && (
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">

                                {availableGifts.map(gift => (
                                    <button
                                        key={gift.code}
                                        type="button"
                                        aria-pressed={selectedGift?.code === gift.code}
                                        onClick={() => setGiftCode(gift.code)}
                                        className={optionClass(
                                            selectedGift?.code === gift.code
                                        )}
                                    >
                                        <span>{gift.label}</span>

                                        <span>{gift.plan.price}</span>
                                    </button>
                                ))}

                            </div>
                        )}

                        {status === 'success' && !availableGifts.length && (
                            <p className="text-xs">
                                لا توجد هدايا متاحة حالياً.
                            </p>
                        )}

                    </div>

                    {/* Personal gift details */}
                    <div className="grid gap-4 sm:grid-cols-2">

                        <FormField
                            label="اسم الطفل المهدى إليه"
                            name="childName"
                            value={details.childName}
                            onChange={handleChange}
                            placeholder="اسم البطل"
                            maxLength={40}
                            required
                        />

                        <FormField
                            label="مقدم الهدية (صلة القرابة)"
                            name="senderName"
                            value={details.senderName}
                            onChange={handleChange}
                            placeholder="مثلاً: جدتك نور"
                            maxLength={60}
                            required
                        />

                    </div>

                    <div className="space-y-2">

                        <label htmlFor="gift-message" className="text-sm">
                            رسالة الإهداء الدافئة
                        </label>

                        <textarea
                            id="gift-message"
                            name="message"
                            value={details.message}
                            onChange={handleChange}
                            maxLength={300}
                            rows={4}
                            placeholder="اكتب رسالتك لبطل الحكاية..."
                            className="w-full resize-none rounded-xl border border-primary/10 bg-primary/5 p-4 text-sm leading-7 outline-none transition-colors focus:border-primary dark:border-white/10 dark:bg-white/5 dark:focus:border-secondary"
                        />

                    </div>

                    {/* Card artwork theme */}
                    <div className="space-y-3">

                        <h3 className="text-sm">
                            اختر ثيم ورسمة البطاقة الفنية:
                        </h3>

                        <div className="grid grid-cols-3 gap-2">

                            {themes.map(({ id, label, icon: Icon }) => (
                                <button
                                    key={id}
                                    type="button"
                                    aria-pressed={theme === id}
                                    onClick={() => setTheme(id)}
                                    className={optionClass(theme === id)}
                                >
                                    <Icon size={22} aria-hidden="true" />

                                    {label}
                                </button>
                            ))}

                        </div>

                    </div>

                    {/* Payment action */}
                    <div className="flex flex-wrap items-center justify-between gap-4">

                        <div className="flex items-center gap-2">

                            <MailCheck size={24} />

                            <div className="space-y-1 text-xs">
                                <p>تسليم رقمي</p>
                                <p className="opacity-70">
                                    رابط الحكاية وبطاقة الإهداء
                                </p>
                            </div>

                        </div>

                        <Button
                            type="button"
                            variant="secondary"
                            aria-disabled="true"
                            className="rounded-full! shadow-md"
                        >
                            <Send size={17} />
                            تأكيد الإهداء والدفع
                        </Button>

                    </div>

                </form>

                <GiftCardPreview
                    {...details}
                    theme={theme}
                />

            </div>

        </section>
    )
}