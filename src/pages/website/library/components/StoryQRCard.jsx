import { QrCode, Download } from 'lucide-react'
import Button from '../../../../components/atoms/Button'

export default function StoryQRCard({
    qrImage,
    storyLink,
    storyCode,
    onDownload,
}) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-primary/10 bg-white p-4 dark:border-white/10 dark:bg-primary/20">

            <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-primary/5 p-2 dark:bg-white">

                {qrImage ? (
                    <img
                        src={qrImage}
                        alt="رمز الاستماع للقصة"
                        className="size-full object-contain"
                    />
                ) : (
                    <QrCode size={56} className="text-primary" />
                )}

            </div>

            <div className="min-w-0 flex-1 space-y-3 text-center font-body">

                <h3 className="text-base font-medium text-primary dark:text-white">
                    امسح للاستماع الفوري
                </h3>

                <p className="text-xs leading-relaxed text-primary/70 dark:text-white/70">
                    افتح الكاميرا ووجهها على الرمز لبدء حكاية قبل النوم
                </p>

                <div className="flex flex-wrap justify-center gap-2 text-xs text-primary/80 dark:text-white/80">
                    <span>{storyLink || 'الرابط قيد التجهيز'}</span>

                    {storyCode && <span>كود: {storyCode}</span>}
                </div>

                <Button
                    variant="secondary"
                    className="text-xs"
                    onClick={onDownload}
                    disabled={!onDownload}
                >
                    تحميل بطاقة الهدية (A5)
                    <Download size={14} />
                </Button>

            </div>
        </div>
    )
}