import { Landmark, BadgeCheck } from "lucide-react";

export default function SchoolHeader({
    school,
    onCreateStory,
    onManageClasses,
}) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            {/* School information */}
            <div className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 sm:grid-cols-[4rem_minmax(0,1fr)]">
                {/* Badges */}
                <div className="col-start-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
                        بوابة المؤسسات التعليمية
                    </span>

                    <span className="rounded-full bg-[#EEEFF7] px-3 py-1 text-xs text-primary dark:bg-white/10 dark:text-slate-300">
                        {school.location}
                    </span>
                </div>

                {/* School icon */}
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary text-white shadow-md sm:size-14">
                    <Landmark size={30} />
                </div>

                {/* School name */}
                <h1 className="font-display text-xl leading-snug text-primary sm:text-2xl dark:text-secondary">
                    {school.name}
                </h1>

                {/* Description */}
                <div className="col-start-2 flex items-start gap-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                    <BadgeCheck
                        size={16}
                        className="mt-0.5 shrink-0 text-primary dark:text-secondary"
                    />

                    <p>
                        لوحة المعلمات وإدارة قصص الفصول والقيم التربوية المعتمدة
                    </p>
                </div>
            </div>

            {/* School actions */}
            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap lg:shrink-0">
                <button
                    type="button"
                    onClick={onManageClasses}
                    disabled={!onManageClasses}
                    className="rounded-2xl border border-slate-200 px-4 py-2.5 text-sm text-slate-600 transition-colors duration-300 hover:border-primary hover:text-primary disabled:cursor-not-allowed dark:border-white/15 dark:text-slate-300 dark:hover:border-secondary dark:hover:text-secondary"
                >
                    إعدادات الصف وقائمة الطلاب
                </button>

                <button
                    type="button"
                    onClick={onCreateStory}
                    disabled={!onCreateStory}
                    className="rounded-2xl bg-secondary px-6 py-3 font-display text-sm text-primary transition-colors duration-300 hover:bg-gold disabled:cursor-not-allowed"
                >
                    إنشاء قصة تعليمية للصف
                </button>
            </div>
        </div>
    );
}
