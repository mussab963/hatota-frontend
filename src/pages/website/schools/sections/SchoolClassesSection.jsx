import { CirclePlus } from "lucide-react";
import SchoolClassButton from "../components/SchoolClassButton";

export default function SchoolClassesSection({
    classes,
    selectedClassId,
    onSelectClass,
    onAddClass,
}) {
    return (
        <div className="space-y-3">
            {/* Section heading */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-medium text-primary dark:text-secondary">
                    شعب وفصول الروضة والمدرسة:
                </h2>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                    {classes.length} فصول نشطة
                </span>
            </div>

            {/* School classes */}
            <div className="flex flex-col flex-wrap gap-2 sm:flex-row">
                {classes.map((schoolClass) => (
                    <SchoolClassButton
                        key={schoolClass.id}
                        schoolClass={schoolClass}
                        isActive={selectedClassId === schoolClass.id}
                        onSelect={onSelectClass}
                    />
                ))}

                {/* Add class button */}
                <button
                    type="button"
                    onClick={onAddClass}
                    disabled={!onAddClass}
                    className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-xs text-white transition-colors duration-300 hover:bg-primary/85 disabled:cursor-not-allowed dark:bg-secondary dark:text-primary dark:hover:bg-gold"
                >
                    <CirclePlus size={18} />

                    <span>إضافة صف أو شعبة جديدة</span>
                </button>
            </div>
        </div>
    );
}
