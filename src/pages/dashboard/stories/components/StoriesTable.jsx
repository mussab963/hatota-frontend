import { useState } from 'react'

import {
  BookOpen,
  UsersRound,
  GraduationCap,
  MoreHorizontal,
  Eye,
  Copy,
  Download,
} from 'lucide-react'

import {
  storyTypes,
  qrStatuses,
} from '../data/storiesData'

const headers = [
  'القصة واسم الطفل',
  'النوع',
  'حالة رمز QR',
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

const dateFormatter = new Intl.DateTimeFormat('ar-SA', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  calendar: 'gregory',
  numberingSystem: 'latn',
  timeZone: 'UTC',
})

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
    <span
      className={`${badgeClass} ${
        statusStyles[status] ?? 'bg-gray-500/10'
      }`}
    >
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
    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/5 dark:bg-white/10">
      <BookOpen size={22} aria-hidden="true" />
    </span>
  )
}

function StoryActions({
  story,
  onSelectStory,
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(story.id)
      setCopied(true)

      window.setTimeout(() => {
        setCopied(false)
      }, 1500)
    } catch {
      setCopied(false)
    }
  }

  const closeMenu = event => {
    event.currentTarget.closest('details')?.removeAttribute('open')
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onSelectStory(story.id)}
        className="whitespace-nowrap rounded-xl border border-primary/15 px-3 py-2.5 transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-gold dark:border-white/15"
      >
        عرض التفاصيل
      </button>

      <details className="relative">
        <summary
          aria-label={`إجراءات ${story.title}`}
          className="flex size-10 cursor-pointer list-none items-center justify-center rounded-xl border border-primary/15 transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-gold dark:border-white/15 dark:hover:bg-white/10 [&::-webkit-details-marker]:hidden"
        >
          <MoreHorizontal size={19} aria-hidden="true" />
        </summary>

        <div className="absolute end-0 top-full z-30 mt-2 flex min-w-44 flex-col gap-1 rounded-xl border border-primary/10 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#202238]">
          <button
            type="button"
            onClick={event => {
              onSelectStory(story.id)
              closeMenu(event)
            }}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-start text-xs transition-colors hover:bg-primary/5 dark:hover:bg-white/10"
          >
            <Eye size={15} />
            عرض التفاصيل
          </button>

          <button
            type="button"
            onClick={event => {
              handleCopy()
              closeMenu(event)
            }}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-start text-xs transition-colors hover:bg-primary/5 dark:hover:bg-white/10"
          >
            <Copy size={15} />
            {copied ? 'تم النسخ' : 'نسخ رقم القصة'}
          </button>

          {story.qrImageUrl ? (
            <a
              href={story.qrImageUrl}
              download={`${story.id}-QR.png`}
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs transition-colors hover:bg-primary/5 dark:hover:bg-white/10"
            >
              <Download size={15} />
              تنزيل QR
            </a>
          ) : (
            <span className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs opacity-40">
              <Download size={15} />
              QR غير متاح
            </span>
          )}
        </div>
      </details>
    </div>
  )
}

export default function StoriesTable({
  stories,
  selectedStoryId,
  onSelectStory,
}) {
  return (
    <div
      role="region"
      aria-label="جدول القصص"
      tabIndex={0}
      className="min-w-0 overflow-x-auto rounded-2xl bg-white focus-visible:outline-2 focus-visible:outline-gold dark:bg-white/5"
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
                لا توجد قصص مطابقة للبحث
              </td>
            </tr>
          )}

          {stories.map(story => {
            const selected = selectedStoryId === story.id

            return (
              <tr
                key={story.id}
                className={`transition-colors duration-200 ${
                  selected
                    ? 'bg-primary/10 dark:bg-white/10'
                    : 'hover:bg-primary/5 dark:hover:bg-white/5'
                }`}
              >
                <td className={cellClass}>
                  <div className="flex items-center gap-3">
                    <StoryCover coverUrl={story.coverUrl} />

                    <div className="min-w-0">
                      <p className="font-bold">
                        {story.title}
                      </p>

                      <p className="mt-1 leading-relaxed opacity-60">
                        {story.childName} ·{' '}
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
                  <time dateTime={story.createdAt}>
                    {dateFormatter.format(
                      new Date(story.createdAt)
                    )}
                  </time>
                </td>

                <td className={cellClass}>
                  <StoryActions
                    story={story}
                    onSelectStory={onSelectStory}
                  />
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}