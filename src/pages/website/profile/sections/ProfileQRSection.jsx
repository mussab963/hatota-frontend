import { useState } from 'react'
import {
    Camera,
    QrCode,
    LockKeyhole,
    Headphones,
} from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import Input from '../../../../components/atoms/Input'
import QRScannerPreview from '../components/QRScannerPreview'

export default function ProfileQRSection({
    onScan,
    onOpenStory,
    onContact,
}) {
    const [storyCode, setStoryCode] = useState('')

    function handleSubmit(event) {
        event.preventDefault()

        if (storyCode.trim()) {
            onOpenStory?.(storyCode.trim())
        }
    }

    return (
        <section className="space-y-6 font-body">

            {/* Section Header */}
            <div className="space-y-2">

                <p className="text-xs text-primary dark:text-secondary">
                    بوابة الاستماع الفوري للقصص المطبوعة
                </p>

                <h2 className="text-2xl font-semibold text-primary dark:text-white md:text-[28px]">
                    مسح QR والوصول السريع للقصة
                </h2>

                <p className="text-sm text-primary/70 dark:text-white/70 md:text-base">
                    انقل التجربة من الورق إلى الصوت والشاشة بلحظة واحدة عبر المسح الذكي لبطاقات حكايات الأبطال.
                </p>

            </div>

            {/* Scanner Card */}
            <div className="grid items-center gap-8 rounded-3xl bg-white p-5 shadow-lg shadow-primary/5 dark:bg-primary/20 lg:grid-cols-[0.85fr_1.4fr] lg:p-6">

                <QRScannerPreview />

                <div className="min-w-0 space-y-5">

                    <div className="flex items-center gap-2 text-xs text-primary/70 dark:text-white/70">
                        <QrCode size={15} />
                        طريقة المسح السريع
                    </div>

                    <h3 className="text-lg text-primary dark:text-white md:text-xl">
                        وجّه كاميرا الهاتف أو امسح بطاقة الحكاية المطبوعة
                    </h3>

                    <p className="text-sm leading-7 text-primary/70 dark:text-white/70">
                        تحتوي كل قصة مطبوعة أو بطاقة هدية على رمز QR خاص،
                        يمكنك مسحه للوصول إلى تجربة الاستماع الصوتية للقصة.
                    </p>

                    <Button
                        variant="secondary"
                        onClick={onScan}
                        aria-disabled={!onScan}
                    >
                        <Camera size={18} />
                        مسح رمز QR الآن عبر الكاميرا
                    </Button>

                    {/* Divider */}
                    <div className="flex items-center gap-4">

                        <span className="h-px flex-1 bg-primary/15 dark:bg-white/15" />

                        <span className="text-xs text-primary/60 dark:text-white/60">
                            أو استخدام الرمز المكتوب
                        </span>

                        <span className="h-px flex-1 bg-primary/15 dark:bg-white/15" />

                    </div>

                    {/* Story Code */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-2 rounded-2xl bg-primary/5 p-2 dark:bg-white/5 sm:flex-row"
                    >
                        <Input
                            value={storyCode}
                            onChange={(event) => setStoryCode(event.target.value)}
                            placeholder="#HT-8820"
                            aria-label="رمز القصة"
                            dir="ltr"
                            className="min-w-0 text-right"
                        />

                        <Button
                            type="submit"
                            aria-disabled={!storyCode.trim() || !onOpenStory}
                            className="shrink-0"
                        >
                            فتح الحكاية فوراً
                        </Button>

                    </form>

                    {/* Privacy Notice */}
                    <div className="space-y-2 rounded-2xl bg-primary/5 p-4 dark:bg-white/5">

                        <h4 className="flex items-center gap-2 text-sm text-primary dark:text-white">
                            <LockKeyhole
                                size={17}
                                className="shrink-0"
                            />
                            تذكير بالخصوصية والأمان العائلي
                        </h4>

                        <p className="text-xs leading-6 text-primary/70 dark:text-white/70">
                            احتفظ برمز القصة وشارك رابط الاستماع فقط مع أفراد العائلة والأشخاص الذين تثق بهم.
                        </p>

                    </div>

                </div>

            </div>

            {/* Support Banner */}
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-primary/5 p-5 dark:bg-white/5 sm:flex-row sm:items-center">

                <div className="flex items-center gap-3">

                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-primary dark:bg-white/10 dark:text-secondary">
                        <Headphones size={21} />
                    </div>

                    <div className="space-y-1">

                        <h3 className="text-base text-primary dark:text-white">
                            هل تحتاج لمساعدة في إدارة الخصوصية أو بطاقات QR؟
                        </h3>

                        <p className="text-xs leading-6 text-primary/70 dark:text-white/70">
                            فريق رعاية العائلة في حتوتة لمساعدتك والإجابة عن استفساراتك.
                        </p>

                    </div>

                </div>

                <Button
                    variant="outline"
                    onClick={onContact}
                    aria-disabled={!onContact}
                    className="shrink-0 dark:border-white/20 dark:text-white"
                >
                    تواصل مع المستشار التربوي
                </Button>

            </div>

        </section>
    )
}
