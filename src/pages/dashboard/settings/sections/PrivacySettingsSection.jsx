import { useState } from 'react'
import { Save } from 'lucide-react'

import PrivacySettingsSection from './PrivacySettingsSection'
import SystemSettingsSection from './SystemSettingsSection'

const initialSettings = {
  encryptChildrenData: true,
  autoDeleteData: false,
  hideChildrenNames: false,
  retentionPeriod: '90',
  autoActivateQR: false,
  allowStoryGifting: false,
  instantNotifications: false,
}

export default function DashboardSettingsSection() {
  const [settings, setSettings] = useState(initialSettings)
  const [savedSettings, setSavedSettings] = useState(initialSettings)
  const [saveMessage, setSaveMessage] = useState('')

  const hasChanges = Object.keys(settings).some(
    key => settings[key] !== savedSettings[key]
  )

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaveMessage('')
  }

  const handleSave = () => {
    setSavedSettings({ ...settings })
    setSaveMessage('تم حفظ التغييرات بنجاح.')
  }

  return (
    <section className="flex min-w-0 flex-col gap-6">
      <header>
        <h1 className="font-display text-xl text-primary dark:text-white sm:text-2xl">
          الإعدادات والخصوصية
        </h1>
        <p className="mt-2 text-sm text-primary/60 dark:text-white/60">
          إدارة إعدادات النظام وسياسات حماية البيانات والخصوصية.
        </p>
      </header>

      <div className="grid min-w-0 grid-cols-1 items-start gap-5 xl:grid-cols-2">
        <PrivacySettingsSection settings={settings} onChange={handleChange} />
        <SystemSettingsSection settings={settings} onChange={handleChange} />
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-white p-4 dark:border-white/10 dark:bg-white/5">
        <p role="status" aria-live="polite" className="text-xs text-primary/60 dark:text-white/60">
          {saveMessage || 'تأكد من حفظ التغييرات بعد تعديل الإعدادات.'}
        </p>

        <button
          type="button"
          onClick={handleSave}
          disabled={!hasChanges}
          className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-secondary dark:text-primary"
        >
          <Save size={17} aria-hidden="true" />
          حفظ التغييرات
        </button>
      </footer>
    </section>
  )
}