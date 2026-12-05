
export default function ChildProfileCard({ name, birthYear }) {
    return (
        <div className="flex items-center gap-2 rounded-full bg-white px-3 py-2 dark:bg-[#191C30]">

            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary font-body text-sm text-primary">
                {name?.charAt(0) || '؟'}
            </div>

            <div className="space-y-1">
                <p className="font-body text-xs font-normal text-primary dark:text-white">
                    {name}
                </p>

                <p className="font-body text-[10px] font-normal text-primary/70 dark:text-white/70">
                    {birthYear
                        ? `مواليد ${birthYear}`
                        : 'سنة الميلاد غير متاحة'}
                </p>
            </div>

        </div>
    )
}
