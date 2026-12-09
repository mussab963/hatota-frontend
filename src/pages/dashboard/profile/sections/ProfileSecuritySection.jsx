import { useState } from 'react'
import { LockKeyhole } from 'lucide-react'
import FormField from '../../../../components/molecules/FormField'

const passwordFields = [
  {
    name: 'currentPassword',
    label: 'كلمة المرور الحالية',
    autoComplete: 'current-password',
  },
  {
    name: 'newPassword',
    label: 'كلمة المرور الجديدة',
    autoComplete: 'new-password',
  },
  {
    name: 'confirmPassword',
    label: 'تأكيد كلمة المرور',
    autoComplete: 'new-password',
  },
]

const initialValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

export default function ProfileSecuritySection() {
  const [values, setValues] = useState(initialValues)
  const [message, setMessage] = useState('')

  const passwordsMatch =
    values.newPassword === values.confirmPassword

  const isComplete = Object.values(values).every(Boolean)

  const handleChange = ({ target: { name, value } }) => {
    setValues(prev => ({ ...prev, [name]: value }))
    setMessage('')
  }

  const handleSubmit = event => {
    event.preventDefault()
    if (!isComplete || !passwordsMatch) return

    setMessage('تغيير كلمة المرور غير متاح قبل الربط بالخادم.')
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-primary/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
      <header className="flex items-center gap-3">
        <LockKeyhole size={22} aria-hidden="true" />
        <h2 className="font-display text-lg">تغيير كلمة المرور</h2>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {passwordFields.map(field => (
          <FormField
            key={field.name}
            {...field}
            type="password"
            value={values[field.name]}
            onChange={handleChange}
            error={
              field.name === 'confirmPassword' &&
              values.confirmPassword &&
              !passwordsMatch
                ? 'كلمتا المرور غير متطابقتين'
                : undefined
            }
            required
          />
        ))}

        <button
          type="submit"
          disabled={!isComplete || !passwordsMatch}
          className="min-h-11 cursor-pointer rounded-xl bg-primary px-5 text-sm text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-secondary dark:text-primary"
        >
          حفظ كلمة المرور
        </button>

        {message && (
          <p role="status" className="text-xs opacity-70">
            {message}
          </p>
        )}
      </form>
    </section>
  )
}