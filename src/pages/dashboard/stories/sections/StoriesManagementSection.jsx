import { useState } from 'react'

import StoriesFilters from '../components/StoriesFilters'
import StoriesTable from '../components/StoriesTable'
import StoryPreview from '../components/StoryPreview'
import { storiesData } from '../data/storiesData'

export default function StoriesManagementSection() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedStoryId, setSelectedStoryId] = useState(null)

  const query = searchQuery.trim().toLowerCase()

  const filteredStories = storiesData.filter(story => {
    const matchesType =
      activeFilter === 'all' || story.type === activeFilter

    const matchesSearch = [
      story.title,
      story.childName,
      story.id,
    ].some(value => value.toLowerCase().includes(query))

    return matchesType && matchesSearch
  })

  const selectedStory =
    filteredStories.find(story => story.id === selectedStoryId) ??
    filteredStories[0] ??
    null

  return (
    <section
      aria-label="إدارة القصص والمحتوى"
      className="@container flex min-w-0 flex-col gap-5"
    >
      <StoriesFilters
        searchQuery={searchQuery}
        activeFilter={activeFilter}
        onSearchChange={setSearchQuery}
        onFilterChange={setActiveFilter}
      />

      <div className="grid min-w-0 items-start gap-5 @min-[900px]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <StoriesTable
          stories={filteredStories}
          selectedStoryId={selectedStory?.id}
          onSelectStory={setSelectedStoryId}
        />

        <StoryPreview story={selectedStory} />
      </div>
    </section>
  )
}