import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Trash2, LoaderCircle } from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import FormField from '../../../../components/molecules/FormField'

import { useAuth } from '../../../../hooks/useAuth'
import { deleteAccount } from '../../../../services/profileService'

export default function DeleteAccountForm({ onCancel }) {
    const { getAccessToken, signOut } = useAuth()
    const navigate = useNavigate()

    const [isDeleting, setIsDeleting] = useState(false)
    const [message, setMessage] = useState('')

    const submittingRef = useRef(false)

    async function handleSubmit(event) {
        event.preventDefault()

        if (submittingRef.current) return

        const formData = new FormData(event.currentTarget)
        const password = String(formData.get('password') ?? '')

        if (!password || !formData.has('confirmation')) return

        submittingRef.current = true
        setIsDeleting(true)
        setMessage('')

        try {
            const accessToken = await getAccessToken()

            await deleteAccount(accessToken, password)

            // Clear the local session after account deletion
            try {
                await signOut()
            } catch {
                // AuthProvider clears the session even if logout fails
            }

            navigate('/', { replace: true })
        } catch (error) {
            const status = error.response?.status

            if (status === 400 || status === 401 || status === 403) {
                setMessage('تعذر التحقق من كلمة المرور أو صلاحية الحساب.')
            } else if (status === 429) {
                setMessage('يرجى المحاولة لاحقاً.')
            } else {
                setMessage('تعذر تأكيد حذف الحساب. تحقق من حالة الحساب قبل إعادة المحاولة.')
            }
        } finally {
            submittingRef.current = false
            setIsDeleting(false)
        }
    }

    return (
        <section className="space-y-5 rounded-3xl border border-red-500/20 bg-white p-5 dark:bg-primary/20 sm:p-6">

            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
                <Trash2 size={24} />

                <h2 className="font-body text-xl">
                    تأكيد حذف الحساب
                </h2>
            </div>

            <p className="text-sm leading-7 text-primary dark:text-white">
                لا يمكن التراجع عن هذه العملية.
                ستتم إزالة بيانات الحساب الشخصية وفق سياسة الخصوصية
                ومدد الاحتفاظ بالبيانات.
            </p>

            <form
                onSubmit={handleSubmit}
                aria-busy={isDeleting}
                className="space-y-5"
            >

                <FormField
                    label="كلمة المرور الحالية"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    disabled={isDeleting}
                    required
                />

                <label className="flex items-center gap-3 text-sm text-primary dark:text-white">

                    <input
                        type="checkbox"
                        name="confirmation"
                        required
                        disabled={isDeleting}
                        className="size-4 accent-red-600"
                    />

                    أؤكد رغبتي في حذف الحساب نهائياً.

                </label>

                {message && (
                    <p role="alert" className="text-sm text-red-600 dark:text-red-400">
                        {message}
                    </p>
                )}

                <div className="flex flex-wrap gap-3">

                    <button
                        type="submit"
                        disabled={isDeleting}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isDeleting ? (
                            <>
                                جاري حذف الحساب...
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin"
                                />
                            </>
                        ) : 'حذف الحساب نهائياً'}
                    </button>

                    <Button
                        type="button"
                        variant="outline"
                        onClick={onCancel}
                        disabled={isDeleting}
                        className="dark:border-white/20 dark:text-white"
                    >
                        إلغاء
                    </Button>

                </div>

            </form>

        </section>
    )
}