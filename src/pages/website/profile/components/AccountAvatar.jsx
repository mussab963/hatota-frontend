import { useEffect, useRef, useState } from 'react'
import { Camera, UserRound, LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../../hooks/useAuth'
import {
    getAvatar,
    uploadAvatar,
} from '../../../../services/profileService'

export default function AccountAvatar({ name }) {
    const { user, getAccessToken } = useAuth()
    const userId = user?.id

    const fileInputRef = useRef(null)

    const [avatarUrl, setAvatarUrl] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isUploading, setIsUploading] = useState(false)
    const [message, setMessage] = useState('')
    const [version, setVersion] = useState(0)

    // Load the private avatar from the backend
    useEffect(() => {
        const controller = new AbortController()

        let objectUrl = null

        async function loadAvatar() {
            try {
                const accessToken = await getAccessToken()

                if (controller.signal.aborted) return

                const blob = await getAvatar(accessToken, {
                    signal: controller.signal,
                })

                if (controller.signal.aborted) return

                if (blob) {
                    objectUrl = URL.createObjectURL(blob)
                }

                setAvatarUrl(objectUrl)

                if (!blob && version > 0) {
                    setMessage('تعذر جلب الصورة بعد رفعها.')
                }
            } catch {
                if (!controller.signal.aborted) {
                    setMessage('تعذر تحميل صورة الحساب.')
                }
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        if (userId) {
            loadAvatar()
        }

        // Cancel requests and release the temporary image URL
        return () => {
            controller.abort()

            if (objectUrl) {
                URL.revokeObjectURL(objectUrl)
            }
        }
    }, [getAccessToken, userId, version])

    // Upload the selected image
    async function handleFileChange(event) {
        const file = event.target.files?.[0]

        event.target.value = ''

        if (!file || isUploading || isLoading) return

        setMessage('')

        if (!file.type.startsWith('image/')) {
            setMessage('يرجى اختيار ملف صورة صالح.')
            return
        }

        setIsUploading(true)

        try {
            const accessToken = await getAccessToken()

            await uploadAvatar(accessToken, file)

            // Reload the saved image from the backend
            setAvatarUrl(null)
            setIsLoading(true)
            setVersion(value => value + 1)
        } catch (error) {
            const status = error.response?.status

            if (status === 413) {
                setMessage('حجم الصورة كبير جداً.')
            } else if (status === 400 || status === 415) {
                setMessage('صيغة الصورة أو حجمها غير مقبول.')
            } else {
                setMessage('تعذر رفع الصورة. يرجى المحاولة مجدداً.')
            }
        } finally {
            setIsUploading(false)
        }
    }

    return (
        <div className="shrink-0">

            <div className="relative w-fit">

                <div className="flex size-28 items-center justify-center overflow-hidden rounded-2xl border-2 border-primary/10 bg-slate-50 dark:border-white/10 dark:bg-white/5">

                    {avatarUrl ? (
                        <img
                            src={avatarUrl}
                            alt={name}
                            className="size-full object-cover"
                        />
                    ) : (
                        <UserRound
                            size={48}
                            className="text-primary/60 dark:text-white/60"
                        />
                    )}

                </div>

                {/* Hidden file picker */}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading || isLoading}
                    aria-label="تغيير صورة الحساب"
                    className="absolute -bottom-1 -left-1 flex size-9 items-center justify-center rounded-full bg-primary text-white shadow-md disabled:cursor-not-allowed"
                >
                    {isUploading || isLoading ? (
                        <LoaderCircle
                            size={17}
                            className="animate-spin motion-reduce:animate-none"
                        />
                    ) : (
                        <Camera size={17} />
                    )}
                </button>

            </div>

            {message && (
                <p
                    role="alert"
                    className="mt-3 max-w-28 text-xs text-red-600 dark:text-red-400"
                >
                    {message}
                </p>
            )}

        </div>
    )
}