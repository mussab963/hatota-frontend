import {
    Mail,
    Phone,
    LogOut,
    BadgeCheck,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router';
import { useAuth } from '../../../../hooks/useAuth';
import Button from '../../../../components/atoms/Button';
import ChildProfileCard from './ChildProfileCard';
import AccountAvatar from './AccountAvatar';

export default function ProfileAccountCard({
    account,
    childrenProfiles,
    childrenStatus,
    onRetryChildren,
    onAddChild,
    onEditChild,
}) {
    const { signOut } = useAuth()
    const navigate = useNavigate()

    const [isLoggingOut, setIsLoggingOut] = useState(false)

    // End the session and return to the home page
    async function handleLogout() {
        if (isLoggingOut) return

        setIsLoggingOut(true)

        try {
            await signOut()
        } catch {
            // AuthProvider clears the local session even if the request fails
        } finally {
            setIsLoggingOut(false)
            navigate('/', { replace: true })
        }
    }
    return (
        <div className="flex flex-col gap-5 rounded-3xl bg-white p-4 shadow-lg shadow-primary/5 dark:bg-primary/20 xl:flex-row xl:items-center xl:justify-between">

            {/* Account Information */}
            <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row">

                <AccountAvatar name={account.name} />

                <div className="min-w-0 space-y-3 text-center sm:text-start">

                    {account.isVerified && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 font-body text-[10px] text-emerald-700">
                            <BadgeCheck size={12} />
                            موثق
                        </span>
                    )}

                    <h2 className="font-body text-xl font-normal text-primary dark:text-white md:text-2xl">
                        {account.name}
                    </h2>

                    <div className="flex flex-wrap justify-center gap-3 font-body text-xs text-primary/70 dark:text-white/70 sm:justify-start">

                        <span className="flex items-center gap-1">
                            <Mail size={13} />
                            <span dir="ltr">{account.email}</span>
                        </span>

                        <span className="flex items-center gap-1">
                            <Phone size={13} />
                            <span dir="ltr">{account.phone}</span>
                        </span>

                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 font-body text-xs text-primary dark:bg-white/10 dark:text-white">
                        <span className="size-2 rounded-full bg-orange" />
                        {account.plan}
                    </div>

                </div>
            </div>

            {/* Children & Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-primary/10 bg-primary/5 p-3 dark:border-white/10 dark:bg-white/5 sm:justify-start">

                <div className="space-y-1">

                    <p className="font-body text-[10px] text-primary/60 dark:text-white/60">
                        أبطال الحكايات المرتبطون
                    </p>

                    <h3 className="font-body text-sm font-normal text-primary dark:text-white">
                        ملفات الأطفال
                        {childrenStatus === 'success'
                            ? ` (${childrenProfiles.length})`
                            : ''}                    </h3>

                </div>

                {childrenStatus === 'loading' && (
                    <p role="status" className="font-body text-xs text-primary dark:text-white">
                        جاري تحميل ملفات الأطفال...
                    </p>
                )}

                {childrenStatus === 'error' && (
                    <div role="alert" className="space-y-2 font-body text-xs text-primary dark:text-white">
                        <p>تعذر تحميل ملفات الأطفال.</p>

                        <Button
                            variant="outline"
                            onClick={onRetryChildren}
                        >
                            إعادة المحاولة
                        </Button>
                    </div>
                )}

                {childrenStatus === 'success' &&
                    childrenProfiles.length === 0 && (
                        <p className="font-body text-xs text-primary/70 dark:text-white/70">
                            لم تتم إضافة أطفال بعد.
                        </p>
                    )}

                {childrenStatus === 'success' &&
                    childrenProfiles.map(child => (
                        <ChildProfileCard
                            key={child.id}
                            name={child.name}
                            birthYear={child.birthYear}
                        />
                    ))}

                <Button
                    type="button"
                    variant="outline"
                    onClick={onAddChild}
                    disabled={!onAddChild}
                    className="dark:border-white/20 dark:text-white"
                >
                    إضافة طفل
                </Button>

                <Button
                    type="button"
                    onClick={onEditChild}
                    disabled={!onEditChild}
                >
                    تعديل الملف
                </Button>

                <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    aria-label="تسجيل الخروج"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-primary dark:bg-[#191C30] dark:text-white disabled:cursor-not-allowed"
                >
                    <LogOut size={16} />
                </button>

            </div>

        </div>
    )
}
