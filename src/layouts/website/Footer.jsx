import { Link } from 'react-router'
import MagicStars from '../../components/atoms/MagicStars'
import logo from '../../assets/images/logo-footer.svg'
import { Send } from 'lucide-react'

const footerStars = [
    { top: '9%', left: '10%', size: 14, delay: 0 },
    { top: '8%', left: '34%', size: 10, delay: 1.5 },
    { top: '9%', left: '65%', size: 14, delay: 2.5 },
    { top: '48%', left: '4%', size: 12, delay: 0.8 },
    { top: '88%', left: '22%', size: 14, delay: 3 },
    { top: '90%', left: '82%', size: 12, delay: 2 },
]

const footerGroups = [
    {
        title: 'المنصة',
        links: [
            { label: 'صانع القصص السحري', to: '/create-story' },
            { label: 'المكتبة الصوتية', to: '/library' },
            { label: 'باقات العائلات والاشتراكات', to: '/subscriptions-gifts#family' },
            { label: 'بطاقات الهدايا', to: '/subscriptions-gifts#gifts' },
        ],
    },
    {
        title: 'الشراكات والتعليم',
        links: [
            { label: 'برامج المدارس', to: '/schools' },
            { label: 'حلول رياض الأطفال', to: '/schools' },
            { label: 'دليل أولياء الأمور' },
            { label: 'الأثر التربوي' },
        ],
    },
    {
        title: 'الدعم والسلامة',
        links: [
            { label: 'سياسة حماية الطفل' },
            { label: 'شروط الخدمة والخصوصية' },
            { label: 'الأسئلة الشائعة', to: '/#faq' },
            { label: 'تواصل معنا' },
        ],
    },
]

function XLogo({ size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zM17.61 20.644h2.039L6.488 3.24H4.3z" />
        </svg>
    )
}

function Facebook({ size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M14 21v-8h3l.5-3H14V8c0-1 .5-1.5 1.5-1.5H18V3.8c-.5-.1-1.5-.3-3-.3-3 0-5 1.8-5 5V10H7v3h3v8z" />
        </svg>
    )
}

function Instagram({ size = 18 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
        >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    )
}

const socialIcons = [
    {
        label: 'X',
        icon: XLogo,
        color: 'bg-black',
    },
    {
        label: 'Telegram',
        icon: Send,
        color: 'bg-[#229ED9]',
    },
    {
        label: 'Instagram',
        icon: Instagram,
        color: 'bg-linear-to-tr from-[#F9CE34] via-[#EE2A7B] to-[#6228D7]',
    },
    {
        label: 'Facebook',
        icon: Facebook,
        color: 'bg-[#1877F2]',
    },
]

function FooterColumn({ title, links }) {
    const linkClassName = `
        relative inline-block cursor-pointer
        transition-all duration-300 ease-out
        hover:-translate-x-1 hover:text-secondary
        after:absolute after:-bottom-1 after:end-0
        after:h-px after:w-full after:origin-right
        after:scale-x-0 after:bg-secondary
        after:transition-transform after:duration-300
        hover:after:scale-x-100
        motion-reduce:transition-none
        motion-reduce:hover:translate-x-0
        motion-reduce:after:transition-none
    `

    return (
        <nav aria-label={title}>
            <h3 className="mb-5 font-display text-lg text-white">
                {title}
            </h3>

            <ul className="space-y-4 text-sm text-white/90">
                {links.map(({ label, to }) => (
                    <li key={label}>
                        {to ? (
                            <Link to={to} className={linkClassName}>
                                {label}
                            </Link>
                        ) : (
                            <span className={linkClassName}>
                                {label}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default function Footer() {
    return (
        <footer

            dir="rtl"
            className="relative isolate w-full overflow-hidden rounded-t-3xl bg-primary font-body text-white lg:rounded-t-[3rem]"
        >
            <MagicStars
                stars={footerStars}
                className="hidden lg:block"
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-12 lg:py-16">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_1fr]">

                    <div>
                        <Link to="/" className="mb-5 flex items-center gap-3">
                            <img
                                src={logo}
                                alt="حتوتة"
                                className="h-20 w-auto shrink-0 object-contain"
                            />

                            <h2 className="font-display text-2xl font-bold leading-8">
                                منصة حتوتة
                            </h2>
                        </Link>

                        <p className="text-sm leading-7 text-white/90">
                            نجمع سحر أدب الطفولة بأحدث تقنيات الذكاء الاصطناعي
                            لنسج حكايات صوتية وبصرية مصممة خصيصاً لطفلك،
                            لتعزيز الخيال وغرس القيم وتجربة نوم هانئة وهادفة.
                        </p>

                        <p className="mt-5 text-xs text-white/90">
                            محتوى آمن للأطفال 100% | حماية وخصوصية عالية
                        </p>


                        <div className="mt-5 flex flex-wrap gap-3">
                            {socialIcons.map(({ label, icon: Icon, color }) => (
                                <span
                                    key={label}
                                    role="img"
                                    aria-label={label}
                                    className="group relative isolate flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-md bg-white/95 text-primary transition-all duration-300 ease-out hover:text-white hover:shadow-lg motion-safe:hover:-translate-y-1 motion-safe:hover:scale-105 motion-reduce:transition-none"
                                >
                                    <span
                                        aria-hidden="true"
                                        className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none ${color}`}
                                    />

                                    <span className="relative z-10 flex items-center justify-center">
                                        <Icon size={18} strokeWidth={1.6} />
                                    </span>
                                </span>
                            ))}
                        </div>

                    </div>

                    {footerGroups.map((group) => (
                        <FooterColumn key={group.title} {...group} />
                    ))}

                </div>

                <div className="mt-8 text-center text-xs leading-6 text-white/90">
                    <p>
                        © 2025 منصة حتوتة لقصص الأطفال بالذكاء الاصطناعي.
                        جميع الحقوق محفوظة.
                    </p>
                </div>

            </div>
        </footer>
    )
}
