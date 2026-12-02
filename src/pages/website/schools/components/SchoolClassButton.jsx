export default function SchoolClassButton({
    schoolClass,
    isActive = false,
    onSelect,
}) {
    return (
        <button
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(schoolClass.id)}
            className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs transition-all duration-300 sm:w-auto ${isActive
                ? "bg-primary text-white shadow-md dark:bg-secondary dark:text-primary"
                : "bg-[#EEEFF7] text-primary hover:bg-primary/15 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20"
                }`}
        >
            <span className="flex items-center gap-2">
                {isActive && (
                    <span className="size-2.5 shrink-0 rounded-full bg-orange" />
                )}

                <span className="font-medium">
                    {schoolClass.name}
                </span>
            </span>

            <span
                className={`shrink-0 text-xs ${isActive
                    ? "text-white/80 dark:text-primary/70"
                    : "text-slate-500 dark:text-slate-400"
                    }`}
            >
                {schoolClass.studentsCount} طالباً
            </span>
        </button>
    );
}
