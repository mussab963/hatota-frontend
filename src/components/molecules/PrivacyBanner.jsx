import { ShieldCheck, Lock } from 'lucide-react'

export default function PrivacyBanner() {
    return (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-primary/5 p-4 font-body transition-colors duration-300 dark:border-white/10 dark:bg-white/5">

            <div className="flex flex-1 items-center gap-3">

                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm dark:bg-primary/30 dark:text-secondary">
                    <ShieldCheck size={22} />
                </span>

                <p className="text-sm leading-relaxed text-primary/80 dark:text-white/80">
                    <strong className="text-primary dark:text-white">
                        خصوصية طفلك أولويتنا:
                    </strong>
                    {' '}
                    نحرص على حماية بيانات طفلك وعالمه الخاص.
                </p>

            </div>

            <span className="flex shrink-0 items-center gap-2 text-xs text-primary/70 dark:text-white/70">
                <Lock size={14} />
                حماية الخصوصية
            </span>

        </div>
    )
}