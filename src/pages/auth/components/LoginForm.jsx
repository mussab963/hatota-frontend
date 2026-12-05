import { useState } from 'react'
import { ArrowLeft, LoaderCircle } from 'lucide-react'
import Button from '../../../components/atoms/Button'
import FormField from '../../../components/molecules/FormField'
import PasswordField from './PasswordField'
import { useAuth } from '../../../hooks/useAuth'

function getLoginError(error) {
    const status = error.response?.status

    if (status === 401) {
        return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
    }

    if (status === 403) {
        return 'لا يمكنك تسجيل الدخول إلى هذا الحساب حالياً.'
    }

    if (status === 429) {
        return 'محاولات كثيرة، يرجى المحاولة لاحقاً.'
    }

    if (status === 400) {
        return 'يرجى التحقق من البيانات المدخلة.'
    }

    if (!error.response) {
        return 'تعذر إتمام تسجيل الدخول. يرجى المحاولة مجدداً.'
    }

    return 'حدث خطأ أثناء تسجيل الدخول، يرجى المحاولة مجدداً.'
}

export default function LoginForm() {
    const { signIn } = useAuth()

    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (isSubmitting) return

        const formData = new FormData(event.currentTarget)

        const email = String(
            formData.get('email') ?? ''
        ).trim()

        const password = String(
            formData.get('password') ?? ''
        )

        setMessage('')
        setIsSubmitting(true)

        try {
            await signIn({ email, password })
        } catch (error) {
            setMessage(getLoginError(error))
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            onChange={() => setMessage('')}
            aria-busy={isSubmitting}
            className="space-y-4"
        >
            <FormField
                label="البريد الإلكتروني"
                name="email"
                type="email"
                dir="ltr"
                placeholder="sara@example.com"
                autoComplete="email"
                maxLength={255}
                required
            />

            <PasswordField
                name="password"
                autoComplete="current-password"
                maxLength={72}
                required
                action={
                    <button
                        type="button"
                        disabled
                        className="text-xs text-primary/60 disabled:cursor-not-allowed dark:text-white/60"
                    >
                        نسيت كلمة المرور؟
                    </button>
                }
            />

            <label className="flex items-center gap-2 text-xs text-primary/70 dark:text-white/70">
                <input
                    type="checkbox"
                    name="rememberMe"
                    disabled
                    className="size-4 accent-primary disabled:cursor-not-allowed dark:accent-secondary"
                />

                تذكر بياناتي في هذا المتصفح
            </label>

            <Button
                type="submit"
                variant="secondary"
                disabled={isSubmitting}
                className="w-full rounded-full shadow-md"
            >
                {isSubmitting ? (
                    <>
                        جاري تسجيل الدخول...
                        <LoaderCircle
                            size={18}
                            className="animate-spin motion-reduce:animate-none"
                            aria-hidden="true"
                        />
                    </>
                ) : (
                    <>
                        تسجيل الدخول ومتابعة الحكايات
                        <ArrowLeft
                            size={18}
                            aria-hidden="true"
                        />
                    </>
                )}
            </Button>

            {message && (
                <p
                    role="alert"
                    className="rounded-xl bg-red-500/10 p-3 text-center text-xs leading-relaxed text-red-600 dark:text-red-400"
                >
                    {message}
                </p>
            )}
        </form>
    )
}
