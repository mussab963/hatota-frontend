
import { Link } from 'react-router'
import logo from '../../../assets/images/auth/hatota-logo-transparent.svg'

export default function AuthHeader() {
    return (
        <header className="flex items-center justify-center gap-3 text-white">

            <Link
                to="/"
                aria-label="العودة إلى الصفحة الرئيسية"
                className="shrink-0 transition-transform duration-300 hover:scale-105"
            >
                <img
                    src={logo}
                    alt="حتوتة"
                    className="h-10 w-auto object-contain sm:h-12"
                />
            </Link>

            <div className="min-w-0 space-y-1 text-right">
                <h1 className="font-display text-xl leading-tight sm:text-2xl">
                    أهلاً بك في حتوتة
                </h1>

                <p className="text-xs leading-relaxed text-white/80">
                    عالم من الحكايات المخصصة لطفلك، ولحظات جميلة تجمع العائلة
                </p>
            </div>

        </header>
    )
}
