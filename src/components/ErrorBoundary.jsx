
import { Component } from 'react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

export default class ErrorBoundary extends Component {
    constructor(props) {
        super(props)

        this.state = {
            hasError: false
        }
    }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    componentDidCatch(error, errorInfo) {
        if (import.meta.env.DEV) {
            console.error('React rendering error:', error, errorInfo)
        }
    }

    render() {
        if (!this.state.hasError) {
            return this.props.children
        }

        return (
            <main
                dir="rtl"
                className="flex min-h-svh items-center justify-center bg-slate-50 px-6 py-12 font-body dark:bg-[#191C30]"
            >
                <div className="mx-auto flex max-w-lg flex-col items-center text-center">

                    <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-gold/10">
                        <AlertTriangle
                            size={48}
                            className="text-gold"
                            aria-hidden="true"
                        />
                    </div>

                    <h1 className="mb-4 font-display text-3xl text-primary dark:text-secondary sm:text-4xl">
                        حدث خطأ غير متوقع!
                    </h1>

                    <p className="mb-8 leading-loose text-slate-600 dark:text-slate-300">
                        يبدو أن حكايتنا واجهت مشكلة صغيرة.
                        حاول إعادة تحميل الصفحة أو العودة إلى الرئيسية.
                    </p>

                    <div className="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">

                        <button
                            type="button"
                            onClick={() => window.location.reload()}
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-white transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-secondary dark:text-[#191C30]"
                        >
                            <RefreshCw size={18} aria-hidden="true" />
                            إعادة المحاولة
                        </button>

                        <a
                            href="/"
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-6 py-3 text-primary transition-colors hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 dark:border-secondary dark:text-secondary dark:hover:bg-secondary/10"
                        >
                            <Home size={18} aria-hidden="true" />
                            العودة إلى الرئيسية
                        </a>

                    </div>
                </div>
            </main>
        )
    }
}
