import { Gift, Settings, CirclePlus } from "lucide-react";

export default function LibrarySubscriptionActions({
    gift,
    onManageSubscription,
    onUpgradePlan,
}) {
    return (
        <div className="flex w-full flex-col gap-3 lg:max-w-sm">
            {/* Gift card */}
            {gift?.status === "available" && (
                <div className="flex items-center gap-3 rounded-3xl bg-secondary px-4 py-3 text-primary">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/50">
                        <Gift size={21} />
                    </div>

                    <div className="space-y-1">
                        <h3 className="text-sm font-medium">
                            كرت إهداء مفعّل من {gift.senderName}
                        </h3>

                        <p className="text-xs leading-relaxed text-primary/80">
                            {gift.description}
                        </p>
                    </div>
                </div>
            )}

            {/* Subscription actions */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                    type="button"
                    onClick={onManageSubscription}
                    disabled={!onManageSubscription}
                    className="flex items-center justify-center gap-2 rounded-full bg-white/10 px-3 py-2.5 text-xs text-white transition-colors duration-300 hover:bg-white/20 disabled:cursor-not-allowed"
                >
                    <Settings size={16} />

                    إدارة الاشتراك
                </button>

                <button
                    type="button"
                    onClick={onUpgradePlan}
                    disabled={!onUpgradePlan}
                    className="flex items-center justify-center gap-2 rounded-full bg-orange px-3 py-2.5 text-xs text-primary transition-colors duration-300 hover:bg-orange/85 disabled:cursor-not-allowed"
                >
                    <CirclePlus size={16} />

                    شحن رصيد أو ترقية الباقة
                </button>
            </div>
        </div>
    );
}
