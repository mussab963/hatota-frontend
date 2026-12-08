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
        title: 'مغامرة في الغابة السحرية',
        childName: 'آدم محمد',
        type: 'family',
        qrStatus: 'active',
        createdAt: '2026-11-25',
    },
    {
        id: 'DEMO-1002',
        title: 'أبطال المدرسة',
        childName: 'سارة أحمد',
        type: 'school',
        qrStatus: 'active',
        createdAt: '2026-11-24',
    },
    {
        id: 'DEMO-1003',
        title: 'رحلة إلى الفضاء',
        childName: 'ليان خالد',
        type: 'family',
        qrStatus: 'inactive',
        createdAt: '2026-11-23',
    },
    {
        id: 'DEMO-1004',
        title: 'أصدقاء البحار',
        childName: 'نور علي',
        type: 'school',
        qrStatus: 'active',
        createdAt: '2026-11-22',
    },
    {
        id: 'DEMO-1005',
        title: 'سر الكنز المفقود',
        childName: 'يزن سامر',
        type: 'family',
        qrStatus: 'inactive',
        createdAt: '2026-11-21',
    },
    {
        id: 'DEMO-1006',
        title: 'مملكة الحيوانات',
        childName: 'جنى أحمد',
        type: 'family',
        qrStatus: 'active',
        createdAt: '2026-11-20',
    },
    {
        id: 'DEMO-1007',
        title: 'يوم في المدرسة',
        childName: 'عمر خالد',
        type: 'school',
        qrStatus: 'active',
        createdAt: '2026-11-19',
    },
    {
        id: 'DEMO-1008',
        title: 'رحلة إلى القمر',
        childName: 'مريم علي',
        type: 'family',
        qrStatus: 'inactive',
        createdAt: '2026-11-18',
    },
]

const dateFormatter = new Intl.DateTimeFormat('ar-SA', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    calendar: 'gregory',
    numberingSystem: 'latn',
    timeZone: 'UTC',
})

export function formatStoryDate(value) {
    if (!value) return '—'

    const date = new Date(value)

    return Number.isNaN(date.getTime())
        ? '—'
        : dateFormatter.format(date)
}