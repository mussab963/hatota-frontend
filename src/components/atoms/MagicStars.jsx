
const defaultStars = [
    { top: '12%', left: '10%', size: 18, delay: 0 },
    { top: '22%', left: '85%', size: 24, delay: 1.5 },
    { top: '65%', left: '8%', size: 12, delay: 2.5 },
    { top: '90%', left: '92%', size: 20, delay: 0.8 },
    { top: '8%', left: '60%', size: 10, delay: 3 },
    { top: '92%', left: '35%', size: 14, delay: 2 },
]

export default function MagicStars({ stars = defaultStars, className = '' }) {
    return (
        <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
        >
            {stars.map((star, index) => (
                <span
                    key={index}
                    className="magic-star absolute text-gold dark:text-secondary"
                    style={{
                        top: star.top,
                        left: star.left,
                        fontSize: star.size,
                        animationDelay: `${star.delay}s`,
                    }}
                >
                    ✦
                </span>
            ))}
        </div>
    )
}
