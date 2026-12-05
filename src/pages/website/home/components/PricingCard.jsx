import { Check, X } from 'lucide-react'
import Button from '../../../../components/atoms/Button'

export default function PricingCard({
    title,
    price,
    currency,
    period,
    description,
    features = [],
    highlighted = false,
    buttonText,
    appearance = 'home',
    onSelect,
}) {
    const isSubscription = appearance === 'subscription'

    return (
        <article
            className={`flex h-full flex-col rounded-2xl border p-6 font-body shadow-lg motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 dark:hover:shadow-black/30 lg:min-h-[440px] ${highlighted
                ? 'border-primary bg-primary text-white'
                : 'border-primary/15 bg-white text-primary dark:border-white/10 dark:bg-primary/20 dark:text-white'
                }`}
        >
            <h3 className="text-center text-lg font-bold">
                {title}
            </h3>

            <div className={`mt-6 flex flex-wrap items-baseline gap-1 ${isSubscription ? 'order-2' : ''
                }`}>
                <span className="text-3xl font-bold">
                    {price}
                </span>

                {currency && (
                    <span className="text-sm">{currency}</span>
                )}

                {period && (
                    <span className="text-xs opacity-80">
                        {period}
                    </span>
                )}
            </div>

            <p className={`text-sm leading-7 opacity-80 ${isSubscription
                ? 'order-1 mt-6 text-center'
                : 'mt-3'
                }`}>
                {description}
            </p>

            {!isSubscription && (
                <hr className="my-6 border-current opacity-15" />
            )}

            {/* Support available and unavailable features */}
            <ul className={`flex flex-1 flex-col gap-4 ${isSubscription ? 'order-3 mt-8' : ''
                }`}>
                {features.map((feature, index) => {
                    const text = typeof feature === 'string'
                        ? feature
                        : feature.text

                    const available = typeof feature === 'string'
                        || feature.available !== false

                    const Icon = available ? Check : X

                    return (
                        <li
                            key={index}
                            className={`flex items-center gap-2 text-sm ${available ? '' : 'opacity-40'
                                }`}
                        >
                            <span className={`flex size-5 shrink-0 items-center justify-center rounded-full ${isSubscription
                                ? highlighted
                                    ? 'border border-secondary text-secondary'
                                    : 'border border-orange text-orange'
                                : 'bg-teal/25'
                                }`}>
                                <Icon size={13} aria-hidden="true" />
                            </span>

                            {text}
                        </li>
                    )
                })}
            </ul>

            <Button
                variant={highlighted ? 'secondary' : 'outline'}
                className={`mt-8 w-full ${isSubscription ? 'order-4 rounded-full!' : ''
                    } ${!highlighted
                        ? 'dark:border-white/30 dark:text-white'
                        : ''
                    } ${isSubscription && !highlighted
                        ? 'border-0! bg-[#EEEFF7] dark:bg-white/10'
                        : ''
                    }`}
                onClick={onSelect}
                disabled={!onSelect}
            >
                {buttonText || (
                    highlighted ? 'اشترك الآن' : 'اختر الباقة'
                )}
            </Button>
        </article>
    )
}