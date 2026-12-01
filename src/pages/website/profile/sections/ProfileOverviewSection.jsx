
import MagicStars from '../../../../components/atoms/MagicStars'
import ProfileAccountCard from '../components/ProfileAccountCard'

const overviewStars = [
    { top: '20%', left: '20%', size: 14, delay: 0 },
    { top: '65%', left: '25%', size: 10, delay: 1.5 },
    { top: '35%', left: '32%', size: 16, delay: 2.5 },
]

export default function ProfileOverviewSection({
    remainingStories,
    account,
    childrenProfiles,
}) {
    return (
        <section className="space-y-4">

            <div className="relative isolate flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

                <MagicStars
                    stars={overviewStars}
                    className="hidden xl:block"
                />

                <div className="relative z-10 space-y-2">

                    <h1 className="font-body text-2xl font-semibold leading-none text-primary dark:text-white md:text-[32px]">
                        إعدادات الحساب وخصوصية الطفل
                    </h1>

                    <p className="font-body text-sm leading-7 text-primary/80 dark:text-white/80 md:text-base">
                        إدارة بياناتك العائلية، مفاتيح الأمان والخصوصية الصارمة،
                        والوصول الفوري والآمن لقصص أبطالك الصغار.
                    </p>

                </div>

                <div className="relative z-10 w-fit shrink-0 space-y-1 rounded-2xl bg-secondary px-4 py-2 text-center text-primary">

                    <p className="font-body text-xs">
                        رصيد الحكايات المتوفر
                    </p>

                    <p className="font-body text-base">
                        {remainingStories} قصة سحرية
                    </p>

                </div>

            </div>

            <ProfileAccountCard
                account={account}
                childrenProfiles={childrenProfiles}
            />

        </section>
    )
}
