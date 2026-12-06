export const ORDERS_PER_PAGE = 4

export const orderFilters = [
    { value: 'all', label: 'الكل' },
    { value: 'family', label: 'قصص عائلية' },
    { value: 'school', label: 'قصص مدرسية' },
]

export const orderStatuses = {
    draft: 'مسودة',
    script_review: 'مراجعة السيناريو',
    recording: 'التسجيل الصوتي',
    audio_review: 'مراجعة الصوت',
    ready: 'جاهز',
    cancelled: 'ملغى',
}