import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { ArrowLeft, LoaderCircle } from 'lucide-react'
import Button from '../../../components/atoms/Button'
import FormField from '../../../components/molecules/FormField'
import PasswordField from './PasswordField'
import { register } from '../../../services/authService'

const accountRoles = {
    PARENT: 'parent',
    SCHOOL_ADMIN: 'school_admin',
}

function getRegisterError(error) {
    const status = error.response?.status

    if (status === 409) {
        return 'البريد الإلكتروني مستخدم مسبقاً.'
    }

    if (status === 400) {
        return 'يرجى التحقق من صحة البيانات المدخلة.'
    }

    if (status === 429) {
        return 'محاولات كثيرة، يرجى المحاولة لاحقاً.'
    }

    if (!error.response) {
        return 'تعذر إتمام إنشاء الحساب. يرجى التحقق من الاتصال والمحاولة مجدداً.'
    }

    return 'تعذر إنشاء الحساب حالياً، يرجى المحاولة مجدداً.'
}

export default function RegisterForm({ accountType }) {
    const navigate = useNavigate()
    const location = useLocation()

    const [message, setMessage] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (isSubmitting) return

        const formData = new FormData(event.currentTarget)

        const name = String(
            formData.get('name') ?? ''
        ).trim()

        const email = String(
            formData.get('email') ?? ''
        ).trim()

        const password = String(
            formData.get('password') ?? ''
        )

        const confirmPassword = String(
            formData.get('confirmPassword') ?? ''
        )

        const role = accountRoles[accountType]

        setMessage('')

        if (name.length < 2 || name.length > 100) {
            setMessage('يرجى إدخال اسم صحيح.')
            return
        }

        if (
            password.length < 8 ||
            password.length > 72 ||
            !/[A-Za-z]/.test(password) ||
            !/[0-9]/.test(password)
        ) {
            setMessage(
                'يجب أن تتكون كلمة المرور من 8 إلى 72 محرفاً، وتتضمن حرفاً إنجليزياً ورقماً على الأقل.'
            )
            return
        }

        if (password !== confirmPassword) {
            setMessage('كلمتا المرور غير متطابقتين.')
            return
        }

        if (!role) {
            setMessage('يرجى اختيار نوع الحساب.')
            return
        }

        setIsSubmitting(true)

        try {
            await register({
                name,
                email,
                password,
                role,
                locale: 'ar',
            })

            navigate('/login', {
                replace: true,
                state: {
                    from: location.state?.from,
                },
            })
        } catch (error) {
            setMessage(getRegisterError(error))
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
                label="الاسم الكامل"
                name="name"
                type="text"
                placeholder="أدخل اسمك الكامل"
                autoComplete="name"
                minLength={2}
                maxLength={100}
                required
            />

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
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
            />

            <PasswordField
                label="تأكيد كلمة المرور"
                name="confirmPassword"
                autoComplete="new-password"
                minLength={8}
                maxLength={72}
                required
            />

            <Button
                type="submit"
                variant="secondary"
                disabled={isSubmitting}
                className="w-full rounded-full shadow-md"
            >
                {isSubmitting ? (
                    <>
                        جاري إنشاء الحساب...
                        <LoaderCircle
                            size={18}
                            className="animate-spin motion-reduce:animate-none"
                            aria-hidden="true"
                        />
                    </>
                ) : (
                    <>
                        إنشاء حساب وبدء المغامرة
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
