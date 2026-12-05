import { Lightbulb, GraduationCap, Plus } from "lucide-react";

import SchoolValueCard from "../components/SchoolValueCard";

export default function SchoolValuesSection({
    values,
    weeklyValue,
    onCreateStory,
    onViewStories,
    onSuggestValue,
}) {
    return (
        <section className="space-y-6 font-body">
            {/* Section header */}
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                    <span className="text-xs text-primary dark:text-secondary">
                        المنهج القيمي والسلوكي التفاعلي
                    </span>

                    <h2 className="font-display text-xl text-primary sm:text-2xl dark:text-secondary">
                        القيم والسلوكيات التربوية المستهدفة
                    </h2>

                    <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        اختر القيمة السلوكية لربطها بقصة طابور الصباح أو حصة القراءة
                        لترسيخها لدى أطفال الصف بطريقة ممتعة وقريبة لقلوبهم.
                    </p>
                </div>

                {/* Weekly value */}
                <div className="flex shrink-0 items-center gap-3 self-start rounded-2xl bg-[#EEEFF7] px-4 py-3 lg:self-center dark:bg-white/5">
                    <Lightbulb
                        size={24}
                        className="shrink-0 text-primary dark:text-secondary"
                    />

                    <div className="space-y-1">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {weeklyValue.label}
                        </p>

                        <p className="text-xs font-medium text-primary dark:text-secondary">
                            {weeklyValue.title}
                        </p>
                    </div>
                </div>
            </div>

            {/* Educational values grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {values.map((value) => (
                    <SchoolValueCard
                        key={value.id}
                        value={value}
                        onCreateStory={onCreateStory}
                        onViewStories={onViewStories}
                    />
                ))}
            </div>

            {/* Suggest a new educational value */}
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-[#22263D]">
                <div className="flex items-center gap-3">
                    <GraduationCap
                        size={22}
                        className="shrink-0 text-primary dark:text-secondary"
                    />

                    <p className="text-sm text-primary dark:text-slate-200">
                        هل لديكم قيمة أو هدف سلوكي مخصص في خطة الروضة
                        الأسبوعية لم يتم ذكره؟
                    </p>
                </div>

                <button
                    type="button"
                    onClick={onSuggestValue}
                    disabled={!onSuggestValue}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#EEEFF7] px-4 py-2.5 text-xs text-primary transition-colors duration-300 hover:bg-primary/15 disabled:cursor-not-allowed dark:bg-white/10 dark:text-secondary dark:hover:bg-white/20"
                >
                    <Plus size={16} />

                    اقتراح أو إضافة قيمة سلوكية خاصة بالمنهج
                </button>
            </div>
        </section>
    );
}
