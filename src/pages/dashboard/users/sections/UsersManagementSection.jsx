import { useState } from 'react'
import UsersFilters from '../components/UsersFilters'
import UsersTable from '../components/UsersTable'
import UserPreview from '../components/UserPreview'
import { usersData } from '../data/usersData'

export default function UsersManagementSection() {
  const [users, setUsers] = useState(usersData)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedUserId, setSelectedUserId] = useState(null)

  const query = searchQuery.trim().toLowerCase()

  const filteredUsers = users.filter(user =>
    (activeFilter === 'all' || user.type === activeFilter) &&
    [user.name, user.email].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )
  )

  const selectedUser =
    filteredUsers.find(user => user.id === selectedUserId) ?? null

  const closePreview = () => setSelectedUserId(null)

  const handleSearchChange = value => {
    setSearchQuery(value)
    closePreview()
  }

  const handleFilterChange = value => {
    setActiveFilter(value)
    closePreview()
  }

  const handleSelectUser = id =>
    setSelectedUserId(previous => previous === id ? null : id)

  const handleToggleStatus = id => {
    setUsers(previous =>
      previous.map(user =>
        user.id === id
          ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' }
          : user
      )
    )
  }

  return (
    <section aria-label="إدارة المستخدمين والمدارس" className="@container flex min-w-0 flex-col gap-5">
      <UsersFilters
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        onSearchChange={handleSearchChange}
        onFilterChange={handleFilterChange}
      />

      <div className={`grid min-w-0 items-start gap-5 ${
        selectedUser
          ? '@min-[1000px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
          : 'grid-cols-1'
      }`}>
        <UsersTable
          users={filteredUsers}
          selectedUserId={selectedUser?.id}
          onSelectUser={handleSelectUser}
        />

        {selectedUser && (
          <UserPreview
            user={selectedUser}
            onToggleStatus={handleToggleStatus}
            onClose={closePreview}
          />
        )}
      </div>

      <p className="text-xs opacity-60">
        بيانات تجريبية لأغراض العرض.
      </p>
    </section>
  )
}