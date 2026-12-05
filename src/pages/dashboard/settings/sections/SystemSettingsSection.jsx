import SettingsToggle from '../components/SettingsToggle'

const settingsItems = [
  {
    key: 'autoActivateQR',
    label: 'تفعيل بطاقات QR تلقائياً',
    description: 'تفعيل رموز QR تلقائياً عند إنشاء قصة جديدة.',
  },
  {
    key: 'allowStoryGifting',
    label: 'السماح بإهداء القصص',
    description: 'السماح للمستخدمين بإهداء القصص للعائلة والأصدقاء.',
  },
  {
    key: 'instantNotifications',
    label: 'تنبيهات الإدارة الفورية',
    description: 'استقبال إشعارات فورية حول العمليات المهمة في المنصة.',
  },
]

export default function SystemSettingsSection({
  settings,
  onChange,
}) {
  return (
    <section
      aria-labelledby="system-settings-title"
      className="flex min-w-0 flex-col gap-6 rounded-2xl
        border border-primary/10 bg-white p-5
        dark:border-white/10 dark:bg-white/5 sm:p-6"
    >
      {/* Header */}
      <div>
        <h2
          id="system-settings-title"
          className="font-display text-lg"
        >
          إعدادات النظام الأساسية
        </h2>

        <p className="mt-2 text-xs leading-relaxed opacity-60">
          التحكم بالوظائف الأساسية والإشعارات في منصة حدوتة.
        </p>
      </div>

      {/* Settings */}
      <div className="flex flex-col divide-y divide-primary/10 dark:divide-white/10">
        {settingsItems.map(item => (
          <div key={item.key} className="py-5 first:pt-0 last:pb-0">
            <SettingsToggle
              label={item.label}
              description={item.description}
              checked={settings[item.key]}
              onChange={value => onChange(item.key, value)}
            />
          </div>
        ))}
      </div>
    </section>
  )
}