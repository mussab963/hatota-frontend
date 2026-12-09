import { packageStatuses } from '../data/packagesData'

const statusStyles = {
  active: 'bg-teal/15 text-teal-700 dark:text-teal-300',
  inactive: 'bg-red-500/15 text-red-600 dark:text-red-400',
}

const cellClass = 'px-4 py-5 text-xs align-middle text-start'

export function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 ${statusStyles[status] ?? 'bg-gray-500/10'}`}>
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {packageStatuses[status] ?? 'غير محدد'}
    </span>
  )
}

export default function SubscriptionTable({
  columns,
  rows,
  label,
  selectedId,
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="min-w-0 overflow-x-auto rounded-2xl bg-white dark:bg-white/5 focus-visible:outline-2 focus-visible:outline-gold"
    >
      <table className="w-full min-w-[650px] border-collapse">
        <thead className="bg-primary text-white">
          <tr>
            {columns.map(column => (
              <th key={column.key} scope="col" className={`${cellClass} font-normal`}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-primary/10 dark:divide-white/10">
          {!rows.length && (
            <tr>
              <td colSpan={columns.length} className="p-10 text-center text-sm opacity-60">
                لا توجد نتائج مطابقة
              </td>
            </tr>
          )}

          {rows.map(row => (
            <tr
              key={row.id}
              className={`transition-colors ${
                selectedId === row.id
                  ? 'bg-primary/10 dark:bg-white/10'
                  : 'hover:bg-primary/5 dark:hover:bg-white/5'
              }`}
            >
              {columns.map(column => (
                <td key={column.key} className={cellClass}>
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}