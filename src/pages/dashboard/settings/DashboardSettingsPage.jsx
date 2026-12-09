import { useEffect, useState } from 'react'
import { Settings2, ShieldCheck, Save, LoaderCircle } from 'lucide-react'

import { useAuth } from '../../../hooks/useAuth'
import {
    getAdminSettings,
    updateAdminSettings,
} from '../../../services/adminService'

import SettingsToggle from './components/SettingsToggle'

const retentionOptions = [30, 365]

function SettingsCard({ title, icon: Icon, children }) {
    return (
        <section className="flex min-w-0 flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm dark:bg-white/5">
            <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-secondary text-primary">
                    <Icon size={20} />
                </span>
                <h2 className="font-display text-base">{title}</h2>
            </div>
            {children}
        </section>
    )
}

export default function DashboardSettingsPage() {
    const { getAccessToken } = useAuth()
    const [settings, setSettings] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')
    const [retry, setRetry] = useState(0)

    useEffect(() => {
        const controller = new AbortController()

        async function loadSettings() {
            setLoading(true)
            setError('')

            try {
                const token = await getAccessToken()
                const data = await getAdminSettings(token, {
                    signal: controller.signal,
                })

                if (!controller.signal.aborted) setSettings(data)
            } catch {
                if (!controller.signal.aborted) {
                    setError('تعذر تحميل إعدادات النظام.')
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false)
            }
        }

        loadSettings()
        return () => controller.abort()
    }, [getAccessToken, retry])

    function updateField(field, value) {
        setSettings(previous => ({ ...previous, [field]: value }))
        setSuccess('')
    }

    async function handleSave() {
        if (!settings || saving) return

        setSaving(true)
        setError('')
        setSuccess('')

        try {
            const token = await getAccessToken()
            const updated = await updateAdminSettings(token, settings)

            setSettings(updated)
            setSuccess('تم حفظ الإعدادات بنجاح.')
        } catch {
            setError('تعذر حفظ التغييرات، حاولي مرة أخرى.')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center gap-2 py-16 text-sm opacity-60">
                <LoaderCircle size={18} className="animate-spin" />
                جارٍ تحميل الإعدادات...
            </div>
        )
    }

    if (!settings) {
        return (
            <div className="py-12 text-center">
                <p className="mb-4 text-sm text-red-500">{error}</p>
                <button
                    type="button"
                    onClick={() => setRetry(value => value + 1)}
                    className="rounded-xl bg-primary px-5 py-2 text-sm text-white"
                >
                    إعادة المحاولة
                </button>
            </div>
        )
    }

    const retentionValues = [...new Set([
        ...retentionOptions,
        settings.childDataRetentionDays,
    ])].sort((a, b) => a - b)

    return (
        <div className="flex flex-col gap-6">
            <header>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs text-primary">
                    إدارة النظام
                </span>

                <h1 className="mt-3 font-display text-2xl">
                    الإعدادات والخصوصية
                </h1>

                <p className="mt-2 text-sm opacity-60">
                    إدارة إعدادات النظام الأساسية وحماية بيانات الأطفال وخصوصيتهم.
                </p>
            </header>

            {error && (
                <p role="alert" className="rounded-xl bg-red-500/10 p-3 text-sm text-red-500">
                    {error}
                </p>
            )}

            {success && (
                <p role="status" className="rounded-xl bg-teal/10 p-3 text-sm text-teal-600">
                    {success}
                </p>
            )}

            <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2">
                <SettingsCard title="إعدادات النظام الأساسية" icon={Settings2}>
                    <div className="flex flex-col gap-3">
                        <SettingsToggle
                            title="تفعيل تلقائي لروابط QR"
                            description="تفعيل روابط القصص تلقائياً عند إنشائها."
                            checked={settings.autoActivateQr}
                            onChange={value => updateField('autoActivateQr', value)}
                        />

                        <SettingsToggle
                            title="السماح بإهداء القصص"
                            description="السماح للمستخدمين بإهداء القصص للعائلة والأصدقاء."
                            checked={settings.allowStoryGifting}
                            onChange={value => updateField('allowStoryGifting', value)}
                        />

                        <SettingsToggle
                            title="تنبيهات الإدارة المهمة"
                            description="تفعيل الإشعارات الخاصة بالأحداث المهمة في النظام."
                            checked={settings.adminAlerts}
                            onChange={value => updateField('adminAlerts', value)}
                        />
                    </div>

                    <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-secondary px-5 text-sm font-bold text-primary transition-opacity hover:opacity-80 disabled:opacity-50"
                    >
                        {saving ? (
                            <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                            <Save size={16} />
                        )}
                        {saving ? 'جارٍ الحفظ...' : 'حفظ التغييرات'}
                    </button>
                </SettingsCard>

                <SettingsCard title="حماية بيانات الأطفال والخصوصية" icon={ShieldCheck}>
                    <SettingsToggle
                        title="إخفاء أسماء الأطفال"
                        description="حماية خصوصية الأطفال وإخفاء أسمائهم في الأماكن العامة."
                        checked={settings.hideChildNames}
                        onChange={value => updateField('hideChildNames', value)}
                    />

                    <div className="rounded-xl bg-primary/5 p-4 dark:bg-white/5">
                        <label htmlFor="retention" className="text-sm font-bold">
                            مدة الاحتفاظ بالبيانات
                        </label>

                        <p className="my-2 text-xs leading-relaxed opacity-60">
                            تحديد المدة التي يحتفظ خلالها النظام ببيانات الأطفال.
                        </p>

                        <select
                            id="retention"
                            value={settings.childDataRetentionDays}
                            onChange={event => updateField(
                                'childDataRetentionDays',
                                Number(event.target.value)
                            )}
                            className="min-h-11 w-full cursor-pointer rounded-xl border-0 bg-white px-3 text-sm text-primary outline-none dark:bg-[#25283c] dark:text-white"
                        >
                            {retentionValues.map(days => (
                                <option key={days} value={days}>
                                    {days} يوماً
                                </option>
                            ))}
                        </select>
                    </div>
                </SettingsCard>
            </div>
        </div>
    )
}