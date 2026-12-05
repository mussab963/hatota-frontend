
import { Shield, ShieldCheck } from "lucide-react";

export default function SchoolPrivacySection({
    onViewPrivacyPolicy,
}) {
    return (
        <section className="flex flex-col gap-5 rounded-3xl border border-slate-100 bg-white p-5 font-body lg:flex-row lg:items-start lg:justify-between dark:border-white/10 dark:bg-[#22263D]">
            {/* Privacy information */}
            <div className="flex items-center gap-4">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-sm dark:bg-secondary dark:text-primary">
                    <Shield size={28} />
                </div>

                <div className="space-y-2">
                    <span className="inline-flex rounded-full bg-[#EEEFF7] px-3 py-1 text-[11px] text-primary dark:bg-white/10 dark:text-secondary">
                        خصوصية المؤسسات التعليمية
                    </span>

                    <h2 className="font-display text-base text-primary sm:text-lg dark:text-secondary">
                        بيئة مدرسية تراعي خصوصية الطفل
                    </h2>

                    <p className="max-w-2xl text-xs leading-loose text-slate-500 dark:text-slate-400">
                        نهدف إلى استخدام بيانات الطلاب والفصول لتخصيص القصص
                        التربوية وبطاقات QR المدرسية، مع مراعاة خصوصية الأطفال
                        والاقتصار على البيانات اللازمة لتقديم الخدمة التعليمية.
                    </p>
                </div>
            </div>

            {/* Privacy policy button */}
            <button
                type="button"
                onClick={onViewPrivacyPolicy}
                disabled={!onViewPrivacyPolicy}
                className="flex shrink-0 items-center justify-center gap-2 self-start rounded-full bg-[#EEEFF7] px-4 py-2.5 text-xs text-primary transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20"
            >
                <ShieldCheck size={16} />

                سياسة الخصوصية للمؤسسات التعليمية
            </button>
        </section>
    );
}
