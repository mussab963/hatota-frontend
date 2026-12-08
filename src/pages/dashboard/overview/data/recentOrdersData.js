// Number of orders displayed per page
export const ORDERS_PER_PAGE = 4


// Order filters
export const orderFilters = [
    { value: 'all', label: 'الكل' },
    { value: 'family', label: 'قصص عائلية' },
    { value: 'school', label: 'قصص مدرسية' },
]


// Order statuses
export const orderStatuses = {
    draft: 'مسودة',
    script_review: 'مراجعة السيناريو',
    recording: 'التسجيل الصوتي',
    audio_review: 'مراجعة الصوت',
    ready: 'جاهز',
    cancelled: 'ملغى',
}


// Demo orders
export const recentOrders = [
    {
        id: 'ORD-1042',
        customer: 'أحمد السالم',
        product: 'مغامرة ريان في الغابة',
        narrator: 'سارة',
        status: 'ready',
        type: 'family',
        time: 'منذ 10 دقائق',
    },
    {
        id: 'ORD-1041',
        customer: 'مدرسة الأمل',
        product: 'أبطال المدرسة',
        narrator: 'محمد',
        status: 'recording',
        type: 'school',
        time: 'منذ 30 دقيقة',
    },
    {
        id: 'ORD-1040',
        customer: 'نورة العتيبي',
        product: 'رحلة إلى كوكب النجوم',
        narrator: 'ليان',
        status: 'script_review',
        type: 'family',
        time: 'منذ ساعة',
    },
    {
        id: 'ORD-1039',
        customer: 'روضة البراعم',
        product: 'حكاية العصفور الصغير',
        narrator: 'سارة',
        status: 'audio_review',
        type: 'school',
        time: 'منذ ساعتين',
    },
    {
        id: 'ORD-1038',
        customer: 'خالد الحربي',
        product: 'رحلة أعماق البحار',
        narrator: 'محمد',
        status: 'ready',
        type: 'family',
        time: 'منذ 3 ساعات',
    },
    {
        id: 'ORD-1037',
        customer: 'مدرسة المستقبل',
        product: 'أصدقاء الفضاء',
        narrator: 'ليان',
        status: 'draft',
        type: 'school',
        time: 'منذ 4 ساعات',
    },
    {
        id: 'ORD-1036',
        customer: 'ريم القحطاني',
        product: 'مغامرة في عالم الحيوانات',
        narrator: 'سارة',
        status: 'recording',
        type: 'family',
        time: 'أمس',
    },
    {
        id: 'ORD-1035',
        customer: 'مدرسة النور',
        product: 'قصة التعاون والصداقة',
        narrator: 'محمد',
        status: 'ready',
        type: 'school',
        time: 'أمس',
    },
]