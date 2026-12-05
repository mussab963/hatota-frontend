
import { useState } from "react";

import SchoolOverviewSection from "./sections/SchoolOverviewSection";
import SchoolValuesSection from "./sections/SchoolValuesSection";
import SchoolStoriesSection from "./sections/SchoolStoriesSection";
import SchoolPrivacySection from "./sections/SchoolPrivacySection";

import {
    school,
    schoolClasses,
    schoolSubscription,
} from "./data/schoolData";

import {
    schoolValues,
    weeklyValue,
} from "./data/schoolValues";

import {
    schoolStories,
    schoolStoryFilters,
} from "./data/schoolStories";

export default function SchoolsPage() {
    const [selectedClassId, setSelectedClassId] = useState(
        schoolClasses[0]?.id ?? null
    );

    return (
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 font-body sm:px-6 lg:space-y-12 lg:px-8 lg:py-8">
            <SchoolOverviewSection
                school={school}
                classes={schoolClasses}
                subscription={schoolSubscription}
                selectedClassId={selectedClassId}
                onSelectClass={setSelectedClassId}
            />

            <SchoolValuesSection
                values={schoolValues}
                weeklyValue={weeklyValue}
            />

            <SchoolStoriesSection
                stories={schoolStories}
                filters={schoolStoryFilters}
            />

            <SchoolPrivacySection />
        </div>
    );
}
