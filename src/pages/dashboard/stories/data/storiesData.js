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