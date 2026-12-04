export const packageTypes = {
  family: 'عائلي',
  school: 'مدرسي',
}

export const packageStatuses = {
  active: 'نشط',
  inactive: 'موقوف',
}

export const packageDurations = {
  week: 'أسبوع',
  month: 'شهر',
  year: 'سنة',
}

export const formatPrice = price =>
  `${Number(price).toLocaleString('en-US')} ر.س`

export const packagesData = [
  {
    id: 'PKG-001',
    name: 'الباقة العائلية',
    type: 'family',
    price: 129,
    storiesCount: 20,
    duration: 'month',
    status: 'active',
  },
  {
    id: 'PKG-002',
    name: 'باقة المدارس المتقدمة',
    type: 'school',
    price: 2400,
    storiesCount: 150,
    duration: 'year',
    status: 'active',
  },
  {
    id: 'PKG-003',
    name: 'بطاقة هدية عيد ميلاد',
    type: 'family',
    price: 149,
    storiesCount: 2,
    duration: 'month',
    status: 'inactive',
  },
  {
    id: 'PKG-004',
    name: 'باقة القصة الواحدة',
    type: 'family',
    price: 49,
    storiesCount: 1,
    duration: 'week',
    status: 'active',
  },
]