export default function LibraryStatCard({
    label,
    value,
    description,
}) {
    return (
        <div className="flex h-full flex-col justify-center gap-2 rounded-2xl bg-slate-50 px-4 py-4 font-body text-primary dark:bg-[#22263D] dark:text-secondary">
            {/* Stat label */}
            <h3 className="text-xs leading-relaxed">
                {label}
            </h3>

            {/* Stat value and description */}
            <div className="flex flex-wrap items-baseline gap-1.5">
                <span className="text-xl font-semibold">
                    {value}
                </span>

                <span className="text-xs leading-relaxed text-slate-500 dark:text-slate-300">
                    {description}
                </span>
            </div>
        </div>
    );
}
