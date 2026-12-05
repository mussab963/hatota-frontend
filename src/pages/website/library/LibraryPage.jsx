import LibraryOverviewSection from "./sections/LibraryOverviewSection";
import LibraryStoriesSection from "./sections/LibraryStoriesSection";

import {
    libraryUser,
    librarySubscription,
    libraryStats,
    libraryGift,
} from "./data/libraryData";

import { libraryStories } from "./data/libraryStories";
import LibraryBenefitsSection from "./sections/LibraryBenefitsSection";

export default function LibraryPage() {
    return (
        <div className="mx-auto w-full max-w-7xl space-y-10 px-4 py-6 font-body sm:px-6 lg:space-y-12 lg:px-8 lg:py-8">
            <LibraryOverviewSection
                user={libraryUser}
                subscription={librarySubscription}
                stats={libraryStats}
                gift={libraryGift}
            />

            <LibraryStoriesSection
                stories={libraryStories}
            />
            <LibraryBenefitsSection
                remainingStories={librarySubscription.remainingStories}
            />
        </div>
    );
}
