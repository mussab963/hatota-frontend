
import { Link } from 'react-router'
import { ShieldCheck, LockKeyhole, Heart } from 'lucide-react'
import logo from '../../assets/images/logo.svg'

const footerGroups = [
    {
        title: 'المنصة',
        links: [
            { label: 'صانع القصص السحري', to: '/create-story' },
            { label: 'المكتبة الصوتية', to: '/library' },
            { label: 'باقات العائلات والاشتراكات' },
            { label: 'بطاقات الهدايا' },
        ],
    },
    {
        title: 'الشراكات والتعليم',
        links: [
            { label: 'برامج المدارس' },
            { label: 'حلول رياض الأطفال' },
            { label: 'دليل أولياء الأمور' },
            { label: 'الأثر التربوي' },
        ],
    },
    {
        title: 'الدعم والسلامة',
        links: [
            { label: 'سياسة حماية الطفل' },
            { label: 'شروط الخدمة والخصوصية' },
            { label: 'الأسئلة الشائعة' },
            { label: 'تواصل معنا' },
        ],
    },
]

function FooterColumn({ title, links }) {
    return (
        <nav aria-label={title}>
            <h3 className="mb-5 font-display text-lg text-white">
                {title}
            </h3>

            <ul className="space-y-4 text-sm text-white/60">
                {links.map(({ label, to }) => (
                    <li key={label}>
                        {to ? (
                            <Link
                                to={to}
                                className="transition-colors hover:text-white"
                            >
                                {label}
                            </Link>
                        ) : (
                            <span>{label}</span>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default function Footer() {
    return (
        <footer className="bg-primary font-body text-white" dir="rtl">            <div className="mx-auto max-w-7xl px-6 pb-10 pt-12 sm:px-10 lg:px-12 lg:pt-16">

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">

                <div>
                    <Link to="/" className="mb-5 flex items-center gap-3">
                        <img
                            src={logo}
                            alt="حتوتة"
                            className="size-9 object-contain"
                        />
                        <h2 className="font-display text-2xl font-bold leading-8 tracking-normal">
                            منصة حتوتة
                        </h2>
                    </Link>

                    <p className="text-sm leading-7 text-white/60">
                        نجمع سحر أدب الطفولة بأحدث تقنيات الذكاء الاصطناعي
                        لنسج حكايات صوتية وبصرية مصممة خصيصاً لطفلك،
                        لتعزيز الخيال وغرس القيم وتجربة نوم هانئة وهادفة.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                        <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs">
                            <ShieldCheck size={15} className="text-secondary" />
                            محتوى آمن للأطفال 100%
                        </span>

                        <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-xs">
                            <LockKeyhole size={15} className="text-secondary" />
                            حماية وخصوصية عالية
                        </span>
                    </div>
                </div>

                {footerGroups.map((group) => (
                    <FooterColumn key={group.title} {...group} />
                ))}

            </div>

            <div className="mt-16 flex flex-col items-center justify-between gap-4 text-center text-sm text-white/50 md:flex-row md:text-start">

                <p>
                    © 2025 منصة حتوتة لقصص الأطفال بالذكاء الاصطناعي.
                    جميع الحقوق محفوظة.
                </p>

                <p className="flex items-center gap-2">
                    <Heart size={16} className="text-secondary" />
                    صنعت بحب لعالم الطفولة العربي
                </p>

            </div>

        </div>
        </footer>
    )
}
