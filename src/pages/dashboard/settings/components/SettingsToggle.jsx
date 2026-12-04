export default function SettingsToggle({
  label,
  description,
  checked,
  onChange,
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <h3 className="text-sm font-bold">{label}</h3>

        {description && (
          <p className="mt-1 text-xs leading-relaxed opacity-60">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-gold ${
          checked ? 'bg-primary dark:bg-secondary' : 'bg-gray-300 dark:bg-gray-600'
        }`}
      >
        <span
          className={`absolute top-1 size-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? 'translate-x-1' : 'translate-x-6'
          }`}
        />
      </button>
    </div>
  )
}