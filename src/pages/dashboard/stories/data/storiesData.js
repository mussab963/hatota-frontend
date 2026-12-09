export const storyTypes = {
    family: 'عائلي',
    school: 'مدرسة',
}

export const qrStatuses = {
    active: 'مفعّل',
    inactive: 'غير مفعّل',
}

export const STORIES_PER_PAGE = 5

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