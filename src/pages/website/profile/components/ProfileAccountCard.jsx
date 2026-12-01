
import {
    Camera,
    Mail,
    Phone,
    LogOut,
    BadgeCheck,
    UserRound,
} from 'lucide-react'

import Button from '../../../../components/atoms/Button'
import ChildProfileCard from './ChildProfileCard'

export default function ProfileAccountCard({ account, childrenProfiles }) {
    return (
        <div className="flex flex-col gap-5 rounded-3xl bg-white p-4 shadow-lg shadow-primary/5 dark:bg-primary/20 xl:flex-row xl:items-center xl:justify-between">

            {/* Account Information */}
            <div className="flex min-w-0 flex-col items-center gap-4 sm:flex-row">

                <div className="relative shrink-0">

                    <div className="flex size-28 items-center justify-center overflow-hidden rounded-2xl border-2 border-primary/10 bg-slate-50 dark:border-white/10 dark:bg-white/5">

                        {account.image ? (
                            <img
                                src={account.image}
                                alt={account.name}
                                className="size-full object-cover"
                            />
                        ) : (
                            <UserRound
                                size={48}
                                className="text-primary/60 dark:text-white/60"
                            />
                        )}

                    </div>

                    <button
                        type="button"
                        disabled
                        aria-label="تغيير صورة الحساب"
                        className="absolute -bottom-1 -left-1 flex size-9 items-center justify-center rounded-full bg-primary text-white shadow-md disabled:cursor-not-allowed"
                    >
                        <Camera size={17} />
                    </button>

                </div>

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
                        ملفات الأطفال ({childrenProfiles.length})
                    </h3>

                </div>

                {childrenProfiles.map((child) => (
                    <ChildProfileCard
                        key={child.id}
                        name={child.name}
                        age={child.age}
                    />
                ))}

                <Button
                    variant="outline"
                    disabled
                    className="dark:border-white/20 dark:text-white"
                >
                    إضافة طفل
                </Button>

                <Button disabled>
                    تعديل الملف
                </Button>

                <button
                    type="button"
                    disabled
                    aria-label="تسجيل الخروج"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-primary dark:bg-[#191C30] dark:text-white disabled:cursor-not-allowed"
                >
                    <LogOut size={16} />
                </button>

            </div>

        </div>
    )
}
