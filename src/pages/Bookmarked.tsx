import type { Entry } from '../types'
import MediaGrid from '../components/MediaGrid'

interface BookmarkedProps {
  entries: Entry[]
  query: string
  onToggleBookmark: (id: number) => void
}

export default function Bookmarked({ entries, query, onToggleBookmark }: BookmarkedProps) {
  const filtered = query
    ? entries.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))
    : entries

  return (
    <div>
      <h2 className="text-white text-[20px] sm:text-[24px] font-light">
        {query ? `Found ${filtered.length} results for '${query}'` : 'Bookmarked Movies & TV Series'}
      </h2>
      <MediaGrid
        entries={filtered}
        onToggleBookmark={onToggleBookmark}
        emptyMessage="You haven't bookmarked anything yet."
      />
    </div>
  )
}
