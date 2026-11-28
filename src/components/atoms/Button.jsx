import { Link } from 'react-router'

const variants = {
    primary: 'bg-primary text-white hover:bg-primary/90',
    outline: 'border border-primary text-primary hover:bg-primary/10',
    secondary: 'bg-secondary text-primary hover:bg-gold',
    lightOutline: 'border border-white/50 text-white hover:bg-white/10',
}
export default function Button({
    children,
    variant = 'primary',
    className = '',
    type = 'button',
    to,
    ...props
}) {
    const styles = `inline-flex min-h-11 items-center justify-center
    gap-2 rounded-xl px-5 py-2.5 font-body text-sm
    transition-colors disabled:cursor-not-allowed disabled:opacity-50
    ${variants[variant]} ${className}`

    if (to) {
        return (
            <Link to={to} className={styles} {...props}>
                {children}
            </Link>
        )
    }

    return (
        <button type={type} className={styles} {...props}>
            {children}
        </button>
    )
}