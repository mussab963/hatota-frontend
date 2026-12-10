import { QrCode, Download, Share2 } from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import logo from '../../../../assets/images/logo.svg'

// Available gift card themes
const themeStyles = {
    stars: 'from-[#273D88] to-[#101D50]',
    forest: 'from-[#286B50] to-[#123B30]',
    ocean: 'from-[#16749C] to-[#102D54]',
}

export default function GiftCardPreview({
    childName,
    senderName,
    message,
    theme,
}) {
    return (
        <div className="min-w-0 space-y-4">

            <div className="flex items-center justify-between text-xs text-primary/70 dark:text-white/70">

                <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-green-500" />
                    معاينة البطاقة الحية
                </span>

                <span>مقاس A5 أفقي</span>

            </div>

            {/* Live gift card */}
            <article className={`overflow-hidden rounded-3xl bg-linear-to-bl text-white shadow-xl shadow-primary/20 motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1 ${themeStyles[theme]}`}>

                <div className="space-y-5 p-6">

                    <div className="flex items-center justify-between gap-3">

                        <div className="flex items-center gap-2">

                            <img
                                src={logo}
                                alt="حتوتة"
                                className="h-10 w-auto"
                            />

                            <div className="space-y-1 text-xs">
                                <p>منصة حتوتة</p>
                                <p>حكاية صنعت خصيصاً لك</p>
                            </div>

                        </div>

                        <span className="rounded-full bg-white/15 px-3 py-1.5 text-[10px] text-secondary">
                            بطاقة إهداء سحرية
                        </span>

                    </div>

                    <div className="space-y-2">

                        <p className="text-xs text-white/80">
                            مرحباً ببطلنا الرائع
                        </p>

                        <h3 className="wrap-break-word font-display text-2xl text-secondary">
                            {childName || 'اسم البطل'}
                        </h3>

                    </div>

                    <p className="wrap-break-word whitespace-pre-wrap text-sm leading-8">
                        {message || 'هنا ستظهر رسالتك الدافئة لبطل الحكاية.'}
                    </p>

                    <p className="wrap-break-word text-xs text-secondary">
                        مع كل الحب من: {senderName || 'مقدم الهدية'}
                    </p>

                </div>

                {/* QR becomes available after completing the gift order */}
                <div className="flex items-center justify-between gap-4 bg-black/20 p-4">

                    <div className="space-y-2 text-xs">

                        <p className="text-secondary">
                            امسح الرمز بكاميرا هاتفك
                        </p>

                        <p className="text-white/70">
                            رمز الاستماع متاح بعد إتمام الإهداء.
                        </p>

                    </div>

                    <div className="rounded-xl bg-white p-2 text-primary">
                        <QrCode size={40} aria-hidden="true" />
                    </div>

                </div>

            </article>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                <Button
                    variant="outline"
                    aria-disabled="true"
                    className="text-xs dark:border-white/20 dark:text-white"
                >
                    <Download size={15} />
                    تحميل كرت PDF
                </Button>

                <Button
                    variant="outline"
                    aria-disabled="true"
                    className="text-xs dark:border-white/20 dark:text-white"
                >
                    <Share2 size={15} />
                    مشاركة عبر واتساب
                </Button>

            </div>

        </div>
    )
}