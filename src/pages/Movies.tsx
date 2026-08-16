import type { Entry } from '../types'
import MediaGrid from '../components/MediaGrid'

interface MoviesProps {
  entries: Entry[]
  query: string
  onToggleBookmark: (id: number) => void
}

export default function Movies({ entries, query, onToggleBookmark }: MoviesProps) {
  const movies = entries.filter((e) => e.category === 'Movie')

  return (
    <div>
      <h2 className="text-white text-[20px] sm:text-[24px] font-light">
        {query ? `Found ${movies.length} results for '${query}'` : 'Movies'}
      </h2>
      <MediaGrid entries={movies} onToggleBookmark={onToggleBookmark} />
    </div>
  )
}
