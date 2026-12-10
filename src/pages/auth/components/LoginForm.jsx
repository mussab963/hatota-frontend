import { useState } from 'react'
import { ArrowLeft, LoaderCircle } from 'lucide-react'
import Button from '../../../components/atoms/Button'
import FormField from '../../../components/molecules/FormField'
import PasswordField from './PasswordField'
import { useAuth } from '../../../hooks/useAuth'
import { forgotPassword } from '../../../services/authService'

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
    const [isResetting, setIsResetting] = useState(false)
    const [resetMessage, setResetMessage] = useState('')

    // Request password recovery
    async function handleForgotPassword(event) {
        if (isResetting || isSubmitting) return

        const emailInput = event.currentTarget.form
            ?.elements.namedItem('email')

        if (!emailInput || !emailInput.reportValidity()) return

        setMessage('')
        setResetMessage('')
        setIsResetting(true)

        try {
            await forgotPassword(emailInput.value.trim())

            setResetMessage(
                'تم استلام طلب الاستعادة. إذا كان البريد مرتبطاً بحساب مسجل، ستصلك تعليمات الاستعادة عند توفر خدمة البريد.'
            )
        } catch (error) {
            setMessage(
                error.response?.status === 429
                    ? 'محاولات كثيرة، يرجى المحاولة لاحقاً.'
                    : 'تعذر إرسال طلب الاستعادة، يرجى المحاولة مجدداً.'
            )
        } finally {
            setIsResetting(false)
        }
    }

    // Submit login credentials
    async function handleSubmit(event) {
        event.preventDefault()

        if (isSubmitting || isResetting) return

        const formData = new FormData(event.currentTarget)

        const email = String(
            formData.get('email') ?? ''
        ).trim()

        const password = String(
            formData.get('password') ?? ''
        )

        setMessage('')
        setResetMessage('')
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
            onChange={() => {
                setMessage('')
                setResetMessage('')
            }}
            aria-busy={isSubmitting || isResetting}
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
                        onClick={handleForgotPassword}
                        disabled={isResetting || isSubmitting}
                        className="cursor-pointer text-xs text-primary/60 transition-colors hover:text-primary dark:text-white/60 dark:hover:text-secondary"
                    >
                        {isResetting
                            ? 'جاري الإرسال...'
                            : 'نسيت كلمة المرور؟'}
                    </button>
                }
            />

            <label className="flex items-center gap-2 text-xs text-primary/70 dark:text-white/70">
                <input
                    type="checkbox"
                    name="rememberMe"
                    disabled
                    className="size-4 accent-primary dark:accent-secondary"
                />

                تذكر بياناتي في هذا المتصفح
            </label>

            <Button
                type="submit"
                variant="secondary"
                disabled={isSubmitting || isResetting}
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

            {resetMessage && (
                <p
                    role="status"
                    className="rounded-xl bg-teal/10 p-3 text-center text-xs leading-relaxed text-teal"
                >
                    {resetMessage}
                </p>
            )}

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