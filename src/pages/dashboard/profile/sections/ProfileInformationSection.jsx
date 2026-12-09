import { useState } from 'react'
import { UserRound, Save, LoaderCircle } from 'lucide-react'
import FormField from '../../../../components/molecules/FormField'
import { useAuth } from '../../../../hooks/useAuth'

const roleLabels = {
    admin: 'مدير النظام',
    parent: 'ولي أمر',
    school_admin: 'مدير مدرسة',
    narrator: 'راوي',
    editor: 'محرر',
}

export default function ProfileInformationSection() {
    const { user, updateProfile } = useAuth()

    const [values, setValues] = useState(() => ({
        name: user?.name ?? '',
        phone: user?.phone ?? '',
        locale: user?.locale ?? 'ar',
    }))

    const [isSaving, setIsSaving] = useState(false)
    const [message, setMessage] = useState('')
    const [isError, setIsError] = useState(false)

    const handleChange = ({ target: { name, value } }) => {
        setValues(prev => ({
            ...prev,
            [name]: value,
        }))

        setMessage('')
    }

    async function handleSubmit(event) {
        event.preventDefault()

        if (isSaving) return

        const name = values.name.trim()
        const phone = values.phone.trim()

        if (!name) {
            setMessage('يرجى إدخال الاسم الكامل.')
            setIsError(true)
            return
        }

        setIsSaving(true)
        setMessage('')
        setIsError(false)

        try {
            const updatedUser = await updateProfile({
                name,
                phone: phone || null,
                locale: values.locale,
            })

            setValues({
                name: updatedUser.name ?? '',
                phone: updatedUser.phone ?? '',
                locale: updatedUser.locale ?? 'ar',
            })

            setMessage('تم تحديث المعلومات الشخصية بنجاح.')
        } catch (error) {
            setIsError(true)

            setMessage(
                error.code === 'PROFILE_REFRESH_FAILED'
                    ? 'تم حفظ التعديلات، لكن تعذر تحديث البيانات المعروضة.'
                    : error.response?.data?.message ||
                      'تعذر تحديث المعلومات، يرجى المحاولة مجدداً.'
            )
        } finally {
            setIsSaving(false)
        }
    }

    if (!user) {
        return (
            <section className="rounded-2xl border border-primary/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">
                <p className="text-sm opacity-60">
                    تعذر تحميل بيانات المستخدم.
                </p>
            </section>
        )
    }

    return (
        <section className="flex flex-col gap-6 rounded-2xl border border-primary/10 bg-white p-6 dark:border-white/10 dark:bg-white/5">

            <h2 className="font-display text-lg">
                المعلومات الشخصية
            </h2>

            <div className="flex items-center gap-4">

                <div className="grid size-20 shrink-0 place-items-center rounded-full bg-primary/10 text-primary dark:bg-secondary/10 dark:text-secondary">
                    <UserRound size={36} aria-hidden="true" />
                </div>

                <div>
                    <h3 className="font-display text-lg">
                        {user.name}
                    </h3>

                    <p className="mt-1 text-xs opacity-60">
                        {roleLabels[user.role] ?? user.role}
                    </p>
                </div>

            </div>

            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5"
                aria-busy={isSaving}
            >

                <FormField
                    label="الاسم الكامل"
                    name="name"
                    type="text"
                    value={values.name}
                    onChange={handleChange}
                    maxLength={100}
                    disabled={isSaving}
                    required
                />

                <FormField
                    label="البريد الإلكتروني"
                    name="email"
                    type="email"
                    value={user.email ?? ''}
                    disabled
                />

                <FormField
                    label="رقم الهاتف"
                    name="phone"
                    type="tel"
                    value={values.phone}
                    onChange={handleChange}
                    maxLength={20}
                    disabled={isSaving}
                />

                <div className="flex flex-col gap-2">

                    <label
                        htmlFor="profile-locale"
                        className="text-sm font-medium"
                    >
                        لغة الحساب
                    </label>

                    <select
                        id="profile-locale"
                        name="locale"
                        value={values.locale}
                        onChange={handleChange}
                        disabled={isSaving}
                        className="min-h-12 rounded-xl border border-primary/10 bg-white px-4 text-sm outline-none focus:border-primary dark:border-white/10 dark:bg-[#24283F]"
                    >
                        <option value="ar">العربية</option>
                        <option value="en">English</option>
                    </select>

                </div>

                <div className="flex flex-col gap-3 border-t border-primary/10 pt-5 dark:border-white/10">

                    <div className="flex flex-wrap justify-between gap-3 text-sm">
                        <span className="opacity-60">
                            الدور الوظيفي
                        </span>

                        <span className="font-bold">
                            {roleLabels[user.role] ?? user.role}
                        </span>
                    </div>

                    <button
                        type="submit"
                        disabled={isSaving}
                        className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-secondary dark:text-primary dark:hover:bg-secondary/80"
                    >
                        {isSaving ? (
                            <>
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin motion-reduce:animate-none"
                                    aria-hidden="true"
                                />
                                جارٍ الحفظ...
                            </>
                        ) : (
                            <>
                                <Save size={18} aria-hidden="true" />
                                حفظ التعديلات
                            </>
                        )}
                    </button>

                </div>

                {message && (
                    <p
                        role="status"
                        className={`rounded-xl p-3 text-center text-sm ${
                            isError
                                ? 'bg-red-500/10 text-red-600 dark:text-red-400'
                                : 'bg-green-500/10 text-green-700 dark:text-green-400'
                        }`}
                    >
                        {message}
                    </p>
                )}

            </form>
        </section>
    )
}