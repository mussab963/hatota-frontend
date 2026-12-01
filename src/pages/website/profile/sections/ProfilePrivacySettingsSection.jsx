
import { useState } from 'react'
import {
    Mic,
    KeyRound,
    EyeOff,
    ShieldCheck,
    Download,
    Trash2,
} from 'lucide-react'

import PrivacySettingCard from '../components/PrivacySettingCard'

const privacySettings = [
    {
        id: 'temporaryRecordings',
        icon: Mic,
        title: 'التسجيلات الصوتية المؤقتة',
        description: 'حذف التسجيلات الصوتية المؤقتة تلقائياً بعد انتهاء عملية إعداد القصة.',
        status: 'الحذف التلقائي نشط',
    },
    {
        id: 'familyAccess',
        icon: KeyRound,
        title: 'وصول العائلة الحصري',
        description: 'حصر الوصول للقصة بأفراد العائلة عبر الرابط الخاص وبطاقة QR دون عرضها للعامة.',
        status: 'مفعّلة عائلياً',
    },
    {
        id: 'schoolPrivacy',
        icon: EyeOff,
        title: 'خصوصية البطاقات المدرسية',
        description: 'إخفاء اسم العائلة والمدينة من بطاقات الطباعة المخصصة للمدارس والحضانات، والاكتفاء باسم الطفل الأول فقط.',
        status: 'إخفاء البيانات نشط',
    },
]

export default function ProfilePrivacySettingsSection() {
    const [settings, setSettings] = useState({
        temporaryRecordings: true,
        familyAccess: true,
        schoolPrivacy: true,
    })

    function toggleSetting(id) {
        setSettings((previous) => ({
            ...previous,
            [id]: !previous[id],
        }))
    }

    return (
        <section className="space-y-5 font-body">

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                {privacySettings.map((setting) => (
                    <PrivacySettingCard
                        key={setting.id}
                        {...setting}
                        enabled={settings[setting.id]}
                        onToggle={() => toggleSetting(setting.id)}
                    />
                ))}

            </div>

            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-primary/5 p-4 dark:bg-white/5 lg:flex-row">

                <div className="flex flex-wrap items-center justify-center gap-2">

                    <button
                        type="button"
                        disabled
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs text-primary disabled:cursor-not-allowed dark:bg-primary/30 dark:text-white"
                    >
                        <ShieldCheck size={15} />
                        الاطلاع على وثيقة الخصوصية المعتمدة كاملة
                    </button>

                    <button
                        type="button"
                        disabled
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs text-primary disabled:cursor-not-allowed dark:bg-primary/30 dark:text-white"
                    >
                        <Download size={15} />
                        تحميل نسخة من بياناتي وقصصي (Export Data)
                    </button>

                </div>

                <button
                    type="button"
                    disabled
                    className="flex items-center gap-2 text-xs text-red-600 disabled:cursor-not-allowed dark:text-red-400"
                >
                    <Trash2 size={15} />
                    طلب حذف كافة البيانات والحساب نهائياً
                </button>

            </div>

            <p className="text-xs text-primary/60 dark:text-white/60">
                إعدادات تجريبية للعرض فقط، بانتظار تفعيلها مع الخادم.
            </p>

        </section>
    )
}
