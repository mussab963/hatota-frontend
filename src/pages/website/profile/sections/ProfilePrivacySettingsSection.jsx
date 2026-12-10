import { useState } from 'react'
import {
    Mic,
    KeyRound,
    EyeOff,
    ShieldCheck,
    Download,
    Trash2,
} from 'lucide-react'
import { useAuth } from '../../../../hooks/useAuth'
import DeleteAccountForm from '../components/DeleteAccountForm'
import {
    exportAccountData,
    getPrivacyPolicy,
} from '../../../../services/profileService'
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
    const { getAccessToken } = useAuth()
    const [showDeleteForm, setShowDeleteForm] = useState(false)
    const [settings, setSettings] = useState({
        temporaryRecordings: true,
        familyAccess: true,
        schoolPrivacy: true,
    })

    const [isExporting, setIsExporting] = useState(false)
    const [exportError, setExportError] = useState('')
    const [policy, setPolicy] = useState(null)
    const [isLoadingPolicy, setIsLoadingPolicy] = useState(false)
    const [policyError, setPolicyError] = useState('')

    function toggleSetting(id) {
        setSettings(previous => ({
            ...previous,
            [id]: !previous[id],
        }))
    }

    // Fetch and toggle the privacy policy
    async function handlePrivacyPolicy() {
        if (isLoadingPolicy) return

        if (policy) {
            setPolicy(null)
            return
        }
        setIsLoadingPolicy(true)
        setPolicyError('')
        try {
            const data = await getPrivacyPolicy()
            setPolicy(data)
        } catch {
            setPolicyError(
                'تعذر تحميل وثيقة الخصوصية. يرجى المحاولة مجدداً.'
            )
        } finally {
            setIsLoadingPolicy(false)
        }
    }

    // Download account data as a JSON file
    async function handleExportData() {
        if (isExporting) return

        setIsExporting(true)
        setExportError('')

        try {
            const accessToken = await getAccessToken()
            const data = await exportAccountData(accessToken)

            if (!data || typeof data !== 'object') {
                throw new Error('Invalid export response')
            }

            const blob = new Blob(
                [JSON.stringify(data, null, 2)],
                { type: 'application/json' }
            )

            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')

            link.href = url
            link.download = 'hekaya-my-data.json'

            document.body.appendChild(link)
            link.click()
            link.remove()

            setTimeout(() => URL.revokeObjectURL(url), 1000)
        } catch {
            setExportError(
                'تعذر تحميل البيانات. يرجى المحاولة مجدداً.'
            )
        } finally {
            setIsExporting(false)
        }
    }

    return (
        <section
            id="privacy-settings"
            className="scroll-mt-28 space-y-5 font-body"
        >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                {privacySettings.map(setting => (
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
                        onClick={handlePrivacyPolicy}
                        disabled={isLoadingPolicy}
                        aria-expanded={Boolean(policy)}
                        aria-controls="privacy-policy"
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs text-primary disabled:cursor-not-allowed dark:bg-primary/30 dark:text-white"
                    >
                        <ShieldCheck size={15} />

                        {isLoadingPolicy
                            ? 'جاري تحميل الوثيقة...'
                            : policy
                                ? 'إغلاق وثيقة الخصوصية'
                                : 'الاطلاع على وثيقة الخصوصية المعتمدة كاملة'}
                    </button>

                    <button
                        type="button"
                        onClick={handleExportData}
                        disabled={isExporting}
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs text-primary disabled:cursor-not-allowed dark:bg-primary/30 dark:text-white"
                    >
                        <Download size={15} />

                        {isExporting
                            ? 'جاري تحميل البيانات...'
                            : 'تحميل نسخة من بياناتي وقصصي (Export Data)'}
                    </button>

                </div>

                <button
                    type="button"
                    onClick={() => setShowDeleteForm(true)}
                    disabled={showDeleteForm}
                    className="flex items-center gap-2 text-xs text-red-600 disabled:cursor-not-allowed dark:text-red-400"
                >
                    <Trash2 size={15} />
                    طلب حذف كافة البيانات والحساب نهائياً
                </button>

            </div>

            {/* Require explicit confirmation before account deletion */}
            {showDeleteForm && (
                <DeleteAccountForm
                    onCancel={() => setShowDeleteForm(false)}
                />
            )}

            {/* Display the privacy policy returned by the backend */}
            {policy && (
                <div
                    id="privacy-policy"
                    className="space-y-5 rounded-3xl bg-white p-5 text-primary shadow-lg shadow-primary/5 dark:bg-primary/20 dark:text-white sm:p-6"
                >

                    <div className="flex items-center gap-2">
                        <ShieldCheck size={24} />

                        <h2 className="text-xl font-semibold">
                            وثيقة الخصوصية
                        </h2>
                    </div>

                    <div className="space-y-4 text-sm leading-7">

                        <div>
                            <h3 className="font-semibold">
                                حماية بيانات الطفل
                            </h3>

                            <p dir="ltr" lang="en" className="text-left opacity-80">
                                {policy.childData}
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                مدة الاحتفاظ بملفات الأطفال المحذوفة
                            </h3>

                            <p className="opacity-80">
                                {policy.deletedChildPurgeDays} يوماً
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                مدة الاحتفاظ بالجلسات المنتهية
                            </h3>

                            <p className="opacity-80">
                                {policy.deadSessionPurgeDays} يوماً
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                سياسة حذف الحساب
                            </h3>

                            <p dir="ltr" lang="en" className="text-left opacity-80">
                                {policy.accountDeletion}
                            </p>
                        </div>

                        <div>
                            <h3 className="font-semibold">
                                خصوصية مشاركة القصص
                            </h3>

                            <p dir="ltr" lang="en" className="text-left opacity-80">
                                {policy.sharing}
                            </p>
                        </div>

                    </div>

                </div>
            )}

            {policyError && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                    {policyError}
                </p>
            )}

            {exportError && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                    {exportError}
                </p>
            )}

            <p className="text-xs text-primary/60 dark:text-white/60">
                مفاتيح إعدادات الخصوصية تجريبية للعرض فقط، بانتظار تفعيلها مع الخادم.
            </p>

        </section>
    )
}