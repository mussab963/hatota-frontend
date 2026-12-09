import { useRef, useState } from 'react'
import { Megaphone, X, LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../../hooks/useAuth'
import { createAdminAnnouncement } from '../../../../services/adminService'

const fieldClass = `
    w-full rounded-xl border border-primary/10
    bg-primary/5 px-4 py-3 text-sm
    outline-none transition-colors
    focus:border-primary/50
    dark:border-white/10 dark:bg-white/5
    dark:focus:border-secondary/50
`

export default function AnnouncementModal({ onClose }) {
    const { getAccessToken } = useAuth()

    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)

    const submittingRef = useRef(false)

    const canSubmit =
        title.trim() && body.trim() && !isSubmitting && !success

    async function handleSubmit(event) {
        event.preventDefault()

        if (!canSubmit || submittingRef.current) return

        submittingRef.current = true
        setIsSubmitting(true)
        setError('')

        try {
            const token = await getAccessToken()

            await createAdminAnnouncement(token, {
                title: title.trim(),
                body: body.trim(),
                audience: 'all',
            })

            setSuccess(true)
            setTitle('')
            setBody('')
        } catch {
            setError('تعذر نشر الإعلان. يرجى المحاولة مرة أخرى.')
        } finally {
            submittingRef.current = false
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

                if (!submittingRef.current) onClose()
            }}
            dir="rtl"
            aria-labelledby="announcement-title"
            className="fixed inset-0 m-auto max-h-[85dvh]
                w-[calc(100%-2rem)] max-w-lg overflow-y-auto
                rounded-2xl bg-white p-6 text-primary
                shadow-xl backdrop:bg-black/50
                dark:bg-[#191C30] dark:text-white"
        >
            <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center
                        justify-center rounded-xl bg-secondary text-primary"
                    >
                        <Megaphone size={22} />
                    </span>

                    <h2
                        id="announcement-title"
                        className="font-display text-xl"
                    >
                        إنشاء إعلان عام
                    </h2>
                </div>

                <button
                    type="button"
                    onClick={onClose}
                    disabled={isSubmitting}
                    aria-label="إغلاق النافذة"
                    className="flex size-9 cursor-pointer items-center
                        justify-center rounded-full bg-primary/5
                        hover:bg-primary/10 disabled:opacity-50
                        dark:bg-white/10 dark:hover:bg-white/20"
                >
                    <X size={20} />
                </button>
            </div>

            {success ? (
                <div className="mt-6 flex flex-col gap-5">
                    <p
                        role="status"
                        className="rounded-xl bg-teal/10 p-4
                            text-sm text-teal-700 dark:text-teal-300"
                    >
                        تم نشر الإعلان بنجاح.
                    </p>

                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-xl
                            bg-primary px-4 py-3 text-sm text-white"
                    >
                        إغلاق
                    </button>
                </div>
            ) : (
                <form
                    onSubmit={handleSubmit}
                    className="mt-6 flex flex-col gap-5"
                >
                    <label className="flex flex-col gap-2 text-sm">
                        عنوان الإعلان

                        <input
                            required
                            value={title}
                            disabled={isSubmitting}
                            onChange={event => setTitle(event.target.value)}
                            placeholder="أدخل عنوان الإعلان"
                            className={fieldClass}
                        />
                    </label>

                    <label className="flex flex-col gap-2 text-sm">
                        محتوى الإعلان

                        <textarea
                            required
                            rows={5}
                            value={body}
                            disabled={isSubmitting}
                            onChange={event => setBody(event.target.value)}
                            placeholder="اكتب محتوى الإعلان..."
                            className={`${fieldClass} resize-y`}
                        />
                    </label>

                    <div className="rounded-xl bg-primary/5 p-4
                        text-sm dark:bg-white/5"
                    >
                        <p className="font-bold">
                            الجمهور المستهدف
                        </p>

                        <p className="mt-2 text-xs opacity-70">
                            جميع مستخدمي المنصة
                        </p>
                    </div>

                    {error && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-500/10 p-3
                                text-xs text-red-600 dark:text-red-400"
                        >
                            {error}
                        </p>
                    )}

                    <div className="flex flex-wrap justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="cursor-pointer rounded-xl
                                bg-primary/5 px-5 py-3 text-sm
                                hover:bg-primary/10 disabled:opacity-50
                                dark:bg-white/10"
                        >
                            إلغاء
                        </button>

                        <button
                            type="submit"
                            disabled={!canSubmit}
                            className="flex cursor-pointer items-center
                                justify-center gap-2 rounded-xl
                                bg-primary px-5 py-3 text-sm text-white
                                hover:bg-primary/90
                                disabled:cursor-not-allowed
                                disabled:opacity-50
                                dark:bg-secondary dark:text-primary
                                dark:hover:bg-secondary/80"
                        >
                            {isSubmitting && (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                />
                            )}

                            {isSubmitting ? 'جارٍ النشر...' : 'نشر الإعلان'}
                        </button>
                    </div>
                </form>
            )}
        </dialog>
    )
}