import { useState } from 'react'
import { ShieldCheck, LogIn } from 'lucide-react'
import FormField from '../../../../components/molecules/FormField'

const initialValues = {
  email: '',
  password: '',
}

export default function DashboardLoginSection({ onLogin }) {
  const [values, setValues] = useState(initialValues)

  const handleChange = ({ target: { name, value } }) =>
    setValues(prev => ({ ...prev, [name]: value }))

  const handleSubmit = event => {
    event.preventDefault()
    onLogin?.(values)
  }

  return (
    <main
      dir="rtl"
      className="grid min-h-dvh place-items-center bg-primary/5 p-4 text-primary dark:bg-[#191C30] dark:text-white"
    >
      <section className="w-full max-w-md space-y-6 rounded-3xl border border-primary/10 bg-white p-6 shadow-xl dark:border-white/10 dark:bg-white/5 sm:p-8">

        <header className="space-y-3 text-center">
          <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-secondary text-primary">
            <ShieldCheck size={32} />
          </div>

          <h1 className="font-display text-3xl">حدوتة</h1>
          <p className="text-sm opacity-60">لوحة إدارة المنصة</p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <h2 className="font-display text-xl">تسجيل الدخول</h2>

          <FormField
            label="البريد الإلكتروني"
            name="email"
            type="email"
            dir="ltr"
            autoComplete="username"
            value={values.email}
            onChange={handleChange}
            required
          />

          <FormField
            label="كلمة المرور"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            disabled={!onLogin}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary font-bold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-secondary dark:text-primary"
          >
            <LogIn size={18} />
            تسجيل الدخول
          </button>
        </form>

        <footer className="border-t border-primary/10 pt-4 text-center text-xs opacity-60 dark:border-white/10">
          الدخول مخصص لإدارة منصة حدوتة
        </footer>
      </section>
    </main>
  )
}