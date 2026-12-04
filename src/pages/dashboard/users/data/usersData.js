export const userTypes = {
  family: 'ولي أمر',
  school: 'مدرسة',
}

export const userStatuses = {
  active: 'نشط',
  inactive: 'موقوف',
}

export const formatDate = value =>
  new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    calendar: 'gregory',
    numberingSystem: 'latn',
    timeZone: 'UTC',
  }).format(new Date(value))

export const usersData = [
  {
    id: 'USR-001',
    name: 'مدرسة براعم المستقبل الأهلية',
    email: 'info@example.com',
    type: 'school',
    status: 'active',
    joinedAt: '2025-01-14',
    storiesCount: 128,
    subscription: {
      name: 'باقة المدارس',
      totalCredits: 60,
      remainingCredits: 45,
    },
  },
  {
    id: 'USR-002',
    name: 'سارة المنصور',
    email: 'sara@example.com',
    type: 'family',
    status: 'active',
    joinedAt: '2025-02-10',
    storiesCount: 18,
    subscription: {
      name: 'الباقة العائلية',
      totalCredits: 10,
      remainingCredits: 4,
    },
  },
  {
    id: 'USR-003',
    name: 'روضة واحة الإبداع العالمية',
    email: 'admin@example.org',
    type: 'school',
    status: 'active',
    joinedAt: '2025-03-15',
    storiesCount: 215,
    subscription: {
      name: 'باقة المدارس المتقدمة',
      totalCredits: 100,
      remainingCredits: 82,
    },
  },
  {
    id: 'USR-004',
    name: 'خالد بن فهد الدوسري',
    email: 'khaled@example.com',
    type: 'family',
    status: 'inactive',
    joinedAt: '2025-04-20',
    storiesCount: 9,
    subscription: {
      name: 'الباقة الأساسية',
      totalCredits: 5,
      remainingCredits: 1,
    },
  },
]