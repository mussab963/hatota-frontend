import { useState } from 'react'
import { X, LoaderCircle, Mail } from 'lucide-react'

import FormField from '../../../../components/molecules/FormField'
import { forgotPassword } from '../../../../services/authService'

export default function ForgotPasswordModal({ onClose }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitting) return

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '').trim()

    setIsSubmitting(true)
    setError('')

    try {
      await forgotPassword(email)
      setSuccess(true)
    } catch (error) {
      setError(
        error.response?.status === 429
          ? 'محاولات كثيرة، يرجى المحاولة لاحقاً.'
          : 'تعذر إرسال الطلب، يرجى المحاولة مجدداً.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <dialog
      ref={element => {
        if (element && !element.open) {
          element.showModal()
        }
      }}
      onCancel={event => {
        event.preventDefault()
        if (!isSubmitting) onClose()
      }}
      aria-labelledby="forgot-password-title"
      dir="rtl"
      className="fixed inset-0 m-auto max-h-[85dvh]
        w-[calc(100%-2rem)] max-w-md overflow-y-auto
        rounded-2xl bg-white p-6 text-primary shadow-xl
        backdrop:bg-black/50 dark:bg-[#191C30] dark:text-white"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="forgot-password-title"
          className="font-display text-xl"
        >
          استعادة كلمة المرور
        </h2>

        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="إغلاق النافذة"
          className="grid size-9 cursor-pointer place-items-center
            rounded-full bg-primary/5 hover:bg-primary/10
            disabled:opacity-50 dark:bg-white/10"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {success ? (
        <div className="mt-6 flex flex-col gap-5">
          <p
            role="status"
            className="rounded-xl bg-teal/10 p-4 text-sm
              leading-loose text-teal-700 dark:text-teal-300"
          >
            إذا كان البريد الإلكتروني مرتبطاً بحساب مسجل،
            فسيتم إرسال رابط استعادة كلمة المرور إليه.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-primary
              px-4 py-3 text-sm text-white
              dark:bg-secondary dark:text-primary"
          >
            العودة لتسجيل الدخول
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          aria-busy={isSubmitting}
          className="mt-6 flex flex-col gap-5"
        >
          <p className="text-sm leading-loose opacity-60">
            أدخل بريدك الإلكتروني لاستلام رابط إعادة تعيين كلمة المرور.
          </p>

          <FormField
            label="البريد الإلكتروني"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            maxLength={255}
            disabled={isSubmitting}
            required
          />

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-500/10 p-3 text-xs
                text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex min-h-12 cursor-pointer items-center
              justify-center gap-2 rounded-xl bg-primary
              text-sm font-bold text-white hover:bg-primary/90
              disabled:cursor-not-allowed disabled:opacity-50
              dark:bg-secondary dark:text-primary
              dark:hover:bg-secondary/80"
          >
            {isSubmitting ? (
              <LoaderCircle
                size={18}
                className="animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Mail size={18} aria-hidden="true" />
            )}

            {isSubmitting ? 'جارٍ الإرسال...' : 'إرسال رابط الاستعادة'}
          </button>
        </form>
      )}
    </dialog>
  )
}