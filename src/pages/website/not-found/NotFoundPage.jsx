
import { Link } from 'react-router'
import { Home, BookOpen, Sparkles } from 'lucide-react'
import MagicStars from '../../../components/atoms/MagicStars'

export default function NotFoundPage() {
    return (
        <section
            aria-labelledby="not-found-title"
            className="relative isolate flex min-h-[60svh] items-center justify-center overflow-hidden px-6 py-16 font-body"
        >
            <MagicStars />

            <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">

                {/* Error illustration */}
                <div
                    aria-hidden="true"
                    className="relative mb-8"
                >
                    <Sparkles className="absolute -right-5 -top-3 size-8 text-gold" />

                    <span
                        dir="ltr"
                        className="font-display text-8xl leading-none text-primary dark:text-secondary sm:text-9xl"
                    >
                        404
                    </span>

                    <BookOpen className="absolute -bottom-3 -left-5 size-9 -rotate-12 text-teal" />
                </div>

                {/* Error message */}
                <h1
                    id="not-found-title"
                    className="mb-4 font-display text-3xl text-primary dark:text-secondary sm:text-5xl"
                >
                    يبدو أننا تهنا بين الحكايات!
                </h1>

                <p className="mb-8 max-w-md text-base leading-loose text-slate-600 dark:text-slate-300 sm:text-lg">
                    الصفحة التي تبحث عنها ليست هنا، لكن لا تقلق،
                    فما زال هناك الكثير من الحكايات الجميلة
                    بانتظارك.
                </p>

                {/* Navigation */}
                <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-3 text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary dark:bg-secondary dark:text-[#191C30] dark:hover:bg-secondary/90 dark:focus-visible:outline-secondary"
                >
                    <Home size={20} aria-hidden="true" />
                    العودة إلى الرئيسية
                </Link>

            </div>
        </section>
    )
}
