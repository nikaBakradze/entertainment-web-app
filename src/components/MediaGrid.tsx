import type { Entry } from '../types'
import MediaCard from './MediaCard'

interface MediaGridProps {
  entries: Entry[]
  onToggleBookmark: (id: number) => void
  emptyMessage?: string
}

export default function MediaGrid({ entries, onToggleBookmark, emptyMessage }: MediaGridProps) {
  if (entries.length === 0) {
    return (
      <p className="text-white/50 text-[15px] font-light mt-6">
        {emptyMessage ?? 'No results found.'}
      </p>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:gap-x-8 lg:gap-y-10 mt-6">
      {entries.map((entry) => (
        <MediaCard key={entry.id} entry={entry} onToggleBookmark={onToggleBookmark} />
      ))}
    </div>
  )
}
