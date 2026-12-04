import {
    Eye,
    ClipboardList,
    Play,
    QrCode,
    EllipsisVertical,
    RefreshCw,
    Download,
    Send,
    ReceiptText,
} from 'lucide-react'

import { orderStatuses } from '../data/recentOrdersData'

const tableHeaders = [
    'رقم الطلب',
    'العميل / المدرسة',
    'نوع الحكاية أو الباقة',
    'الراوي الصوتي',
    'حالة الصوت وQR',
    'التوقيت',
    'إجراءات فورية',
]

const statusStyles = {
    completed:
        'bg-teal/15 text-teal-700 dark:text-teal-300',

    processing:
        'bg-gold/20 text-amber-700 dark:text-gold',

    incomplete:
        'bg-red-500/15 text-red-600 dark:text-red-400',
}

const actionConfig = {
    play: {
        icon: Play,
        label: 'تشغيل القصة',
    },
    qr: {
        icon: QrCode,
        label: 'عرض رمز QR',
    },
    more: {
        icon: EllipsisVertical,
        label: 'المزيد من الإجراءات',
    },
    view: {
        icon: Eye,
        label: 'عرض التفاصيل',
    },
    regenerate: {
        icon: RefreshCw,
        label: 'إعادة توليد الصوت',
    },
    download: {
        icon: Download,
        label: 'تنزيل القصة',
    },
    send: {
        icon: Send,
        label: 'إرسال القصة',
    },
    receipt: {
        icon: ReceiptText,
        label: 'عرض الفاتورة',
    },
}

const cellClass = 'px-4 py-4 text-xs align-middle'

const actionButtonClass = `
    inline-flex size-9 shrink-0 items-center
    justify-center rounded-lg
    bg-primary/5 text-primary
    transition-all duration-200
    enabled:cursor-pointer
    enabled:hover:bg-primary
    enabled:hover:text-white
    enabled:active:scale-95
    focus-visible:outline-2
    focus-visible:outline-gold
    disabled:cursor-not-allowed
    disabled:opacity-50
    dark:bg-white/10 dark:text-secondary
    dark:enabled:hover:bg-white/20
    motion-reduce:transition-none
    motion-reduce:scale-100
`

function OrderStatusBadge({ status }) {
    return (
        <span
            className={`
                inline-flex whitespace-nowrap
                rounded-full px-3 py-1.5 text-xs
                ${statusStyles[status] ?? 'bg-gray-500/10'}
            `}
        >
            {orderStatuses[status] ?? 'غير محدد'}
        </span>
    )
}

function OrderActions({ order, onViewOrder }) {
    return (
        <div className="flex items-center gap-2">
            {order.actions?.map((action) => {
                const config = actionConfig[action]

                if (!config) return null

                const { icon: Icon, label } = config

                const isAvailable = action === 'view'

                return (
                    <button
                        key={action}
                        type="button"
                        disabled={!isAvailable}
                        onClick={
                            isAvailable
                                ? () => onViewOrder(order)
                                : undefined
                        }
                        aria-label={`${label} — ${order.id}`}
                        title={
                            isAvailable
                                ? label
                                : `${label} — غير متاح حالياً`
                        }
                        className={actionButtonClass}
                    >
                        <Icon
                            size={16}
                            aria-hidden="true"
                        />
                    </button>
                )
            })}
        </div>
    )
}

export default function RecentOrdersTable({
    orders,
    onViewOrder,
}) {
    return (
        <div
            role="region"
            aria-label="جدول أحدث الطلبات"
            tabIndex={0}
            className="w-full min-w-0 overflow-x-auto
                rounded-xl focus-visible:outline-2
                focus-visible:outline-primary"
        >
            <table className="w-full min-w-[980px] border-collapse text-start">

                {/* Table Header */}

                <thead className="bg-primary text-white">
                    <tr>
                        {tableHeaders.map((header) => (
                            <th
                                key={header}
                                scope="col"
                                className="whitespace-nowrap px-4 py-4
                                    text-start text-xs font-normal
                                    first:rounded-s-xl
                                    last:rounded-e-xl"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* Table Body */}

                <tbody className="divide-y divide-primary/10 dark:divide-white/10">

                    {orders.length === 0 ? (
                        <tr>
                            <td
                                colSpan={tableHeaders.length}
                                className="px-4 py-12"
                            >
                                <div className="flex flex-col items-center
                                    gap-3 text-primary/50
                                    dark:text-white/50"
                                >
                                    <ClipboardList
                                        size={32}
                                        aria-hidden="true"
                                    />

                                    <p className="text-sm">
                                        لا توجد طلبات مطابقة للبحث
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        orders.map((order) => (
                            <tr
                                key={order.id}
                                className="transition-colors duration-200
                                    hover:bg-primary/5
                                    dark:hover:bg-white/5"
                            >

                                {/* Order ID */}

                                <td className={cellClass}>
                                    <bdi className="whitespace-nowrap font-bold">
                                        #{order.id}
                                    </bdi>
                                </td>

                                {/* Customer */}

                                <td className={cellClass}>
                                    <p className="font-bold">
                                        {order.customer}
                                    </p>

                                    <p className="mt-1 leading-relaxed
                                        text-primary/60 dark:text-white/60"
                                    >
                                        {order.customerDetails}
                                    </p>
                                </td>

                                {/* Product */}

                                <td className={cellClass}>
                                    {order.product}
                                </td>

                                {/* Narrator */}

                                <td className={cellClass}>
                                    {order.narrator}
                                </td>

                                {/* Status */}

                                <td className={cellClass}>
                                    <OrderStatusBadge
                                        status={order.status}
                                    />
                                </td>

                                {/* Time */}

                                <td
                                    className={`${cellClass}
                                        whitespace-nowrap
                                        text-primary/60
                                        dark:text-white/60`}
                                >
                                    {order.time}
                                </td>

                                {/* Quick Actions */}

                                <td className={cellClass}>
                                    <OrderActions
                                        order={order}
                                        onViewOrder={onViewOrder}
                                    />
                                </td>

                            </tr>
                        ))
                    )}

                </tbody>

            </table>
        </div>
    )
}