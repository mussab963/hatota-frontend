import { Star } from 'lucide-react'

export default function TestimonialCard({
    image,
    name,
    location,
    quote,
    rating = 5,
}) {
    return (
        <article className="relative flex h-full flex-col items-center gap-4 rounded-2xl border border-primary/15 bg-white px-6 pb-6 pt-12 text-center font-body shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-primary/20">

            <img
                src={image}
                alt={name}
                loading="lazy"
                className="absolute -top-9 size-18 rounded-full border-2 border-primary object-cover dark:border-secondary"
            />

            <div className="space-y-1">
                <h3 className="font-bold text-primary dark:text-white">
                    {name}
                </h3>

                <p className="text-sm text-primary/70 dark:text-white/70">
                    {location}
                </p>
            </div>

            <blockquote className="flex-1 text-sm leading-loose text-primary dark:text-white/90">
                {quote}
            </blockquote>

            <div
                className="flex gap-1 text-orange"
                aria-label={`التقييم ${rating} من 5`}
            >
                {Array.from({ length: 5 }, (_, index) => (
                    <Star
                        key={index}
                        size={18}
                        fill={index < rating ? 'currentColor' : 'none'}
                        aria-hidden="true"
                    />
                ))}
            </div>

        </article>
    )
}