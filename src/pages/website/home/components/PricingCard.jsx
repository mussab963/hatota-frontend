import { Check } from 'lucide-react'
import Button from '../../../../components/atoms/Button'

export default function PricingCard({
    title,
    price,
    period,
    description,
    features,
    highlighted = false,
    onSelect,
}) {
    return (
        <article
            className={`flex h-full flex-col rounded-2xl border p-6 lg:min-h-[440px] font-body shadow-lg transition-colors duration-300 ${highlighted
                ? 'border-primary bg-primary text-white'
                : 'border-primary/15 bg-white text-primary dark:border-white/10 dark:bg-primary/20 dark:text-white'
                }`}
        >
            <h3 className="text-center text-lg font-bold">
                {title}
            </h3>

            <div className="mt-6 flex items-baseline gap-1">
                <span className="text-3xl font-bold">{price}</span>
                <span className="text-sm">ر.س {period}</span>
            </div>

            <p className="mt-3 text-sm leading-relaxed opacity-80">
                {description}
            </p>

            <hr className="my-6 border-current opacity-15" />

            <ul className="flex flex-1 flex-col gap-4">
                {features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-teal/25">
                            <Check size={13} aria-hidden="true" />
                        </span>

                        {feature}
                    </li>
                ))}
            </ul>

            <Button
                variant={highlighted ? 'secondary' : 'outline'}
                className={`mt-8 w-full ${!highlighted
                    ? 'dark:border-white/30 dark:text-white dark:hover:bg-white/10'
                    : ''
                    }`}
                onClick={onSelect}
                disabled={!onSelect}
            >
                {highlighted ? 'اشترك الآن' : 'اختر الباقة'}
            </Button>
        </article>
    )
}