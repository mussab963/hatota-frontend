import { ShieldCheck, Printer } from "lucide-react";

export default function SchoolSubscriptionCard({ subscription }) {
    const {
        name,
        description,
        status,
        totalStories,
        remainingStories,
        unlimitedQR,
        renewalLabel,
    } = subscription;

    const isActive = status === "active";

    const progress =
        totalStories > 0
            ? Math.min(100, Math.max(0, (remainingStories / totalStories) * 100))
            : 0;

    return (
        <div className="flex flex-col gap-4 rounded-2xl bg-[#EEEFF7] p-4 lg:flex-row lg:items-center lg:justify-between lg:p-5 dark:bg-white/5">
            {/* Subscription information */}
            <div className="flex items-start gap-4 sm:items-center">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white sm:size-14 dark:bg-secondary dark:text-primary">
                    <ShieldCheck size={26} />
                </div>

                <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-lg text-primary sm:text-xl dark:text-secondary">
                            {name}
                        </h3>

                        <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ${isActive
                                    ? "bg-white text-green-600 dark:bg-green-500/10 dark:text-green-400"
                                    : "bg-white text-slate-500 dark:bg-white/10 dark:text-slate-400"
                                }`}
                        >
                            <span
                                className={`size-2 rounded-full ${isActive ? "bg-green-500" : "bg-slate-400"
                                    }`}
                            />

                            {isActive ? "نشطة ومفعّلة" : "غير نشطة"}
                        </span>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        {description}
                    </p>
                </div>
            </div>

            {/* Stories balance */}
            <div className="w-full shrink-0 space-y-3 rounded-xl bg-white p-4 lg:w-80 xl:w-88 dark:bg-[#191C30]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-primary dark:text-secondary">
                    <span>رصيد القصص الصفية:</span>

                    <span>
                        {remainingStories} قصة متبقية من {totalStories}
                    </span>
                </div>

                {/* Progress bar */}
                <div
                    role="progressbar"
                    aria-label="رصيد القصص المتبقي"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(progress)}
                    aria-valuetext={`${remainingStories} قصة متبقية من ${totalStories}`}
                    className="flex h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
                >
                    <div
                        className="h-full rounded-full bg-orange transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Subscription details */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                        <Printer size={14} />

                        {unlimitedQR
                            ? "بطاقات QR غير محدودة"
                            : "بطاقات QR محدودة"}
                    </span>

                    <span>تجديد: {renewalLabel}</span>
                </div>
            </div>
        </div>
    );
}
