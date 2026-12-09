import { useState, useRef } from 'react'
import SubscriptionsHeaderSection from './SubscriptionsHeaderSection'
import SubscriptionsManagementSection from './SubscriptionsManagementSection'
import SubscriptionFilters from '../components/SubscriptionFilters'
import SubscriptionTable, { StatusBadge } from '../components/SubscriptionTable'
import PackageForm from '../components/PackageForm'

import {
  packagesData,
  packageTypes,
  packageDurations,
  formatPrice,
} from '../data/packagesData'

import { subscriptionsData } from '../data/subscriptionsData'

const actionClass = 'cursor-pointer rounded-xl border px-3 py-2 transition-colors'

export default function PackagesManagementSection() {
  const [packages, setPackages] = useState(packagesData)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [form, setForm] = useState(null)

  const formRef = useRef(null)

  const query = searchQuery.trim().toLowerCase()

  const filteredPackages = packages.filter(item =>
    (activeFilter === 'all' || item.type === activeFilter) &&
    item.name.toLowerCase().includes(query)
  )

  const openForm = item => {
    setForm(item ?? {})
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const closeForm = () => setForm(null)

  const handleSave = values => {
    setPackages(previous =>
      form.id
        ? previous.map(item => item.id === form.id
          ? { ...values, id: form.id }
          : item)
        : [...previous, { ...values, id: crypto.randomUUID() }]
    )

    closeForm()
  }

  const handleDelete = id => {
    const hasActiveSubscriptions = subscriptionsData.some(item =>
      item.packageId === id && item.status === 'active'
    )

    if (hasActiveSubscriptions) {
      window.alert('لا يمكن حذف باقة مرتبطة باشتراكات نشطة.')
      return
    }

    if (!window.confirm('هل تريد حذف هذه الباقة؟')) return

    setPackages(previous => previous.filter(item => item.id !== id))

    if (form?.id === id) closeForm()
  }

  const columns = [
    { key: 'name', label: 'اسم الباقة' },
    {
      key: 'type',
      label: 'النوع',
      render: item => packageTypes[item.type],
    },
    {
      key: 'price',
      label: 'القيمة',
      render: item => formatPrice(item.price),
    },
    { key: 'storiesCount', label: 'عدد القصص' },
    {
      key: 'duration',
      label: 'المدة',
      render: item => packageDurations[item.duration],
    },
    {
      key: 'status',
      label: 'الحالة',
      render: item => <StatusBadge status={item.status} />,
    },
    {
      key: 'actions',
      label: 'الإجراءات',
      render: item => (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => openForm(item)}
            className={`${actionClass} border-primary/15 hover:bg-primary/5 dark:border-white/15 dark:hover:bg-white/10`}
          >
            تعديل
          </button>

          <button
            type="button"
            onClick={() => handleDelete(item.id)}
            className={`${actionClass} border-red-500/30 text-red-500 hover:bg-red-500/10`}
          >
            حذف
          </button>
        </div>
      ),
    },
  ]

  return (
    <>
      <SubscriptionsHeaderSection onAddPackage={() => openForm()} />

      <SubscriptionsManagementSection />

      <section aria-label="إدارة الباقات" className="flex min-w-0 flex-col gap-5">
        <h2 className="font-display text-lg">إدارة الباقات</h2>

        <div ref={formRef} className="scroll-mt-6">
          {form && (
            <PackageForm
              key={form.id ?? 'new'}
              initialValues={form.id ? form : undefined}
              onSubmit={handleSave}
              onClose={closeForm}
            />
          )}
        </div>

        <SubscriptionFilters
          placeholder="ابحث عن اسم الباقة..."
          searchQuery={searchQuery}
          activeFilter={activeFilter}
          onSearchChange={setSearchQuery}
          onFilterChange={setActiveFilter}
        />

        <SubscriptionTable
          columns={columns}
          rows={filteredPackages}
          label="جدول الباقات"
        />

        <p className="text-xs opacity-60">
          بيانات تجريبية لأغراض العرض.
        </p>
      </section>
    </>
  )
}