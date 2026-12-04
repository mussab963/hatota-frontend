import SettingsToggle from '../components/SettingsToggle'

const retentionOptions = [
  { value: '90', label: '90 يوماً' },
  { value: '180', label: '180 يوماً' },
  { value: '365', label: 'سنة واحدة' },
]

const settingsItems = [
  {
    key: 'encryptChildrenData',
    label: 'تشفير بيانات الأطفال والقصص',
    description: 'حماية البيانات ومنع الوصول غير المصرح به.',
  },
  {
    key: 'autoDeleteData',
    label: 'الحذف التلقائي للبيانات المؤقتة',
    description: 'حذف البيانات المؤقتة بشكل دوري.',
  },
  {
    key: 'hideChildrenNames',
    label: 'إخفاء أسماء الأطفال',
    description: 'إخفاء الأسماء في سجلات العمليات الإدارية.',
  },
]

const selectClass = `
  min-h-11 w-full rounded-xl border border-primary/10
  bg-primary/5 px-4 text-sm outline-none
  transition-colors focus:border-primary
  dark:border-white/10 dark:bg-white/5
`

export default function PrivacySettingsSection({
  settings,
  onChange,
}) {
  return (
    <section
      aria-labelledby="privacy-settings-title"
      className="flex min-w-0 flex-col gap-6 rounded-2xl
        border border-primary/10 bg-white p-5
        dark:border-white/10 dark:bg-white/5 sm:p-6"
    >
      {/* Section Header */}
      <div>
        <h2
          id="privacy-settings-title"
          className="font-display text-lg"
        >
          حماية بيانات الأطفال والخصوصية
        </h2>

        <p className="mt-2 text-xs leading-relaxed opacity-60">
          إدارة سياسات حماية البيانات والخصوصية في منصة حدوتة.
        </p>
      </div>

      {/* Privacy Options */}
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

      {/* Retention Period */}
      <div className="flex flex-col gap-3 border-t border-primary/10 pt-5 dark:border-white/10">
        <div>
          <h3 className="text-sm font-bold">
            مدة الاحتفاظ بالبيانات
          </h3>

          <p className="mt-1 text-xs opacity-60">
            تحديد المدة التي يتم خلالها الاحتفاظ بالبيانات المؤقتة.
          </p>
        </div>

        <select
          value={settings.retentionPeriod}
          onChange={event =>
            onChange('retentionPeriod', event.target.value)
          }
          className={selectClass}
        >
          {retentionOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </section>
  )
}