import { ShieldCheck } from 'lucide-react'
import MagicStars from "../../../../components/atoms/MagicStars";
const privacyStars = [
    { top: '18%', left: '24%', size: 14, delay: 0 },
    { top: '38%', left: '19%', size: 10, delay: 1.5 },
    { top: '85%', left: '38%', size: 12, delay: 2.5 },
    { top: '90%', left: '75%', size: 10, delay: 0.8 },
]

export default function ProfilePrivacySection() {
    return (
        <section className="flex relative isolate overflow-hidden flex-col gap-5 rounded-3xl bg-linear-to-br from-primary via-[#102B70] to-[#33416C] p-4 font-body text-white shadow-lg shadow-primary/15 md:flex-row md:items-stretch md:p-5">
            <MagicStars
                stars={privacyStars}
                className="hidden lg:block"
            />
            <div className="relative z-10 flex flex-1 flex-col justify-center gap-4">
                <div className="flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] text-secondary">
                    <ShieldCheck size={15} className="shrink-0" />
                    خصوصية الطفل وحماية بياناته
                </div>

                <h2 className="text-xl font-semibold md:text-2xl lg:text-[28px]">
                    أمان خيال طفلك وبياناته.. أمانة مقدسة لا مساومة عليها
                </h2>

                <p className="text-sm leading-7 text-white/85 md:text-base">
                    نؤمن بأن خيال طفلك وبياناته أمانة غالية.
                    تُستخدم تفاصيل طفلك لتخصيص حكايته وعالمه الخاص،
                    مع مراعاة خصوصيته والحد من البيانات المطلوبة
                    وتوضيح طريقة استخدامها أثناء إنشاء القصص.
                </p>

            </div>

            <div className="flex flex-col relative z-10 items-center justify-center gap-3 rounded-2xl bg-white/10 p-5 text-center md:w-44 md:shrink-0">

                <div className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <ShieldCheck size={32} />
                </div>

                <div className="space-y-1">
                    <p className="text-sm">
                        حماية بيانات الطفل
                    </p>

                    <p className="text-xs text-white/80">
                        Data Privacy
                    </p>
                </div>

            </div>

        </section>
    )
}
