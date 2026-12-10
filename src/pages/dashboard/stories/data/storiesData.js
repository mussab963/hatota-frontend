export const storyTypes = {
    family: 'عائلي',
    school: 'مدرسة',
}

export const qrStatuses = {
    active: 'مفعّل',
    inactive: 'غير مفعّل',
}

export const STORIES_PER_PAGE = 5

export const demoStories = [
    {
        id: 'DEMO-1001',
        title: 'مغامرة ريان في الغابة',
        childName: 'ريان',
        type: 'family',
        qrStatus: 'active',
        createdAt: '2026-12-08',
    },
    {
        id: 'DEMO-1002',
        title: 'أبطال المدرسة',
        childName: 'مدرسة الأمل',
        type: 'school',
        qrStatus: 'active',
        createdAt: '2026-12-07',
    },
    {
        id: 'DEMO-1003',
        title: 'رحلة إلى كوكب النجوم',
        childName: 'نور',
        type: 'family',
        qrStatus: 'inactive',
        createdAt: '2026-12-06',
    },
    {
        id: 'DEMO-1004',
        title: 'حكاية العصفور الصغير',
        childName: 'روضة البراعم',
        type: 'school',
        qrStatus: 'active',
        createdAt: '2026-12-05',
    },
    {
        id: 'DEMO-1005',
        title: 'سر الحديقة السحرية',
        childName: 'ليان',
        type: 'family',
        qrStatus: 'active',
        createdAt: '2026-12-04',
    },
    {
        id: 'DEMO-1006',
        title: 'رحلة الأصدقاء',
        childName: 'مدرسة النور',
        type: 'school',
        qrStatus: 'inactive',
        createdAt: '2026-12-03',
    },
    {
        id: 'DEMO-1007',
        title: 'كنز المحيط',
        childName: 'عمر',
        type: 'family',
        qrStatus: 'active',
        createdAt: '2026-12-02',
    },
]

const dateFormatter = new Intl.DateTimeFormat('ar-SA', {
    calendar: 'gregory',
    numberingSystem: 'latn',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
})

export function formatStoryDate(value) {
    if (!value) return '—'

    const date = new Date(value)

    return Number.isNaN(date.getTime())
        ? '—'
        : dateFormatter.format(date)
}