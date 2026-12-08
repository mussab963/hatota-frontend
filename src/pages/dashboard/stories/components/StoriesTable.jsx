import {
    BookOpen,
    UsersRound,
    GraduationCap,
} from 'lucide-react'

import {
    storyTypes,
    qrStatuses,
    formatStoryDate,
} from '../data/storiesData'

const headers = [
    'القصة واسم الطفل',
    'النوع',
    'حالة الرابط',
    'تاريخ الإنشاء',
    'الإجراءات',
]

const typeIcons = {
    family: UsersRound,
    school: GraduationCap,
}

const statusStyles = {
    active: 'bg-teal/15 text-teal-700 dark:text-teal-300',
    inactive: 'bg-red-500/15 text-red-600 dark:text-red-400',
}

const cellClass = 'px-4 py-5 text-xs align-middle'

const badgeClass = `
    inline-flex items-center gap-2 whitespace-nowrap
    rounded-full px-3 py-1.5
`

function StoryTypeBadge({ type }) {
    const Icon = typeIcons[type] ?? BookOpen

    return (
        <span className={`${badgeClass} bg-secondary text-primary`}>
            <Icon size={14} aria-hidden="true" />
            {storyTypes[type] ?? 'غير محدد'}
        </span>
    )
}

function StoryStatusBadge({ status }) {
    return (
        <span className={`${badgeClass} ${
            statusStyles[status] ?? 'bg-gray-500/10'
        }`}>
            <span
                aria-hidden="true"
                className="size-2 rounded-full bg-current"
            />

            {qrStatuses[status] ?? 'غير محدد'}
        </span>
    )
}

function StoryCover({ coverUrl }) {
    return coverUrl ? (
        <img
            src={coverUrl}
            alt=""
            loading="lazy"
            className="size-12 shrink-0 rounded-xl object-cover"
        />
    ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/5 dark:bg-white/10">
            <BookOpen size={22} aria-hidden="true" />
        </span>
    )
}

export default function StoriesTable({
    stories = [],
    selectedStoryId,
    onSelectStory,
}) {
    return (
        <div
            role="region"
            aria-label="جدول القصص"
            tabIndex={0}
            className="min-w-0 overflow-x-auto rounded-2xl bg-white
                focus-visible:outline-2 focus-visible:outline-gold
                dark:bg-white/5"
        >
            <table className="w-full min-w-[700px] border-collapse text-start">
                <thead className="bg-primary text-white">
                    <tr>
                        {headers.map(header => (
                            <th
                                key={header}
                                scope="col"
                                className={`${cellClass} whitespace-nowrap text-start font-normal`}
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-primary/5 dark:divide-white/5">
                    {stories.length === 0 && (
                        <tr>
                            <td
                                colSpan={headers.length}
                                className="p-10 text-center text-sm opacity-60"
                            >
                                لا توجد قصص للعرض
                            </td>
                        </tr>
                    )}

                    {stories.map(story => (
                        <tr
                            key={story.id}
                            className={`transition-colors ${
                                selectedStoryId === story.id
                                    ? 'bg-primary/10 dark:bg-white/10'
                                    : 'hover:bg-primary/5 dark:hover:bg-white/5'
                            }`}
                        >
                            <td className={cellClass}>
                                <div className="flex items-center gap-3">
                                    <StoryCover coverUrl={story.coverUrl} />

                                    <div className="min-w-0">
                                        <p className="font-bold">
                                            {story.title ?? '—'}
                                        </p>

                                        <p className="mt-1 opacity-60">
                                            {story.childName ?? '—'} ·{' '}
                                            <bdi>{story.id}</bdi>
                                        </p>
                                    </div>
                                </div>
                            </td>

                            <td className={cellClass}>
                                <StoryTypeBadge type={story.type} />
                            </td>

                            <td className={cellClass}>
                                <StoryStatusBadge status={story.qrStatus} />
                            </td>

                            <td className={`${cellClass} whitespace-nowrap`}>
                                {formatStoryDate(story.createdAt)}
                            </td>

                            <td className={cellClass}>
                                <button
                                    type="button"
                                    onClick={() => onSelectStory(story.id)}
                                    className="cursor-pointer whitespace-nowrap
                                        rounded-xl border border-primary/15
                                        px-3 py-2.5 transition-colors
                                        hover:bg-primary hover:text-white
                                        focus-visible:outline-2
                                        focus-visible:outline-gold
                                        dark:border-white/15"
                                >
                                    عرض التفاصيل
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}