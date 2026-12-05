import SchoolHeader from "../components/SchoolHeader";
import SchoolClassesSection from "./SchoolClassesSection";
import SchoolSubscriptionCard from "../components/SchoolSubscriptionCard";

export default function SchoolOverviewSection({
    school,
    classes,
    subscription,
    selectedClassId,
    onSelectClass,
    onAddClass,
    onManageClasses,
    onCreateStory,
}) {
    return (
        <section className="space-y-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-[#22263D]">
            <SchoolHeader
                school={school}
                onCreateStory={onCreateStory}
                onManageClasses={onManageClasses}
            />

            <SchoolClassesSection
                classes={classes}
                selectedClassId={selectedClassId}
                onSelectClass={onSelectClass}
                onAddClass={onAddClass}
            />

            <SchoolSubscriptionCard
                subscription={subscription}
            />
        </section>
    );
}
