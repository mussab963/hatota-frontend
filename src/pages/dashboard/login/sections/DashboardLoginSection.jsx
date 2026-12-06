import { useState } from 'react'
import { Navigate } from 'react-router'
import {
  ShieldCheck,
  LogIn,
  LoaderCircle,
  Eye,
  EyeOff,
} from 'lucide-react'

import FormField from '../../../../components/molecules/FormField'
import { useAuth } from '../../../../hooks/useAuth'
import ForgotPasswordModal from '../components/ForgotPasswordModal'

function getLoginError(error) {
  switch (error.response?.status) {
    case 400:
      return 'يرجى التحقق من البيانات المدخلة.'
    case 401:
      return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
    case 403:
      return 'لا يمكنك تسجيل الدخول بهذا الحساب.'
    case 429:
      return 'محاولات كثيرة، يرجى المحاولة لاحقاً.'
    default:
      return 'تعذر تسجيل الدخول، يرجى المحاولة مجدداً.'
  }
}

export default function DashboardLoginSection() {
  const { user, signIn, signOut } = useAuth()

  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false)

  const isAdmin =
    user?.role === 'admin' && user?.isBanned === false

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    const formData = new FormData(event.currentTarget)

    const email = String(formData.get('email') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    setMessage('')
    setIsSubmitting(true)

    try {
      if (user) {
        await signOut()
      }

      const profile = await signIn({ email, password })

      if (profile.role !== 'admin' || profile.isBanned !== false) {
        setMessage('هذا الحساب لا يملك صلاحية الدخول إلى لوحة الإدارة.')
        await signOut()
      }
    } catch (error) {
      setMessage(getLoginError(error))
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isAdmin) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <main
      dir="rtl"
      className="grid min-h-dvh place-items-center
        bg-primary/5 p-4 text-primary
        dark:bg-[#191C30] dark:text-white"
    >
      <section
        className="w-full max-w-md space-y-6 rounded-3xl
          border border-primary/10 bg-white p-6 shadow-xl
          dark:border-white/10 dark:bg-white/5 sm:p-8"
      >
        <header className="space-y-3 text-center">
          <div
            className="mx-auto grid size-16 place-items-center
              rounded-2xl bg-secondary text-primary"
          >
            <ShieldCheck size={32} aria-hidden="true" />
          </div>

          <h1 className="font-display text-3xl">حدوتة</h1>

          <p className="text-sm opacity-60">
            لوحة إدارة المنصة
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          onChange={() => setMessage('')}
          aria-busy={isSubmitting}
          className="flex flex-col gap-5"
        >
          <h2 className="font-display text-xl">
            تسجيل الدخول
          </h2>

          {user && (
            <p className="text-sm opacity-70">
              أنت مسجل بحساب آخر. تسجيل دخول الإدارة
              سينهي الجلسة الحالية.
            </p>
          )}

          <FormField
            label="البريد الإلكتروني"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="username"
            maxLength={255}
            disabled={isSubmitting}
            required
          />

          <div className="relative">
            <FormField
              label="كلمة المرور"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              maxLength={72}
              disabled={isSubmitting}
              className="pe-12"
              required
            />

            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setShowPassword(previous => !previous)}
              aria-label={
                showPassword
                  ? 'إخفاء كلمة المرور'
                  : 'إظهار كلمة المرور'
              }
              className="absolute end-3 bottom-3 grid size-7
                cursor-pointer place-items-center rounded-md
                text-primary/60 hover:text-primary
                focus-visible:outline-2 focus-visible:outline-gold
                dark:text-white/60 dark:hover:text-white"
            >
              {showPassword ? (
                <EyeOff size={19} aria-hidden="true" />
              ) : (
                <Eye size={19} aria-hidden="true" />
              )}
            </button>
          </div>

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setIsForgotPasswordOpen(true)}
            aria-haspopup="dialog"
            className="-mt-2 self-end cursor-pointer text-xs
              text-primary hover:underline
              disabled:opacity-50 dark:text-secondary"
          >
            نسيت كلمة المرور؟
          </button>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-12 cursor-pointer items-center
              justify-center gap-2 rounded-xl bg-primary
              font-bold text-white transition-colors
              hover:bg-primary/90 disabled:cursor-not-allowed
              disabled:opacity-50 dark:bg-secondary
              dark:text-primary dark:hover:bg-secondary/80"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  size={18}
                  className="animate-spin motion-reduce:animate-none"
                  aria-hidden="true"
                />
                جارٍ تسجيل الدخول...
              </>
            ) : (
              <>
                <LogIn size={18} aria-hidden="true" />
                تسجيل الدخول
              </>
            )}
          </button>

          {message && (
            <p
              role="alert"
              className="rounded-xl bg-red-500/10 p-3 text-center
                text-xs text-red-600 dark:text-red-400"
            >
              {message}
            </p>
          )}
        </form>

        <footer
          className="border-t border-primary/10 pt-4 text-center
            text-xs opacity-60 dark:border-white/10"
        >
          الدخول مخصص لإدارة منصة حدوتة
        </footer>
      </section>

      {isForgotPasswordOpen && (
        <ForgotPasswordModal
          onClose={() => setIsForgotPasswordOpen(false)}
        />
      )}
    </main>
  )
}