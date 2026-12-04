import { userTypes, userStatuses } from '../data/usersData'

const headers = [
  'الاسم / الجهة',
  'النوع',
  'الباقة والرصيد المتبقي',
  'القصص المنشأة',
  'الحالة',
  'الإجراءات',
]

const cellClass = 'px-4 py-5 text-xs align-middle'
const badgeClass = 'inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5'

const statusStyles = {
  active: 'bg-teal/15 text-teal-700 dark:text-teal-300',
  inactive: 'bg-red-500/15 text-red-600 dark:text-red-400',
}

export default function UsersTable({ users, selectedUserId, onSelectUser }) {
  return (
    <div
      role="region"
      aria-label="جدول المستخدمين والمدارس"
      tabIndex={0}
      className="min-w-0 overflow-x-auto rounded-2xl bg-white dark:bg-white/5 focus-visible:outline-2 focus-visible:outline-gold"
    >
      <table className="w-full min-w-[680px] border-collapse text-start">
        <thead className="bg-primary text-white">
          <tr>
            {headers.map(header => (
              <th key={header} scope="col" className={`${cellClass} text-start font-normal`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-primary/10 dark:divide-white/10">
          {!users.length && (
            <tr>
              <td colSpan={headers.length} className="p-10 text-center text-sm opacity-60">
                لا توجد حسابات مطابقة للبحث
              </td>
            </tr>
          )}

          {users.map(user => {
            const selected = selectedUserId === user.id
            const { subscription } = user

            return (
              <tr
                key={user.id}
                className={`transition-colors ${
                  selected
                    ? 'bg-primary/10 dark:bg-white/10'
                    : 'hover:bg-primary/5 dark:hover:bg-white/5'
                }`}
              >
                <td className={cellClass}>
                  <p className="font-bold">{user.name}</p>
                  <bdi className="mt-1 block opacity-60">{user.email}</bdi>
                </td>

                <td className={cellClass}>
                  <span className={`${badgeClass} bg-secondary text-primary`}>
                    {userTypes[user.type] ?? 'غير محدد'}
                  </span>
                </td>

                <td className={cellClass}>
                  <p>{subscription?.name ?? 'دون باقة'}</p>
                  <p className="mt-1 opacity-60">
                    {subscription?.remainingCredits ?? 0} قصة متبقية
                  </p>
                </td>

                <td className={`${cellClass} font-bold tabular-nums`}>
                  {user.storiesCount}
                </td>

                <td className={cellClass}>
                  <span className={`${badgeClass} ${statusStyles[user.status] ?? 'bg-gray-500/10'}`}>
                    <span aria-hidden="true" className="size-2 rounded-full bg-current" />
                    {userStatuses[user.status] ?? 'غير محدد'}
                  </span>
                </td>

                <td className={cellClass}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    aria-label={`عرض تفاصيل ${user.name}`}
                    onClick={() => onSelectUser(user.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-xl border px-3 py-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-gold ${
                      selected
                        ? 'border-primary bg-primary text-white dark:border-secondary dark:bg-secondary dark:text-primary'
                        : 'border-primary/15 hover:bg-primary/5 dark:border-white/15 dark:hover:bg-white/10'
                    }`}
                  >
                    عرض التفاصيل
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}