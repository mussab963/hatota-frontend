import { useState } from 'react'

import SubscriptionFilters from '../components/SubscriptionFilters'
import SubscriptionTable, { StatusBadge } from '../components/SubscriptionTable'
import SubscriptionDetails from '../components/SubscriptionDetails'

import { subscriptionsData } from '../data/subscriptionsData'
import { packageTypes, formatPrice } from '../data/packagesData'

export default function SubscriptionsManagementSection() {
  const [subscriptions, setSubscriptions] = useState(subscriptionsData)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedId, setSelectedId] = useState(null)

  const query = searchQuery.trim().toLowerCase()

  // Filtering
  const filteredSubscriptions = subscriptions.filter(item =>
    (activeFilter === 'all' || item.type === activeFilter) &&
    [item.packageName, item.beneficiary, item.email].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  )

  // Selected Subscription
  const selectedSubscription =
    filteredSubscriptions.find(item => item.id === selectedId) ?? null

  // Toggle Subscription Status
  const handleToggleStatus = id => {
    setSubscriptions(previous =>
      previous.map(item =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'active' ? 'inactive' : 'active',
            }
          : item
      )
    )
  }

  // Delete Subscription
  const handleDelete = id => {
    setSubscriptions(previous =>
      previous.filter(item => item.id !== id)
    )

    setSelectedId(null)
  }

  // Table Columns
  const columns = [
    {
      key: 'packageName',
      label: 'الباقة أو الهدية',
      render: item => (
        <div>
          <p className="font-bold">{item.packageName}</p>
          <p className="mt-1 opacity-60">
            {packageTypes[item.type]}
          </p>
        </div>
      ),
    },
    {
      key: 'beneficiary',
      label: 'المستفيد',
      render: item => (
        <div>
          <p>{item.beneficiary}</p>
          <bdi className="mt-1 block opacity-60">
            {item.email ?? '—'}
          </bdi>
        </div>
      ),
    },
    {
      key: 'price',
      label: 'القيمة',
      render: item => formatPrice(item.price),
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
        <button
          type="button"
          aria-pressed={selectedId === item.id}
          onClick={() =>
            setSelectedId(previous =>
              previous === item.id ? null : item.id
            )
          }
          className={`cursor-pointer whitespace-nowrap rounded-xl border px-3 py-2 transition-colors ${
            selectedId === item.id
              ? 'border-primary bg-primary text-white'
              : 'border-primary/15 hover:bg-primary hover:text-white dark:border-white/15'
          }`}
        >
          {selectedId === item.id ? 'إخفاء التفاصيل' : 'عرض التفاصيل'}
        </button>
      ),
    },
  ]

  return (
    <section
      aria-label="إدارة الاشتراكات"
      className="@container flex min-w-0 flex-col gap-5"
    >
      <h2 className="font-display text-lg">
        الاشتراكات
      </h2>

      {/* Search & Filters */}
      <SubscriptionFilters
        placeholder="ابحث عن باقة أو مستفيد..."
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        onSearchChange={value => {
          setSearchQuery(value)
          setSelectedId(null)
        }}
        onFilterChange={value => {
          setActiveFilter(value)
          setSelectedId(null)
        }}
      />

      {/* Table & Details */}
      <div
        className={`grid min-w-0 items-start gap-5 ${
          selectedSubscription
            ? '@min-[1000px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
            : 'grid-cols-1'
        }`}
      >
        <SubscriptionTable
          columns={columns}
          rows={filteredSubscriptions}
          selectedId={selectedId}
          label="جدول الاشتراكات"
        />

        {selectedSubscription && (
          <SubscriptionDetails
            subscription={selectedSubscription}
            onClose={() => setSelectedId(null)}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDelete}
          />
        )}
      </div>
    </section>
  )
}