export const periodOptions = [
  { value: 'week', label: 'أسبوعي', fullLabel: 'آخر 7 أيام' },
  { value: 'month', label: 'شهري', fullLabel: 'آخر 30 يوماً' },
  { value: 'year', label: 'سنوي', fullLabel: 'آخر سنة' },
]

export const numberFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
})

export function getValidPeriod(period) {
  return periodOptions.some(option => option.value === period)
    ? period
    : 'month'
}
const demoSeries = {
    week: [
        { label: 'الأحد', stories: 12, listening: 45 },
        { label: 'الإثنين', stories: 18, listening: 68 },
        { label: 'الثلاثاء', stories: 15, listening: 52 },
        { label: 'الأربعاء', stories: 24, listening: 95 },
        { label: 'الخميس', stories: 20, listening: 84 },
        { label: 'الجمعة', stories: 30, listening: 120 },
        { label: 'السبت', stories: 26, listening: 105 },
    ],

    month: [
        { label: 'الأسبوع 1', stories: 45, listening: 180 },
        { label: 'الأسبوع 2', stories: 62, listening: 240 },
        { label: 'الأسبوع 3', stories: 78, listening: 310 },
        { label: 'الأسبوع 4', stories: 95, listening: 420 },
    ],

    year: [
        { label: 'يناير', stories: 120, listening: 480 },
        { label: 'فبراير', stories: 145, listening: 560 },
        { label: 'مارس', stories: 180, listening: 720 },
        { label: 'أبريل', stories: 210, listening: 850 },
        { label: 'مايو', stories: 195, listening: 790 },
        { label: 'يونيو', stories: 240, listening: 960 },
        { label: 'يوليو', stories: 280, listening: 1100 },
        { label: 'أغسطس', stories: 310, listening: 1250 },
        { label: 'سبتمبر', stories: 350, listening: 1400 },
        { label: 'أكتوبر', stories: 390, listening: 1580 },
        { label: 'نوفمبر', stories: 420, listening: 1700 },
        { label: 'ديسمبر', stories: 460, listening: 1900 },
    ],
}

const demoMetrics = {
    week: {
        revenue: {
            total: '5200',
            changePercent: 12.5,
            activeFamilySubscriptions: 35,
            giftCardsSold: 12,
        },
        schools: {
            total: 4,
            new: 1,
            classrooms: 18,
            printedCards: 120,
        },
        activeUsers: {
            total: 124,
            changePercent: 8.5,
            parents: 105,
            schoolAccounts: 19,
        },
        stories: {
            total: 86,
            new: 25,
            changePercent: 15.2,
        },
        listening: {
            listens: 569,
            qrScans: 186,
            completionRate: 82,
        },
    },

    month: {
        revenue: {
            total: '18500',
            changePercent: 18.5,
            activeFamilySubscriptions: 120,
            giftCardsSold: 45,
        },
        schools: {
            total: 12,
            new: 3,
            classrooms: 46,
            printedCards: 640,
        },
        activeUsers: {
            total: 438,
            changePercent: 14.2,
            parents: 380,
            schoolAccounts: 58,
        },
        stories: {
            total: 342,
            new: 95,
            changePercent: 21.5,
        },
        listening: {
            listens: 1920,
            qrScans: 860,
            completionRate: 78,
        },
    },

    year: {
        revenue: {
            total: '164000',
            changePercent: 32.5,
            activeFamilySubscriptions: 850,
            giftCardsSold: 320,
        },
        schools: {
            total: 36,
            new: 12,
            classrooms: 150,
            printedCards: 3800,
        },
        activeUsers: {
            total: 2100,
            changePercent: 28.5,
            parents: 1850,
            schoolAccounts: 250,
        },
        stories: {
            total: 2860,
            new: 460,
            changePercent: 35.2,
        },
        listening: {
            listens: 15600,
            qrScans: 6900,
            completionRate: 81,
        },
    },
}

export function getDemoOverview(period) {
    const metrics = demoMetrics[period] ?? demoMetrics.month

    return {
        period,
        ...metrics,
        series: demoSeries[period] ?? demoSeries.month,
        topThemes: [],
    }
}

export function hasOverviewData(data) {
    if (!data) return false

    const values = [
        data.revenue?.total,
        data.schools?.total,
        data.stories?.total,
        data.listening?.listens,
        data.listening?.qrScans,
    ]

    return values.some(value => Number(value) > 0) ||
        Boolean(data.series?.length) ||
        Boolean(data.topThemes?.length)
}