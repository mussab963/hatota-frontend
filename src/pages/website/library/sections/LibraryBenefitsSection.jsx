
import { ShieldCheck, LockKeyhole } from "lucide-react";

export default function LibraryBenefitsSection({
    remainingStories,
    onBuyGift,
    onViewPrivacyPolicy,
}) {
    return (
        <section className="grid grid-cols-1 gap-5 font-body lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            {/* Gift promotion */}
            <div className="flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-l from-primary to-[#10245F] p-5 text-white shadow-md sm:p-6 xl:flex-row xl:items-center">
                <div className="space-y-4">
                    <p className="text-xs text-secondary">
                        متبقي من رصيدك {remainingStories} قصص!
                    </p>

                    <h2 className="font-display text-lg leading-relaxed">
                        هل ترغب في إهداء ابن أختك أو صديق العائلة قصة مخصصة؟
                    </h2>

                    <p className="text-xs leading-loose text-white/80">
                        شارك سحر الحكايات مع من تحب، واختر بطاقة إهداء
                        لقصة صوتية مخصصة تبقى ذكرى جميلة للطفل.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onBuyGift}
                    disabled={!onBuyGift}
                    className="shrink-0 rounded-2xl bg-secondary px-6 py-3 font-display text-sm text-primary transition-all duration-300 hover:bg-gold disabled:cursor-not-allowed"
                >
                    شراء بطاقة إهداء مخصصة
                </button>
            </div>

            {/* Child privacy */}
            <div className="flex flex-col gap-4 rounded-3xl bg-[#EEEFF7] p-5 dark:bg-[#22263D]">
                <div className="flex items-center gap-3">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-primary dark:bg-white/10 dark:text-secondary">
                        <ShieldCheck size={22} />
                    </div>

                    <div className="space-y-1">
                        <h3 className="font-display text-base text-primary dark:text-secondary">
                            أمان وخصوصية الطفل
                        </h3>

                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            نهتم بخصوصية طفلك
                        </p>
                    </div>
                </div>

                <p className="flex-1 text-xs leading-loose text-slate-600 dark:text-slate-400">
                    نحرص على مراعاة خصوصية الأطفال، والاقتصار على
                    البيانات اللازمة لتخصيص الحكايات وتقديم تجربة
                    مناسبة لهم.
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-primary dark:text-secondary">
                    <span className="flex items-center gap-1.5">
                        <LockKeyhole size={13} />

                        خصوصية بيانات الطفل
                    </span>

                    <button
                        type="button"
                        onClick={onViewPrivacyPolicy}
                        disabled={!onViewPrivacyPolicy}
                        className="text-slate-500 transition-colors hover:text-primary disabled:cursor-not-allowed dark:text-slate-400 dark:hover:text-secondary"
                    >
                        سياسة الخصوصية
                    </button>
                </div>
            </div>
        </section>
    );
}
