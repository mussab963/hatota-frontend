import { useRef, useState } from 'react'
import { UserRoundPlus, Pencil, LoaderCircle } from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import FormField from '../../../../components/molecules/FormField'

import { useAuth } from '../../../../hooks/useAuth'
import {
    createChild,
    updateChild,
} from '../../../../services/profileService'

export default function AddChildForm({ child = null, onCancel, onCreated }) {
    const { getAccessToken } = useAuth()

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [message, setMessage] = useState('')

    const submittingRef = useRef(false)

    // Determine whether the form is in create or edit mode
    const isEditing = Boolean(child)

    async function handleSubmit(event) {
        event.preventDefault()

        if (submittingRef.current) return

        const formData = new FormData(event.currentTarget)

        const name = String(formData.get('name') ?? '').trim()
        const birthYear = Number(formData.get('birthYear'))
        const parentalConsent = formData.has('parentalConsent')

        setMessage('')

        // Validate the child's name in both modes
        if (!name || name.length > 40) {
            setMessage('يرجى إدخال اسم صحيح للطفل.')
            return
        }

        // Birth year and parental consent are required only when creating
        if (!isEditing) {
            if (
                !Number.isInteger(birthYear) ||
                birthYear < 2012 ||
                birthYear > 2026
            ) {
                setMessage('يرجى إدخال سنة ميلاد صحيحة.')
                return
            }

            if (!parentalConsent) {
                setMessage('موافقة ولي الأمر مطلوبة.')
                return
            }
        }

        // Prevent duplicate requests
        submittingRef.current = true
        setIsSubmitting(true)

        try {
            const accessToken = await getAccessToken()

            // Send the appropriate request based on the form mode
            if (isEditing) {
                await updateChild(accessToken, child.id, {
                    name,
                })
            } else {
                await createChild(accessToken, {
                    name,
                    birthYear,
                    parentalConsent,
                })
            }

            onCreated()
        } catch (error) {
            const status = error.response?.status

            if (status === 400) {
                setMessage('يرجى التحقق من البيانات المدخلة.')
            } else if (status === 403) {
                setMessage('لا تملك صلاحية تنفيذ هذه العملية.')
            } else if (status === 404 && isEditing) {
                setMessage('ملف الطفل غير موجود.')
            } else if (status === 429) {
                setMessage('يرجى المحاولة لاحقاً.')
            } else {
                setMessage(
                    'تعذر تأكيد حفظ الملف. تحقق من قائمة الأطفال قبل إعادة المحاولة.'
                )
            }
        } finally {
            submittingRef.current = false
            setIsSubmitting(false)
        }
    }

    return (
        <section className="space-y-5 rounded-3xl bg-white p-5 shadow-lg shadow-primary/5 dark:bg-primary/20 sm:p-6">

            <div className="flex items-center gap-3 text-primary dark:text-secondary">

                {isEditing ? (
                    <Pencil size={24} aria-hidden="true" />
                ) : (
                    <UserRoundPlus size={24} aria-hidden="true" />
                )}

                <h2 className="font-display text-xl">
                    {isEditing
                        ? 'تعديل ملف الطفل'
                        : 'إضافة بطل جديد للحكايات'}
                </h2>

            </div>

            <form
                onSubmit={handleSubmit}
                aria-busy={isSubmitting}
                className="space-y-5 font-body"
            >
                <div className="grid gap-4 sm:grid-cols-2">

                    <FormField
                        label="اسم الطفل"
                        name="name"
                        type="text"
                        placeholder="اسم بطل الحكاية"
                        defaultValue={child?.name ?? ''}
                        maxLength={40}
                        disabled={isSubmitting}
                        required
                    />

                    <FormField
                        label="سنة الميلاد"
                        name="birthYear"
                        type="number"
                        placeholder="2020"
                        defaultValue={child?.birthYear ?? ''}
                        min={2012}
                        max={2026}
                        step={1}
                        disabled={isEditing || isSubmitting}
                        required={!isEditing}
                    />

                </div>

                {/* Parental consent is required only for new profiles */}
                {!isEditing && (
                    <label className="flex items-start gap-3 rounded-xl bg-primary/5 p-4 text-sm leading-relaxed text-primary dark:bg-white/5 dark:text-white">

                        <input
                            type="checkbox"
                            name="parentalConsent"
                            required
                            disabled={isSubmitting}
                            className="mt-1 size-4 shrink-0 accent-primary dark:accent-secondary"
                        />

                        <span>
                            أقر بأنني ولي أمر الطفل أو مخول قانونياً،
                            وأوافق على استخدام البيانات المدخلة
                            لتخصيص الحكايات وفق سياسة الخصوصية.
                        </span>

                    </label>
                )}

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
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                جاري الحفظ...
                                <LoaderCircle
                                    size={18}
                                    className="animate-spin motion-reduce:animate-none"
                                />
                            </>
                        ) : isEditing
                            ? 'حفظ التعديلات'
                            : 'حفظ ملف الطفل'}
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