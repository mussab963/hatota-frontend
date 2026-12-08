import { Eye, ClipboardList } from 'lucide-react'
import { orderStatuses } from '../data/recentOrdersData'

const tableHeaders = [
    'رقم الطلب',
    'العميل / المدرسة',
    'اسم الحكاية',
    'الراوي الصوتي',
    'حالة الطلب',
    'التوقيت',
    'التفاصيل',
]

const statusStyles = {
    ready: 'bg-teal/15 text-teal-700 dark:text-teal-300',

    draft: 'bg-primary/10 text-primary dark:bg-white/10 dark:text-white',

    script_review: 'bg-gold/20 text-amber-700 dark:text-gold',

    recording: 'bg-gold/20 text-amber-700 dark:text-gold',

    audio_review: 'bg-gold/20 text-amber-700 dark:text-gold',

    cancelled: 'bg-red-500/15 text-red-600 dark:text-red-400',
}

const cellClass = 'px-4 py-4 text-xs align-middle'

function OrderStatusBadge({ status }) {
    return (
        <span
            className={`inline-flex whitespace-nowrap
                rounded-full px-3 py-1.5 text-xs
                ${statusStyles[status] ?? 'bg-gray-500/10'}`}
        >
            {orderStatuses[status] ?? 'غير محدد'}
        </span>
    )
}

export default function RecentOrdersTable({
    orders = [],
    onViewOrder,
}) {
    return (
        <div
            role="region"
            aria-label="جدول أحدث الطلبات"
            tabIndex={0}
            className="w-full min-w-0 overflow-x-auto rounded-xl
                focus-visible:outline-2 focus-visible:outline-primary"
        >
            <table className="w-full min-w-[850px] border-collapse text-start">

                <thead className="bg-primary text-white">
                    <tr>
                        {tableHeaders.map(header => (
                            <th
                                key={header}
                                scope="col"
                                className="whitespace-nowrap px-4 py-4
                                    text-start text-xs font-normal
                                    first:rounded-s-xl last:rounded-e-xl"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-primary/10 dark:divide-white/10">
                    {orders.length === 0 ? (
                        <tr>
                            <td
                                colSpan={tableHeaders.length}
                                className="px-4 py-12"
                            >
                                <div className="flex flex-col items-center gap-3 opacity-50">
                                    <ClipboardList
                                        size={32}
                                        aria-hidden="true"
                                    />

                                    <p className="text-sm">
                                        لا توجد طلبات للعرض
                                    </p>
                                </div>
                            </td>
                        </tr>
                    ) : (
                        orders.map(order => (
                            <tr
                                key={order.id}
                                className="transition-colors hover:bg-primary/5 dark:hover:bg-white/5"
                            >
                                <td className={cellClass}>
                                    <bdi className="font-bold">
                                        #{order.id}
                                    </bdi>
                                </td>

                                <td className={cellClass}>
                                    <p className="font-bold">
                                        {order.customer ?? '—'}
                                    </p>

                                    {order.customerDetails && (
                                        <p className="mt-1 opacity-60">
                                            {order.customerDetails}
                                        </p>
                                    )}
                                </td>

                                <td className={cellClass}>
                                    {order.product ?? '—'}
                                </td>

                                <td className={cellClass}>
                                    {order.narrator ?? '—'}
                                </td>

                                <td className={cellClass}>
                                    <OrderStatusBadge status={order.status} />
                                </td>

                                <td className={`${cellClass} whitespace-nowrap opacity-60`}>
                                    {order.time ?? '—'}
                                </td>

                                <td className={cellClass}>
                                    <button
                                        type="button"
                                        onClick={() => onViewOrder(order)}
                                        aria-label={`عرض تفاصيل الطلب ${order.id}`}
                                        title="عرض التفاصيل"
                                        className="inline-flex size-9 cursor-pointer
                                            items-center justify-center rounded-lg
                                            bg-primary/5 transition-colors
                                            hover:bg-primary hover:text-white
                                            focus-visible:outline-2
                                            focus-visible:outline-gold
                                            dark:bg-white/10 dark:text-secondary
                                            dark:hover:bg-white/20"
                                    >
                                        <Eye size={16} aria-hidden="true" />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    )
}