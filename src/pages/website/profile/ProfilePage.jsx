import ProfileOverviewSection from './sections/ProfileOverviewSection'
import ProfilePrivacySection from './sections/ProfilePrivacySection';
import ProfilePrivacySettingsSection from './sections/ProfilePrivacySettingsSection';
import ProfileQRSection from './sections/ProfileQRSection';

const account = {
    name: 'سارة العتيبي (أم ريان ومريم)',
    email: 'sara.alotaibi@example.com',
    phone: '+966 50 ••• ••89',
    plan: 'حساب عائلي نشط • باقة النجوم السنوية',
    isVerified: true,
    image: null,
}

const childrenProfiles = [
    { id: 1, name: 'ريان', age: 5 },
    { id: 2, name: 'مريم', age: 6 },
]

export default function ProfilePage() {
    return (
        <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:py-8">

            <ProfileOverviewSection
                remainingStories={14}
                account={account}
                childrenProfiles={childrenProfiles}
            />
            <ProfilePrivacySection />
            <ProfilePrivacySettingsSection />
            <ProfileQRSection />
        </div>
    )
}
