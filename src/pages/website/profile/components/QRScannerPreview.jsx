import { QrCode } from 'lucide-react'

const corners = [
    'top-5 right-5 rounded-tr-lg border-t-2 border-r-2',
    'top-5 left-5 rounded-tl-lg border-t-2 border-l-2',
    'bottom-5 right-5 rounded-br-lg border-b-2 border-r-2',
    'bottom-5 left-5 rounded-bl-lg border-b-2 border-l-2',
]

export default function QRScannerPreview() {
    return (
        <div className="relative mx-auto flex aspect-square w-full max-w-80 flex-col items-center justify-center gap-5 rounded-3xl bg-white p-6 shadow-lg shadow-primary/10 dark:bg-white/5">

            {corners.map((corner) => (
                <span
                    key={corner}
                    aria-hidden="true"
                    className={`absolute size-7 border-orange ${corner}`}
                />
            ))}

            <div className="rounded-2xl bg-white p-4">
                <QrCode
                    size={112}
                    strokeWidth={1.8}
                    className="text-primary"
                />
            </div>

            <div className="flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 font-body text-xs text-primary dark:bg-white/10 dark:text-white">

                <span className="size-2 rounded-full bg-orange" />

                معاينة إطار المسح

            </div>

        </div>
    )
}
