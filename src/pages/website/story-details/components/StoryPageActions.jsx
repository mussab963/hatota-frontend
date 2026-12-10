import { Link } from 'react-router'
import { ChevronLeft, Share2, Download } from 'lucide-react'
import Button from '../../../../components/atoms/Button'

export default function StoryPageActions({
    onShare,
    onDownload,
}) {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4">

            {/* Breadcrumb */}
            <nav
                aria-label="مسار الصفحة"
                className="flex items-center gap-2 font-body text-sm"
            >
                <Link
                    to="/library"
                    className="text-primary/70 transition-colors hover:text-primary dark:text-white/70 dark:hover:text-secondary"
                >
                    مكتبتي
                </Link>

                <ChevronLeft
                    size={14}
                    className="text-primary/50 dark:text-white/50"
                    aria-hidden="true"
                />

                <span
                    aria-current="page"
                    className="text-primary dark:text-white"
                >
                    قصتي
                </span>
            </nav>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">

                <Button
                    variant="secondary"
                    onClick={onShare}
                    aria-disabled={!onShare}
                >
                    مشاركة الرابط العائلي
                    <Share2 size={16} />
                </Button>

                <Button
                    onClick={onDownload}
                    aria-disabled={!onDownload}
                >
                    تحميل بطاقة الـ QR
                    <Download size={16} />
                </Button>

            </div>
        </div>
    )
}