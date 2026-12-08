import { useState } from 'react'
import { X } from 'lucide-react'
import {
  packageTypes,
  packageDurations,
  packageStatuses,
} from '../data/packagesData'

const defaultValues = {
  name: '',
  type: 'family',
  price: '',
  storiesCount: '',
  duration: 'month',
  status: 'active',
}

const fields = [
  { name: 'name', label: 'اسم الباقة', type: 'text' },
  { name: 'type', label: 'نوع الباقة', options: packageTypes },
  { name: 'price', label: 'السعر (ر.س)', type: 'number', min: 0, step: 0.01 },
  { name: 'storiesCount', label: 'عدد القصص', type: 'number', min: 1 },
  { name: 'duration', label: 'مدة الباقة', options: packageDurations },
  { name: 'status', label: 'حالة الباقة', options: packageStatuses },
]

const inputClass = `
  min-h-11 w-full rounded-xl border border-primary/10
  bg-primary/5 px-4 text-sm outline-none
  focus:border-primary dark:border-white/10
  dark:bg-[#202238] dark:focus:border-secondary
`

export default function PackageForm({ initialValues, onSubmit, onClose }) {
  const [values, setValues] = useState(initialValues ?? defaultValues)

  const handleChange = event => {
    const { name, value } = event.target
    setValues(previous => ({ ...previous, [name]: value }))
  }

  const handleSubmit = event => {
    event.preventDefault()

    if (!values.name.trim()) return

    onSubmit({
      ...values,
      name: values.name.trim(),
      price: Number(values.price),
      storiesCount: Number(values.storiesCount),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-primary/10 bg-white p-5 dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg">
          {initialValues ? 'تعديل الباقة' : 'إضافة باقة جديدة'}
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق النموذج"
          className="grid size-8 cursor-pointer place-items-center rounded-full bg-primary/5 dark:bg-white/10"
        >
          <X size={18} />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {fields.map(({ label, options, ...field }) => (
          <label key={field.name} className="flex flex-col gap-2 text-sm">
            {label}

            {options ? (
              <select
                name={field.name}
                value={values[field.name]}
                onChange={handleChange}
                className={inputClass}
                required
              >
                {Object.entries(options).map(([value, text]) => (
                  <option key={value} value={value}>{text}</option>
                ))}
              </select>
            ) : (
              <input
                {...field}
                value={values[field.name]}
                onChange={handleChange}
                className={inputClass}
                required
              />
            )}
          </label>
        ))}
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-xl border border-primary/15 px-5 py-3 text-sm dark:border-white/15"
        >
          إلغاء
        </button>

        <button
          type="submit"
          className="cursor-pointer rounded-xl bg-primary px-5 py-3 text-sm text-white hover:bg-primary/90 dark:bg-secondary dark:text-primary"
        >
          حفظ الباقة
        </button>
      </div>
    </form>
  )
}