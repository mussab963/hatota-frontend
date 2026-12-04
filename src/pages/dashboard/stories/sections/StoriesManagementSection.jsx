import { useState } from 'react'

import StoriesFilters from '../components/StoriesFilters'
import StoriesTable from '../components/StoriesTable'
import StoryPreview from '../components/StoryPreview'
import { storiesData } from '../data/storiesData'

const PAGE_SIZE = 5

const paginationButtonClass = `
  cursor-pointer rounded-lg border border-primary/10 px-3 py-2
  transition-colors hover:bg-primary/5
  disabled:cursor-not-allowed disabled:opacity-30
  dark:border-white/10 dark:hover:bg-white/10
`

export default function StoriesManagementSection() {
  const [stories, setStories] = useState(storiesData)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedStoryId, setSelectedStoryId] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)

  const query = searchQuery.trim().toLowerCase()

  const filteredStories = stories.filter(story => {
    const matchesType =
      activeFilter === 'all' || story.type === activeFilter

    const matchesSearch = [
      story.title,
      story.childName,
      story.id,
    ].some(value =>
      String(value ?? '').toLowerCase().includes(query)
    )

    return matchesType && matchesSearch
  })

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStories.length / PAGE_SIZE)
  )

  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * PAGE_SIZE

  const paginatedStories = filteredStories.slice(
    startIndex,
    startIndex + PAGE_SIZE
  )

  const selectedStory =
    paginatedStories.find(story => story.id === selectedStoryId) ?? null

  const handlePageChange = page => {
    setCurrentPage(page)
    setSelectedStoryId(null)
  }

  const handleSearchChange = value => {
    setSearchQuery(value)
    handlePageChange(1)
  }

  const handleFilterChange = value => {
    setActiveFilter(value)
    handlePageChange(1)
  }

  const handleSelectStory = id => {
    setSelectedStoryId(previous => previous === id ? null : id)
  }

  const handleToggleQr = storyId => {
    setStories(previous =>
      previous.map(story =>
        story.id === storyId
          ? {
              ...story,
              qrStatus: story.qrStatus === 'active'
                ? 'inactive'
                : 'active',
            }
          : story
      )
    )
  }

  return (
    <section
      aria-label="إدارة القصص والمحتوى"
      className="@container flex min-w-0 flex-col gap-5"
    >
      <StoriesFilters
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        onSearchChange={handleSearchChange}
        onFilterChange={handleFilterChange}
      />

      <div
        className={`grid min-w-0 items-start gap-5 ${
          selectedStory
            ? '@min-[1000px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]'
            : 'grid-cols-1'
        }`}
      >
        <div className="flex min-w-0 flex-col gap-4">
          <StoriesTable
            stories={paginatedStories}
            selectedStoryId={selectedStory?.id}
            onSelectStory={handleSelectStory}
          />

          {filteredStories.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 text-xs dark:bg-white/5">
              <p className="opacity-60" aria-live="polite">
                عرض {startIndex + 1} -{' '}
                {Math.min(startIndex + PAGE_SIZE, filteredStories.length)}
                {' '}من {filteredStories.length} قصة
              </p>

              {totalPages > 1 && (
                <nav
                  aria-label="صفحات القصص"
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => handlePageChange(safePage - 1)}
                    className={paginationButtonClass}
                  >
                    السابق
                  </button>

                  <span className="tabular-nums">
                    {safePage} / {totalPages}
                  </span>

                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => handlePageChange(safePage + 1)}
                    className={paginationButtonClass}
                  >
                    التالي
                  </button>
                </nav>
              )}
            </div>
          )}
        </div>

        {selectedStory && (
          <StoryPreview
            key={selectedStory.id}
            story={selectedStory}
            onToggleQr={handleToggleQr}
          />
        )}
      </div>
    </section>
  )
}