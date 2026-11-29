import { CircleCheck, QrCode } from 'lucide-react'

export default function StorySummary({
    childName,
    ageLabel,
    themeLabel,
    durationLabel,
    isComplete = false,
}) {
    const summaryItems = [
        { label: 'اسم البطل', value: childName },
        { label: 'العمر', value: ageLabel },
        { label: 'عالم القصة', value: themeLabel },
        { label: 'مدة القصة', value: durationLabel },
    ]

    return (
        <div className="space-y-4 rounded-xl bg-primary/5 p-4 dark:bg-white/5">

            {/* Summary header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-body text-sm text-primary dark:text-white">
                    ملخص الحكاية قبل الإنتاج
                </h3>

                <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-body text-xs ${isComplete
                            ? 'bg-teal/15 text-teal'
                            : 'bg-gold/20 text-primary dark:text-secondary'
                        }`}
                >
                    {isComplete && <CircleCheck size={13} />}

                    {isComplete ? 'البيانات مكتملة' : 'بانتظار استكمال البيانات'}
                </span>
            </div>

            {/* Summary details */}
            <dl className="mx-auto grid max-w-2xl grid-cols-2 gap-3 lg:grid-cols-4">
                {summaryItems.map(item => (
                    <div
                        key={item.label}
                        className="min-w-0 rounded-xl border border-primary/10 bg-white p-4 text-center font-body dark:border-white/10 dark:bg-primary/20"
                    >
                        <dt className="text-xs text-primary/70 dark:text-white/70">
                            {item.label}
                        </dt>

                        <dd className="mt-3 break-words text-sm text-primary dark:text-white">
                            {item.value || 'لم يُحدد'}
                        </dd>
                    </div>
                ))}
            </dl>

            {/* QR gift card */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/10 bg-white p-4 dark:border-white/10 dark:bg-primary/20">

                <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-secondary">
                        <QrCode size={24} />
                    </span>

                    <div className="space-y-1 font-body">
                        <h4 className="text-sm text-primary dark:text-white">
                            توليد بطاقة إهداء QR فاخرة باسم طفلك
                        </h4>

                        <p className="text-xs leading-relaxed text-primary/70 dark:text-white/70">
                            قابلة للطباعة أو الإرسال الرقمي للأهل والأصدقاء
                        </p>
                    </div>
                </div>

                <span className="rounded-full bg-teal/15 px-3 py-1 font-body text-xs text-teal">
                    مشمولة مجاناً
                </span>

            </div>
        </div>
    )
}