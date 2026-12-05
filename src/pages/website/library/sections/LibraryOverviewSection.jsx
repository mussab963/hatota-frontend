import LibraryHeader from "../components/LibraryHeader";
import LibrarySubscriptionCard from "../components/LibrarySubscriptionCard";

export default function LibraryOverviewSection({
    user,
    subscription,
    stats,
    gift,
    onManageSubscription,
    onUpgradePlan,
}) {
    return (
        <section className="space-y-5 font-body">
            <LibraryHeader user={user} />

            <LibrarySubscriptionCard
                subscription={subscription}
                stats={stats}
                gift={gift}
                onManageSubscription={onManageSubscription}
                onUpgradePlan={onUpgradePlan}
            />
        </section>
    );
}
