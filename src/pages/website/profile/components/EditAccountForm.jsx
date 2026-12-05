import { useRef, useState } from 'react'
import { UserRound, LoaderCircle } from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import FormField from '../../../../components/molecules/FormField'
import { useAuth } from '../../../../hooks/useAuth'

export default function EditAccountForm({ onCancel, onSaved }) {
    const { user, updateProfile } = useAuth()

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState('')
    const [refreshFailed, setRefreshFailed] = useState(false)

    const submittingRef = useRef(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (submittingRef.current || refreshFailed) return

        const formData = new FormData(event.currentTarget)

        const name = String(formData.get('name') ?? '').trim()
        const phone = String(formData.get('phone') ?? '').trim()

        setMessage('')

        // Validate fields according to the backend DTO
        if (name.length < 2 || name.length > 100) {
            setMessage('يرجى إدخال اسم صحيح.')
            return
        }

        if (phone && !/^\+?[0-9 ()-]{7,20}$/.test(phone)) {
            setMessage('يرجى إدخال رقم هاتف صحيح.')
            return
        }

        if (user?.phone && !phone) {
            setMessage('لا يمكن إزالة رقم الهاتف حالياً.')
            return
        }

        // Send only modified fields
        const profileData = {}

        if (name !== user?.name) {
            profileData.name = name
        }

        if (phone && phone !== user?.phone) {
            profileData.phone = phone
        }

        if (Object.keys(profileData).length === 0) {
            onSaved()
            return
        }

        // Prevent duplicate requests
        submittingRef.current = true
        setIsSubmitting(true)

        try {
            await updateProfile(profileData)
            onSaved()
        } catch (error) {
            if (error.code === 'PROFILE_REFRESH_FAILED') {
                setRefreshFailed(true)
                setMessage(
                    'تم حفظ التعديلات، لكن تعذر تحديث بيانات الحساب. سجل الخروج ثم الدخول مجدداً.'
                )
            } else if (error.response?.status === 400) {
                setMessage('يرجى التحقق من البيانات المدخلة.')
            } else {
                setMessage('تعذر تأكيد حفظ التعديلات.')
            }
        } finally {
            submittingRef.current = false
            setIsSubmitting(false)
        }
    }

    return (
        <section className="space-y-5 rounded-3xl bg-white p-5 shadow-lg shadow-primary/5 dark:bg-primary/20 sm:p-6">

            <div className="flex items-center gap-3 text-primary dark:text-secondary">
                <UserRound size={24} aria-hidden="true" />

                <h2 className="font-display text-xl">
                    تعديل بيانات الحساب
                </h2>
            </div>

            <form
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="space-y-5 font-body"
            >
                <div className="grid gap-4 sm:grid-cols-2">

                    <FormField
                        label="الاسم الكامل"
                        name="name"
                        type="text"
                        defaultValue={user?.name ?? ''}
                        minLength={2}
                        maxLength={100}
                        disabled={isSubmitting || refreshFailed}
                        required
                    />

                    <FormField
                        label="رقم الهاتف"
                        name="phone"
                        type="tel"
                        dir="ltr"
                        defaultValue={user?.phone ?? ''}
                        maxLength={21}
                        disabled={isSubmitting || refreshFailed}
                    />

                    <FormField
                        label="البريد الإلكتروني"
                        name="email"
                        type="email"
                        defaultValue={user?.email ?? ''}
                        disabled
                    />

                </div>

                {message && (
                    <p
                        role="alert"
                        className="rounded-xl bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400"
                    >
                        {message}
                    </p>
                )}

                <div className="flex flex-wrap gap-3">

                    <Button
                        type="submit"
                        variant="secondary"
                        disabled={isSubmitting || refreshFailed}
                    >
                        {isSubmitting ? (
                            <>
                                جاري الحفظ...
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin motion-reduce:animate-none"
                                />
                            </>
                        ) : 'حفظ التعديلات'}
                    </Button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        className="dark:border-white/20 dark:text-white"
                    >
                        إلغاء
                    </Button>

                </div>
            </form>
        </section>
    )
}